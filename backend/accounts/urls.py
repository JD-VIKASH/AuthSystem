from django.urls import path
from .views import signup_view, login_view, current_user_view, logout_view

urlpatterns = [
    path('signup/', signup_view, name='signup'),
    path('login/', login_view, name='login'),
    path('user/', current_user_view, name='current_user'),
    path('logout/', logout_view, name='logout'),
]
