
from django.urls import path
# from apps.user_app.views import index, UserAPIView
# from apps.user_app.views import UserListAPIView, UserCreateAPIView
# from apps.user_app.views import UserListUpdateAPIView, UserUpdateAPIView
from apps.user_app.views import (
    RegisterUserViewSet,
    VerifyUserEmailView,
    LoginUserView,
    RequestPasswordResetView,
    PasswordResetView,
    UserLogoutView,
    CustomTokenRefreshView
)

from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView, TokenVerifyView

# urlpatterns = [
#     # path("", UserAPIView.as_view(), name="index"),
#     # path("<id>", UserAPIView.as_view(), name="user_detail"),
#     # path("", UserListAPIView.as_view(), name="user_list"),
#     # path("create", UserCreateAPIView.as_view(), name="user_create"),
#     # path("", UserListUpdateAPIView.as_view(), name="user_list_create"),
#     # path("<id>",    UserUpdateAPIView.as_view(), name="user_update"),

# ]


router = DefaultRouter()
router.register(r'user', RegisterUserViewSet, basename="user")

urlpatterns = [

    *router.urls,
    path("verify-user/", VerifyUserEmailView.as_view(), name="verify_user"),
    path("login/", LoginUserView.as_view(), name="login_user"),

    path("token/", TokenObtainPairView.as_view(), name="get_token"),
    path("token/refresh/", CustomTokenRefreshView.as_view(), name="refresh_token"),
    path("token/verify/", TokenVerifyView.as_view(), name="verify_token"),
    path("reset-password/request/", RequestPasswordResetView.as_view(),
         name="reset_password_request"),
    path("reset-password/<token>/",
         PasswordResetView.as_view(), name="reset_password"),
    path("logout/", UserLogoutView.as_view(), name="logout_user"),

]
