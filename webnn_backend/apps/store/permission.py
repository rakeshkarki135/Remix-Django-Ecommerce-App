

from rest_framework import permissions


class CustomPermissionClass(permissions.BasePermission):
    def has_permission(self, request, view):
        if view.action in ["list", "retrive"]:
            return True
        elif view.action in ["update", "create", "partial_update", "destroy"]:
            return request.user.is_staff
        return request.user.is_authenticated
