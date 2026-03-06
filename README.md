from django.db import models

class ExampleModel(models.Model):
    name = models.CharField(max_length=255)
    description = models.TextField()

# views.py
from django.shortcuts import render
from .models import ExampleModel

def example_view(request):
    examples = ExampleModel.objects.all()
    return render(request, 'example.html', {'examples': examples})

# urls.py
from django.urls import path
from . import views

urlpatterns = [
    path('example/', views.example_view, name='example_view'),
]
