
from rest_framework.routers import DefaultRouter
from apps.store.views import ProductViewset, CartItemViewset, OrderItemViewset


router = DefaultRouter()
router.register(r"product", ProductViewset, basename="products")
router.register(r"cart", CartItemViewset, basename="cart")
router.register(r"order", OrderItemViewset, basename="order")
urlpatterns = router.urls
