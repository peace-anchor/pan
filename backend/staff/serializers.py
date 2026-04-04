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
    # Accepts integer ID on write, returns it on read
    category = serializers.PrimaryKeyRelatedField(queryset=Category.objects.all())

    # Returns the category name on read (read-only)
    categoryName = serializers.CharField(source="category.name", read_only=True)

    # CamelCase mapping for frontend
    mediaType = serializers.CharField(
        source="media_type",
        allow_blank=True,
        required=False,
        default="none"
    )
    mediaUrl = serializers.CharField(
        source="media_url",
        allow_blank=True,
        allow_null=True,
        required=False,
        default=""
    )
    imageBase64 = serializers.CharField(
        source="image_base64",
        allow_blank=True,
        allow_null=True,
        required=False,
        default=""
    )

    publishedAt = serializers.DateTimeField(source="published_at", read_only=True)
    updatedAt = serializers.DateTimeField(source="updated_at", read_only=True)

    class Meta:
        model = News
        fields = [
            "id",
            "title",
            "body",
            "author",
            "category",      # integer ID — used for writes
            "categoryName",  # name string — used for reads/display
            "featured",
            "mediaType",
            "mediaUrl",
            "imageBase64",
            "publishedAt",
            "updatedAt",
        ]

    def validate(self, data):
        media_type = data.get("media_type", "none")
        media_url = data.get("media_url", "")
        image_base64 = data.get("image_base64", "")

        if media_type == "youtube" and not media_url:
            raise serializers.ValidationError({
                "mediaUrl": "YouTube URL is required for youtube media type."
            })

        if media_type == "image" and not (media_url or image_base64):
            raise serializers.ValidationError({
                "mediaUrl": "Provide an image URL or upload a file."
            })

        return data