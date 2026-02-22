from rest_framework import generics
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework.exceptions import AuthenticationFailed
from django.db import transaction
from django.shortcuts import get_object_or_404

from .models import Event, Booking
from .serializers import EventSerializer, BookingSerializer, RegisterSerializer

class AdminTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)
        if not self.user.is_superuser and not self.user.is_staff:
            raise AuthenticationFailed("Only Admin Can Login Here")
        return data

class AdminTokenObtainPairView(TokenObtainPairView):
    serializer_class = AdminTokenObtainPairSerializer

# =============================
# List all events (Public)
# =============================
class EventListView(generics.ListAPIView):
    queryset = Event.objects.all()
    serializer_class = EventSerializer


# =============================
# Event detail
# =============================
class EventDetailView(generics.RetrieveAPIView):
    queryset = Event.objects.all()
    serializer_class = EventSerializer


# =============================
# Register user
# =============================
class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer


# =============================
# Admin Create Event
# =============================
class CreateEventView(generics.CreateAPIView):
    queryset = Event.objects.all()
    serializer_class = EventSerializer
    permission_classes = [IsAdminUser]  # 🔒 Only admin can create


# =============================
# Create booking
# =============================
class CreateBookingView(APIView):
    permission_classes = [IsAuthenticated]

    @transaction.atomic
    def post(self, request):
        event_id = request.data.get("event")
        quantity = int(request.data.get("quantity", 1))

        event = get_object_or_404(Event, id=event_id)

        if event.available_seats < quantity:
            return Response({"error": "Not enough seats"}, status=400)

        total_price = event.price * quantity

        event.available_seats -= quantity
        event.save()

        booking = Booking.objects.create(
            user=request.user,
            event=event,
            quantity=quantity,
            total_price=total_price
        )

        serializer = BookingSerializer(booking)
        return Response(serializer.data)


# =============================
# User booking history
# =============================
class MyBookingsView(generics.ListAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(user=self.request.user)