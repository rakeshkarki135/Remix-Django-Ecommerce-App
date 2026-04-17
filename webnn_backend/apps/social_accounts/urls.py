
from django.urls import path
from apps.social_accounts.views import GoogleSigninView, GitHubSigninView

urlpatterns = [
    path("google/", GoogleSigninView.as_view(), name="google_signin"),
    path("github/", GitHubSigninView.as_view(), name="github_signin"),
]
