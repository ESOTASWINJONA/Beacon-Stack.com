from rest_framework.serializers import ModelSerializer
from .models import *

class contact_ser1 (ModelSerializer):
    class Meta:
        model = contact
        fields = '__all__'

class consultancy_ser1 (ModelSerializer):
    class Meta:
        model = consultancy
        fields = '__all__'