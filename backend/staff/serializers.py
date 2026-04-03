from rest_framework import serializers
from .models import News, Category

class RequestOTPSerializer(serializers.Serializer):
    email = serializers.EmailField()

class VerifyOTPSerializer(serializers.Serializer):
    email = serializers.EmailField()
    otp = serializers.CharField(max_length=6, min_length=6)
    
class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name"]


class NewsSerializer(serializers.ModelSerializer):
    # Convert FK → readable string
    category = serializers.SlugRelatedField(
        slug_field="name",
        queryset=Category.objects.all()
    )

    # CamelCase mapping for frontend
    mediaType = serializers.CharField(source="media_type")
    mediaUrl = serializers.CharField(source="media_url", allow_blank=True, required=False)
    imageBase64 = serializers.CharField(source="image_base64", allow_blank=True, required=False)

    publishedAt = serializers.DateTimeField(source="published_at", read_only=True)
    updatedAt = serializers.DateTimeField(source="updated_at", read_only=True)

    class Meta:
        model = News
        fields = [
            "id",
            "title",
            "body",
            "author",
            "category",
            "featured",
            "mediaType",
            "mediaUrl",
            "imageBase64",
            "publishedAt",
            "updatedAt",
        ]

    def validate(self, data):
        media_type = data.get("media_type")
        media_url = data.get("media_url")
        image_base64 = data.get("image_base64")

        if media_type == "youtube" and not media_url:
            raise serializers.ValidationError({
                "mediaUrl": "YouTube URL is required for youtube media type."
            })

        if media_type == "image" and not (media_url or image_base64):
            raise serializers.ValidationError({
                "mediaUrl": "Provide an image URL or upload a file."
            })

        return data