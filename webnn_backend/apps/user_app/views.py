from django.shortcuts import render, get_object_or_404
from django.http import HttpResponse
from django.contrib.auth import authenticate
from django.contrib.auth.tokens import PasswordResetTokenGenerator

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from apps.user_app.serializer import RegisterUserSerializer, RequestResetPasswordSerializer, ResetPasswordSerializer, LogoutUserSerializer

from rest_framework.generics import GenericAPIView
from rest_framework.generics import ListAPIView, CreateAPIView, RetrieveAPIView, UpdateAPIView, DestroyAPIView

from rest_framework.viewsets import ModelViewSet
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework_simplejwt.views import TokenRefreshView

from apps.user_app.models import OneTimePassword, PasswordReset
from apps.user_app.tasks import send_code_to_user, send_email_to_user
from django.contrib.auth import get_user_model

User = get_user_model()


# APIVIEWS


# class UserAPIView(APIView):

#     def get_object(self, pk=None):
#         if pk:
#             return get_object_or_404(User, pk=pk)
#         else:
#             return User.objects.all()

#     def get(self, request, *args, **kwargs):
#         user = self.get_object()
#         serializer = UserSerializer(user, many=True)
#         return Response({"data": serializer.data, "status": status.HTTP_200_OK})

#     def post(self, request, *args, **kwargs):
#         serializer = UserSerializer(data=request.data)
#         if serializer.is_valid():
#             serializer.save()
#             return Response({"data": serializer.data, "status": status.HTTP_201_CREATED})
#         return Response({"data": serializer.errors, "status": status.HTTP_400_BAD_REQUEST})

#     def put(self, request, *args, **kwargs):
#         user_id = request.data.get("id")
#         user = self.get_object(user_id)
#         serializer = UserSerializer(user, data=request.data)
#         if serializer.is_valid():
#             serializer.save()
#             return Response({"data": serializer.data, "status": status.HTTP_200_OK})
#         return Response({"data": serializer.errors, "status": status.HTTP_400_BAD_REQUEST})

#     def patch(self, request, *args, **kwargs):
#         user_id = request.data.get("id")
#         user = self.get_object(user_id)
#         serializer = UserSerializer(user, data=request.data, partial=True)
#         if serializer.is_valid():
#             serializer.save()
#             return Response({"data": serializer.data, "status": status.HTTP_200_OK})
#         return Response({"data": serializer.errors, "status": status.HTTP_400_BAD_REQUEST})

#     def delete(self, request, *args, **kwargs):
#         user_id = request.GET.get("id")
#         user = self.get_object(user_id)
#         user.delete()
#         return Response({"data": "User deleted successfully", "status": status.HTTP_204_NO_CONTENT})


# GENERICS VIEW


# class UserListUpdateAPIView(ListAPIView, CreateAPIView):
#     queryset = User.objects.all()
#     serializer_class = UserSerializer


# class UserUpdateAPIView(RetrieveAPIView, UpdateAPIView, DestroyAPIView):
#     lookup_field = "id"
#     queryset = User.objects.all()
#     serializer_class = UserSerializer


# ViewsetView

class CustomTokenRefreshView(TokenRefreshView):
    permission_classes = [AllowAny]
    authentication_classes = [JWTAuthentication]


class RegisterUserViewSet(ModelViewSet):

    queryset = User.objects.all()
    serializer_class = RegisterUserSerializer
    authentication_classes = [JWTAuthentication]
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = serializer.save()
        result = send_code_to_user.delay_on_commit(user.email)

        # if result:
        #     print(f"status ---> {result.status}")
        #     if result.ready():
        #         print(f"result ---> {result.get()}")

        return Response({"success": "Please, check your email and verify for login"}, status=status.HTTP_201_CREATED)


class LoginUserView(GenericAPIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get("email")
        password = request.data.get("password")

        try:
            user = User.objects.get(email=email)

            if not user.is_verified:
                return Response({"error": "Please verify the user before Login"}, status=status.HTTP_400_BAD_REQUEST)

            if user.check_password(password):
                refresh = RefreshToken.for_user(user)
                return Response({
                    "access_token": str(refresh.access_token),
                    "refresh_token": str(refresh)
                })

            return Response({"error": "Invalid Credentials"}, status=status.HTTP_404_NOT_FOUND)

        except User.DoesNotExist:
            return Response({"error": "User does not Exist"}, status=status.HTTP_404_NOT_FOUND)


class VerifyUserEmailView(GenericAPIView):
    permission_classes = [AllowAny]

    def post(self, request):

        otp_code = request.data.get("otp")

        try:
            user_code_obj = OneTimePassword.objects.get(otp=otp_code)
            user = user_code_obj.user

            if not user.is_verified:
                user.is_verified = True
                user.save()
                return Response({"message": "Email verified successfully"}, status=status.HTTP_200_OK)

            return Response({"message": "Email already verified"}, status=status.HTTP_204_NO_CONTENT)

        except OneTimePassword.DoesNotExist:
            return Response({"error": "Invalid OTP"}, status=status.HTTP_400_BAD_REQUEST)


class RequestPasswordResetView(GenericAPIView):
    permission_classes = [AllowAny]
    serializer_class = RequestResetPasswordSerializer

    def post(self, request):
        serializer = self.get_serializer(data=request.data)
        email = request.data.get("email")
        user = User.objects.filter(email__iexact=email).first()

        if user:
            token_generator = PasswordResetTokenGenerator()
            token = token_generator.make_token(user)
            reset = PasswordReset.objects.create(email=email, token=token)
            reset.save()

            reset_url = f"http://localhost:8000/user/reset-password/{token}"
            subject = "Password Reset Mail"
            message = f"Please click the below given link to reset your Password \n {reset_url}"

            send_email_to_user.delay_on_commit(
                email=email,
                subject=subject,
                message=message
            )

            return Response({"success": "We have sent you a link to reset your password", "token": token}, status=status.HTTP_200_OK)

        return Response({"error": "User with credentials not found"}, status=status.HTTP_404_NOT_FOUND)


class PasswordResetView(GenericAPIView):
    permission_classes = [AllowAny]
    serializer_class = ResetPasswordSerializer

    def post(self, request, token):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.data

        reset_obj = PasswordReset.objects.filter(token=token).first()
        if not reset_obj:
            return Response({"error": "Invlaid Token"}, status=status.HTTP_404_NOT_FOUND)

        user = User.objects.filter(email=reset_obj.email).first()
        if not user:
            return Response({"error": "User is not Found"}, status=status.HTTP_404_NOT_FOUND)

        if not PasswordResetTokenGenerator().check_token(user, token):
            return Response({"error": "Token is invalid or has expired"}, status=status.HTTP_403_FORBIDDEN)

        user.set_password(request.data.get("new_password"))
        user.save()

        reset_obj.delete()
        return Response({"success": "Password Updated"}, status=status.HTTP_200_OK)


class UserLogoutView(GenericAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = LogoutUserSerializer

    def post(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({"success": "User Logged out Successfully"}, status=status.HTTP_200_OK)
