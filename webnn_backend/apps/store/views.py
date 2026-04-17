from django.shortcuts import render
from rest_framework.response import Response
from rest_framework import status
from rest_framework.generics import GenericAPIView
from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework_simplejwt.authentication import JWTAuthentication

from rest_framework.filters import SearchFilter, OrderingFilter
from apps.store.filter import ProductFilter
from django_filters.rest_framework import DjangoFilterBackend

from apps.store.pagination import CustomPagination
from apps.store.models import Category, Product, Cart, CartItem, Order, OrderItem
from apps.store.serializers import ProductSerializer, CategorySerializer, CartSerializer, CartItemSerializer, AddToCartSerializer, OrderSerializer, OrderItemSerializer


class ProductViewset(ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    lookup_field = "pk"
    pagination_class = CustomPagination
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_class = ProductFilter
    search_fields = ["name", "price", "category__name"]
    ordering_fields = ["created_at"]

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            permission_classes = [AllowAny]
        else:
            permission_classes = [IsAuthenticated]

        return [permission() for permission in permission_classes]


class CartItemViewset(ModelViewSet):
    queryset = CartItem.objects.all()
    serializer_class = CartItemSerializer
    lookup_field = "pk"
    permission_classes = [AllowAny]

    # def get_permissions(self):
    #     if self.action in ["list", "retrieve", "create", "destroy", "partial_update"]:
    #         permission_classes = [AllowAny]
    #     else:
    #         permission_classes = [IsAuthenticated]

    #     return [permission() for permission in permission_classes]

    def list(self, request):
        user = request.user if request.user.is_authenticated else None
        cart, created = Cart.objects.get_or_create(user=user)
        serializer = CartSerializer(cart)
        return Response({"data": serializer.data}, status=status.HTTP_200_OK)

    def create(self, request):
        user = request.user if request.user.is_authenticated else None
        product_id = request.data.get("product")

        if not product_id:
            return Response({"error": "Product is required"}, status=status.HTTP_400_BAD_REQUEST)

        product = Product.objects.get(id=product_id)
        cart, created = Cart.objects.get_or_create(user=user)

        item, created = CartItem.objects.get_or_create(
            cart=cart,
            product=product
        )

        if not created:
            item.quantity += 1
            item.save()

        serializer = CartSerializer(cart)
        return Response({"success": "Product added to cart", "data": serializer.data}, status=status.HTTP_200_OK)

    def partial_update(self, request, pk=None):
        quantity = request.data.get("quantity")

        if not pk or quantity is None:
            return Response({"error": "Item id and Quantity is required"}, status=status.HTTP_404_NOT_FOUND)

        try:
            item = CartItem.objects.get(id=pk)

            if int(quantity) < 1:
                item.delete()
                return Response({"error": "Quantity must be at least 1"}, status=status.HTTP_400_BAD_REQUEST0)

            item.quantity = quantity
            item.save()

            serializer = self.get_serializer(item)

            return Response({"success": "Item updated", "data": serializer.data}, status=status.HTTP_200_OK)

        except CartItem.DoesNotExist:
            return Response({"error": "Cart Item not found"}, status=status.HTTP_404_NOT_FOUND)

    def destroy(self, request, pk=None):
        try:
            cart_item = CartItem.objects.get(id=pk)
            cart_item.delete()

            return Response({"success": "CartItem deleted from item"}, status=status.HTTP_200_OK)

        except CartItem.DoesNotExist:
            return Response({"error": "CartItem not Found"}, status=status.HTTP_204_NO_CONTENT)


class OrderItemViewset(ModelViewSet):
    queryset = OrderItem.objects.all()
    serializer_class = OrderItemSerializer
    permission_classes = [AllowAny]

    def list(self, request):
        user = request.user if request.user.is_authenticated else None
        order, _ = Order.objects.get_or_create(user=user)
        serializer = OrderSerializer(order)
        return Response({"data": serializer.data}, status=status.HTTP_200_OK)

    def create(self, request):
        data = request.data
        name = data.get("name")
        address = data.get("address")
        phone = data.get("phone")
        payment_method = data.get("payment_method", "COD")

        try:

            user = request.user if request.user.is_authenticated else None
            cart = Cart.objects.get(user=user)

            if not cart and not cart.cart_items.exists():
                return Response({"error": "Cart is empty"}, status=status.HTTP_400_BAD_REQUEST)

            total = sum(float(item.product.price) *
                        item.quantity for item in cart.cart_items.all())
            order, _ = Order.objects.get_or_create(
                user=user, total_amount=total)

            for item in cart.cart_items.all():
                OrderItem.objects.create(
                    order=order,
                    product=item.product,
                    quantity=item.quantity,
                    price=item.product.price,
                )
            cart.cart_items.all().delete()
            return Response({"success": "Order placed successfully", "order_id": order.id}, status=status.HTTP_200_OK)

        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
