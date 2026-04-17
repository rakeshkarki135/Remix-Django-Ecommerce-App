
import random
from django.core.mail import send_mail
from django.conf import settings
from django.contrib.auth import get_user_model

from celery import shared_task
from apps.user_app.models import OneTimePassword

User = get_user_model()


def generate_otp():
    """Generate 6 digits otp"""
    otp = random.randint(100000, 999999)
    return otp


@shared_task
def send_email_to_user(
    email,
    subject,
    message,
    from_email=settings.DEFAULT_FROM_EMAIL,
    fail_silently=False
):
    """Send email to user"""
    send_mail(
        subject=subject,
        message=message,
        from_email=from_email,
        recipient_list=[email],
        fail_silently=fail_silently
    )


@shared_task
def send_code_to_user(email):
    """Send OTP to user email"""
    otp = generate_otp()
    subject = "One time passcode for Email Verification"
    user = User.objects.get(email=email)
    message = f"Hi {user.first_name}, thanks for singing up. Please verify your email \n using onetime passcode {otp}"

    OneTimePassword.objects.create(
        user=user,
        otp=otp
    )

    send_email_to_user(
        email=email,
        subject=subject,
        message=message,
    )
