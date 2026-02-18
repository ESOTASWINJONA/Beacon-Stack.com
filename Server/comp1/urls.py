from django.urls import path
from .views import *

urlpatterns = [
    path('contact/', contact_view1.as_view()),
    path('contact/<int:id>/', contact_view1.as_view()),
    path('consultancy/', consultancy_view1.as_view()),
    path('consultancy/<int:id>/', consultancy_view1.as_view()),
]