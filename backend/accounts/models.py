from django.db import models
from django.contrib.auth.models import User

# UserProfile extensions for built-in User model
class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    address = models.TextField()

    def __str__(self):
        return self.user.username
