from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.views.decorators.csrf import ensure_csrf_cookie
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from .models import UserProfile

@api_view(['POST'])
@permission_classes([AllowAny])
def signup_view(request):
    """
    Signup API
    POST /api/signup/
    Input: username, password, confirm_password, email, address
    """
    username = request.data.get('username', '').strip()
    password = request.data.get('password', '')
    confirm_password = request.data.get('confirm_password', '')
    email = request.data.get('email', '').strip()
    address = request.data.get('address', '').strip()

    # Validation
    if not username:
        return Response({"error": "Username is required"}, status=status.HTTP_400_BAD_REQUEST)
    if not password:
        return Response({"error": "Password is required"}, status=status.HTTP_400_BAD_REQUEST)
    if not confirm_password:
        return Response({"error": "Confirm Password is required"}, status=status.HTTP_400_BAD_REQUEST)
    if not email:
        return Response({"error": "Email is required"}, status=status.HTTP_400_BAD_REQUEST)
    if not address:
        return Response({"error": "Address is required"}, status=status.HTTP_400_BAD_REQUEST)

    if password != confirm_password:
        return Response({"error": "Passwords do not match"}, status=status.HTTP_400_BAD_REQUEST)

    # Check duplicate username
    if User.objects.filter(username=username).exists():
        return Response({"error": "User already exists"}, status=status.HTTP_400_BAD_REQUEST)

    try:
        # Create User
        user = User.objects.create_user(
            username=username,
            email=email,
            password=password
        )
        # Create User Profile with Address
        UserProfile.objects.create(
            user=user,
            address=address
        )
        return Response({"message": "User created successfully"}, status=status.HTTP_201_CREATED)
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    """
    Login API
    POST /api/login/
    Input: username, password
    """
    username = request.data.get('username', '').strip()
    password = request.data.get('password', '')

    if not username or not password:
        return Response({"error": "Username and password are required"}, status=status.HTTP_400_BAD_REQUEST)

    user = authenticate(username=username, password=password)

    if user is not None:
        login(request, user)
        return Response({
            "message": "Login successful",
            "username": user.username
        }, status=status.HTTP_200_OK)
    else:
        return Response({"error": "Invalid username or password"}, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['GET'])
@permission_classes([AllowAny])
@ensure_csrf_cookie
def current_user_view(request):
    """
    Current User API
    GET /api/user/
    Determines if user is authenticated and returns details
    """
    if request.user.is_authenticated:
        # Retrieve address from Profile
        address = ""
        if hasattr(request.user, 'profile'):
            address = request.user.profile.address

        return Response({
            "authenticated": True,
            "username": request.user.username,
            "email": request.user.email,
            "address": address
        }, status=status.HTTP_200_OK)
    
    return Response({
        "authenticated": False
    }, status=status.HTTP_200_OK)


@api_view(['POST'])
def logout_view(request):
    """
    Logout API
    POST /api/logout/
    """
    logout(request)
    return Response({"message": "Logged out successfully"}, status=status.HTTP_200_OK)
