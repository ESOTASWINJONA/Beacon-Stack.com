from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from .models import *
from .serializers import *

class contact_view1 (APIView):

    def get(self, request, id = None):

        if id:
            var = contact_ser1 (get_object_or_404(contact, id=id))
            return Response(var.data, status=status.HTTP_200_OK)

        else:
            var = contact_ser1 (contact.objects.all(), many=True)
            return Response(var.data, status=status.HTTP_200_OK)        

    def post(self, request):
            
        var = contact_ser1 (data=request.data)
        if var.is_valid():
            var.save()
            return Response(var.data, status=status.HTTP_201_CREATED)

        else:
            return Response(var.errors, status=status.HTTP_400_BAD_REQUEST)

    def patch(self, request, id):
        
        var = contact_ser1 (contact.objects.get(id=id), data=request.data, partial=True)
        if var.is_valid():
            var.save()
            return Response(var.data, status=status.HTTP_200_OK)

        else:
            return Response(var.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, id):

        contact_ser1.get(id=id).delete()
        return Response({"message": "Deleted successfully"}, status=status.HTTP_204_NO_CONTENT)
    
class consultancy_view1 (APIView):

    def get(self, request, id = None):

        if id:
            var = consultancy_ser1 (get_object_or_404(consultancy, id=id))
            return Response(var.data, status=status.HTTP_200_OK)

        else:
            var = consultancy_ser1 (consultancy.objects.all(), many=True)
            return Response(var.data, status=status.HTTP_200_OK)        

    def post(self, request):
            
        var = consultancy_ser1 (data=request.data)
        if var.is_valid():
            var.save()
            return Response(var.data, status=status.HTTP_201_CREATED)

        else:
            return Response(var.errors, status=status.HTTP_400_BAD_REQUEST)

    def patch(self, request, id):
        
        var = consultancy_ser1 (contact.objects.get(id=id), data=request.data, partial=True)
        if var.is_valid():
            var.save()
            return Response(var.data, status=status.HTTP_200_OK)

        else:
            return Response(var.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, id):

        consultancy_ser1.get(id=id).delete()
        return Response({"message": "Deleted successfully"}, status=status.HTTP_204_NO_CONTENT)