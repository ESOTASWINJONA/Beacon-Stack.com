from django.db import models

class contact (models.Model):
    username = models.CharField(max_length=100)
    email = models.EmailField()
    message = models.TextField()

    def __str__(self):
        return self.username
    

class consultancy (models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    company = models.TextField()

    def __str__(self):
        return self.name