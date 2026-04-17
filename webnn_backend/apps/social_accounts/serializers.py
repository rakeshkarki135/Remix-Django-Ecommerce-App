from rest_framework import serializers
from django.conf import settings
from rest_framework.exceptions import AuthenticationFailed, ValidationError

from apps.social_accounts.utils import Google, register_social_user
from apps.social_accounts.github import GitHub


class GoogleSignInSerializer(serializers.Serializer):

    access_token = serializers.CharField(min_length=6)
    refresh_token = serializers.CharField(read_only=True)

    def validate(self, attrs):
        # perform token validation and social registration here
        access_token = attrs.get("access_token")
        google_user_data = Google.validate(access_token)
        print("google-user-data------", google_user_data)

        try:
            _ = google_user_data["sub"]
        except KeyError:
            raise serializers.ValidationError(
                {"access_token": "this token is invalid or has expired"}
            )

        if google_user_data.get("aud") != settings.GOOGLE_CLIENT_ID:
            raise AuthenticationFailed(detail="could not verify user")

        email = google_user_data["email"]
        first_name = google_user_data.get("given_name", "")
        last_name = google_user_data.get("family_name", "")
        provider = "google"

        user_data = register_social_user(
            provider, email, first_name, last_name)
        print("registered_user", user_data)

        # return tokens in the validated data
        attrs["access_token"] = user_data["access_token"]
        attrs["refresh_token"] = user_data["refresh_token"]
        return attrs


class GitHubSerializer(serializers.Serializer):
    code = serializers.CharField(min_length=5)
    access_token = serializers.CharField(read_only=True)
    refresh_token = serializers.CharField(read_only=True)

    def validate(self, attrs):
        code = attrs.get("code")
        access_token = GitHub.exchange_code_for_token(code)

        if access_token:
            user = GitHub.retrive_github_user(access_token)

            print("user ---->", user)

            full_name = user["name"]
            email = f"{user["login"]}@gmail.com"
            names = full_name.split(" ")
            first_name = names[0]
            last_name = names[1]
            provider = "github"

            user_data = register_social_user(
                provider, email, first_name, last_name)

            attrs["access_token"] = user_data["access_token"]
            attrs["refresh_token"] = user_data["refresh_token"]

            return attrs
        else:
            raise ValidationError("Token is invalid or Expired")
