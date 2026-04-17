from django_filters import FilterSet
from apps.store.models import Product


class ProductFilter(FilterSet):
    class Meta:
        model = Product
        fields = {
            "name": ["icontains"],
            "category__name": ["exact"],
            "price": ["exact", "gt", "lt"],
        }
