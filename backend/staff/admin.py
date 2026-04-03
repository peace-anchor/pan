from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import CustomAdmin, News, Category
from django import forms
from django.contrib.admin import ModelAdmin


class CustomAdminCreateForm(forms.ModelForm):
    class Meta:
        model = CustomAdmin
        fields = ("email", "first_name", "last_name", "phone_number")

    def save(self, commit=True):
        user = super().save(commit=False)
        user.set_unusable_password()
        if commit:
            user.save()
        return user

class CustomAdminAdmin(ModelAdmin):
    model = CustomAdmin
    add_form = CustomAdminCreateForm
    form = CustomAdminCreateForm

    list_display = (
        "email", "first_name", "last_name", "phone_number",
        "is_staff", "is_active", "otp_attempts", "otp_locked_until"
    )
    search_fields = ("email", "first_name", "last_name", "phone_number")
    ordering = ("email",)
    readonly_fields = ("otp_hash", "otp_created_at", "otp_attempts", "otp_locked_until")

    fieldsets = (
        (None, {"fields": ("email",)}),
        ("Personal info", {"fields": ("first_name", "last_name", "phone_number")}),
        ("Permissions", {"fields": ("is_active", "is_staff", "is_superuser", "groups", "user_permissions")}),
        ("OTP / Security", {"fields": ("otp_hash", "otp_created_at", "otp_attempts", "otp_locked_until")}),
    )

    add_fieldsets = (
        (None, {
            "classes": ("wide",),
            "fields": ("email", "first_name", "last_name", "phone_number"),
        }),
    )

    def get_form(self, request, obj=None, **kwargs):
        if obj is None:
            kwargs["form"] = self.add_form
        return super().get_form(request, obj, **kwargs)


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ["id", "name"]
    search_fields = ["name"]



@admin.register(News)
class NewsAdmin(admin.ModelAdmin):
    list_display = ["id", "title", "author", "category", "featured", "published_at", "updated_at"]
    list_filter = ["category", "featured", "published_at"]
    search_fields = ["title", "body", "author"]
    autocomplete_fields = ["category"]


# ---------- Register CustomAdmin ----------
admin.site.register(CustomAdmin, CustomAdminAdmin)