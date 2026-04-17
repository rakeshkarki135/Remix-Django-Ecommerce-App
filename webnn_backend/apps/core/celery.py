
import os

from celery import Celery

# set the default django setting module for celery program
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "apps.core.settings")

app = Celery("core")

# namespace="CELERY" means all celery related configurations keys should with CELERY prefix
app.config_from_object("django.conf:settings", namespace="CELERY")


# load task from all registered django apps
app.autodiscover_tasks()


@app.task(bind=True, ignore_result=True)
def debug_task(self):
    print(f"Request: {self.request!r}")
