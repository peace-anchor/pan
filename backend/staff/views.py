from rest_framework import viewsets, status
from rest_framework.response import Response
from .models import News, Category, CustomAdmin
from .serializers import NewsSerializer, CategorySerializer, RequestOTPSerializer, VerifyOTPSerializer
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken


class RequestOTPView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RequestOTPSerializer(data=request.data)
        if serializer.is_valid():
            email = serializer.validated_data['email']
            try:
                user = CustomAdmin.objects.get(email=email, is_active=True)
                user.generate_otp()
                return Response({"message": "OTP sent to email."}, status=status.HTTP_200_OK)
            except CustomAdmin.DoesNotExist:
                return Response({"message": "If this email exists, an OTP has been sent."}, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class VerifyOTPView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = VerifyOTPSerializer(data=request.data)
        if serializer.is_valid():
            email = serializer.validated_data['email']
            otp = serializer.validated_data['otp']

            try:
                user = CustomAdmin.objects.get(email=email)
                if user.verify_otp(otp):
                    refresh = RefreshToken.for_user(user)
                    return Response({
                        "user": {
                            "email": user.email,
                            "full_name": f"{user.first_name} {user.last_name}"
                        },
                        "access": str(refresh.access_token),
                        "refresh": str(refresh)
                    }, status=status.HTTP_200_OK)

                return Response({"error": "Invalid or expired OTP."}, status=status.HTTP_401_UNAUTHORIZED)
            except CustomAdmin.DoesNotExist:
                return Response({"error": "User not found."}, status=status.HTTP_404_NOT_FOUND)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class VerifyAuthView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        return Response({
            "email": user.email,
            "full_name": f"{user.first_name} {user.last_name}"
        })


class NewsViewSet(viewsets.ModelViewSet):
    queryset = News.objects.select_related("category").all()
    serializer_class = NewsSerializer

    def create(self, request, *args, **kwargs):
        """
        Override to ensure clean response format
        """
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)

        return Response(serializer.data, status=status.HTTP_201_CREATED)

    def update(self, request, *args, **kwargs):
        """
        Handles PUT requests
        """
        partial = kwargs.pop("partial", False)
        instance = self.get_object()

        serializer = self.get_serializer(
            instance,
            data=request.data,
            partial=partial
        )
        serializer.is_valid(raise_exception=True)
        self.perform_update(serializer)

        return Response(serializer.data)

    def destroy(self, request, *args, **kwargs):
        """
        DELETE /news/:id
        """
        instance = self.get_object()
        self.perform_destroy(instance)
        return Response(status=status.HTTP_204_NO_CONTENT)


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer