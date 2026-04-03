from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import NewsViewSet, CategoryViewSet, RequestOTPView, VerifyOTPView, VerifyAuthView
from rest_framework_simplejwt.views import TokenRefreshView

router = DefaultRouter()
router.register(r'news', NewsViewSet)
router.register(r'categories', CategoryViewSet)

urlpatterns = [
    path('', include(router.urls)),

    path('auth/request_otp/', RequestOTPView.as_view()),
    path('auth/verify_otp/', VerifyOTPView.as_view()),
    path('auth/token/refresh/', TokenRefreshView.as_view()),
    path('auth/me/', VerifyAuthView.as_view()),
]