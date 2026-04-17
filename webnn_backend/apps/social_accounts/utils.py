
from google.auth.transport import requests
from google.oauth2 import id_token
from django.contrib.auth import authenticate
from django.conf import settings
from rest_framework.exceptions import AuthenticationFailed
from django.contrib.auth import get_user_model

User = get_user_model()


class Google:

    @staticmethod
    def validate(access_token):
        try:
            id_info = id_token.verify_oauth2_token(
                access_token, requests.Request())
            # checks if https://google.com url is available or not
            if "accounts.google.com" in id_info['iss']:
                return id_info

        except AuthenticationFailed:
            return "Token is invalid or expired"


def login_social_user(email, password=settings.SOCIAL_AUTH_PASSWORD):
    user = authenticate(
        email=email, password=password)
    print(user, email, password)
    user_tokens = user.get_token()
    return {
        "access_token": user_tokens.get("access"),
        "refresh_token": user_tokens.get("refresh")
    }


def register_social_user(provider, email, first_name, last_name):
    user = User.objects.filter(email=email).first()
    if user:
        if provider == user.auth_provider:
            user_data = login_social_user(email)
            return user_data

        else:
            raise AuthenticationFailed(
                detail=f"Please continue your kogin with {user.auth_provider}"
            )
    else:
        new_user = {
            "email": email,
            "first_name": first_name,
            "last_name": last_name,
            "password": settings.SOCIAL_AUTH_PASSWORD
        }

        register_user = User.objects.create_user(**new_user)
        register_user.auth_provider = provider
        register_user.is_verified = True
        register_user.save()
        user_data = login_social_user(email=email)
        return user_data
