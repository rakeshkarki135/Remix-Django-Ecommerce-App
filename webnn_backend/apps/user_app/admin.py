from django.contrib import admin
from apps.user_app.models import CustomUser, OneTimePassword, PasswordReset
from django.contrib.auth.admin import UserAdmin
# Register your models here.


@admin.register(CustomUser)
class CustomUserAdmin(UserAdmin):
    ordering = ("email",)

    list_display = [
        "email",
        "phone_number",
        "is_verified"
    ]

    search_fields = (
        "email",
        "phone_number",
    )

    list_filter = [
        "is_verified",
        "is_active",
        "is_staff",
    ]

    fieldsets = (
        (None, {"fields": ("email", "password")}),
        ("Personal Info", {"fields": ("phone_number",
         "user_profile_image", "is_verified", "first_name", "last_name")}),
        ("Additional Info", {"fields": ("auth_provider",)}),
        ("Permissions", {"fields": ("is_active", "is_staff",
                                    "is_superuser", "groups", "user_permissions")}),
        ("Important Dates", {"fields": ("last_login", "date_joined")}),
    )

    add_fieldsets = (
        (None, {
            "classes": ("wide",),
            "fields": ("email", "password1", "password2", "is_active", "is_verified", "is_superuser", "first_name", "last_name", "auth_provider")
        }),
    )


@admin.register(OneTimePassword)
class OneTimePasswordAdmin(admin.ModelAdmin):
    list_display = [
        "user",
        "otp"
    ]


@admin.register(PasswordReset)
class PasswordResetAdmin(admin.ModelAdmin):
    list_display = [
        "email",
        "token",
        "created_at",
    ]
