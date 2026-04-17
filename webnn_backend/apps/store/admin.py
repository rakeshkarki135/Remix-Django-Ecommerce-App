from django.contrib import admin
from apps.store.models import Category, Product, UserProfile, Order, OrderItem, Cart, CartItem

# Register your models here.

admin.site.register(Category)
admin.site.register(Product)
admin.site.register(UserProfile)
admin.site.register(Order)
admin.site.register(OrderItem)
admin.site.register(Cart)
admin.site.register(CartItem)
