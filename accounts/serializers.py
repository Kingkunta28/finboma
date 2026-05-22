from rest_framework import serializers
from .models import User, DeviceLogin
from django.utils.text import slugify


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'first_name', 'last_name', 'is_verified', 'role')


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    username = serializers.CharField(required=False, allow_blank=True)
    full_name = serializers.CharField(required=False, allow_blank=True, write_only=True)
    company = serializers.CharField(required=False, allow_blank=True, write_only=True)

    class Meta:
        model = User
        fields = ('username', 'email', 'password', 'first_name', 'last_name', 'full_name', 'company')

    def validate(self, attrs):
        if not attrs.get('username') and not attrs.get('full_name') and not attrs.get('email'):
            raise serializers.ValidationError('Provide at least email and full name or username.')
        return attrs

    def _generate_username(self, validated_data):
        base = (
            validated_data.get('username')
            or slugify(validated_data.get('full_name', ''))
            or validated_data['email'].split('@')[0]
        )
        base = base[:140] or 'user'
        candidate = base
        counter = 1
        while User.objects.filter(username=candidate).exists():
            candidate = f'{base}{counter}'
            counter += 1
        return candidate

    def create(self, validated_data):
        full_name = (validated_data.pop('full_name', '') or '').strip()
        validated_data.pop('company', None)
        username = self._generate_username(validated_data)
        first_name = validated_data.get('first_name', '')
        last_name = validated_data.get('last_name', '')
        if full_name and (not first_name and not last_name):
            parts = full_name.split()
            first_name = parts[0]
            last_name = ' '.join(parts[1:]) if len(parts) > 1 else ''

        user = User.objects.create_user(
            username=username,
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=first_name,
            last_name=last_name,
        )
        return user


class DeviceLoginSerializer(serializers.ModelSerializer):
    class Meta:
        model = DeviceLogin
        fields = '__all__'


class LogoutSerializer(serializers.Serializer):
    refresh = serializers.CharField()


class PasswordResetRequestSerializer(serializers.Serializer):
    email = serializers.EmailField()


class PasswordResetConfirmSerializer(serializers.Serializer):
    uid = serializers.CharField()
    token = serializers.CharField()
    new_password = serializers.CharField()


class VerifyEmailSerializer(serializers.Serializer):
    uid = serializers.CharField()
    token = serializers.CharField()

