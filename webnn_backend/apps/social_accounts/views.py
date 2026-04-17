from django.shortcuts import render
from rest_framework.generics import GenericAPIView
from apps.social_accounts.serializers import GoogleSignInSerializer, GitHubSerializer
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
# Create your views here.


class GoogleSigninView(GenericAPIView):
    permission_classes = [AllowAny]
    serializer_class = GoogleSignInSerializer

    def post(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.data
        return Response(data, status=status.HTTP_200_OK)


class GitHubSigninView(GenericAPIView):
    permission_classes = [AllowAny]
    serializer_class = GitHubSerializer

    def post(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.data
        return Response(data, status=status.HTTP_200_OK)
