import os
import django
import sys

# Ensure backend directory is in the Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from django.contrib.auth import get_user_model
User = get_user_model()

if not User.objects.filter(username='admin').exists():
    User.objects.create_superuser('admin', 'admin@example.com', 'admin')
    print("Admin created")
else:
    # also make sure the admin has the password "admin"
    u = User.objects.get(username='admin')
    u.set_password('admin')
    u.is_staff = True
    u.is_superuser = True
    u.save()
    print("Admin exists, password reset to 'admin'")
