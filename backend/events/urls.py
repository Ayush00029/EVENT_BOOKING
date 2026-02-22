from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView
from .views import (
    EventListView,
    EventDetailView,
    RegisterView,
    CreateEventView,
    CreateBookingView,
    MyBookingsView,
    AdminTokenObtainPairView
)

urlpatterns = [
    path('', EventListView.as_view()),                     # GET all events
    path('<int:pk>/', EventDetailView.as_view()),          # GET event detail
    path('register/', RegisterView.as_view()),             # POST register
    path('login/', TokenObtainPairView.as_view()),         # POST login
    path('admin-login/', AdminTokenObtainPairView.as_view()), # POST admin login
    path('create/', CreateEventView.as_view()),            # POST (Admin only)
    path('book/', CreateBookingView.as_view()),            # POST booking
    path('my-bookings/', MyBookingsView.as_view()),        # GET user bookings
]