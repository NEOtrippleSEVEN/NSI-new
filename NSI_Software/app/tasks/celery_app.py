"""
Celery application configuration for background tasks.
"""

from celery import Celery
from app.core.config import settings


# Create Celery app
celery_app = Celery(
    "nsinvest",
    broker=settings.CELERY_BROKER_URL,
    backend=settings.CELERY_RESULT_BACKEND
)

# Configure Celery
celery_app.conf.update(
    task_serializer=settings.CELERY_TASK_SERIALIZER,
    result_serializer=settings.CELERY_RESULT_SERIALIZER,
    accept_content=[settings.CELERY_TASK_SERIALIZER],
    timezone=settings.CELERY_TIMEZONE,
    enable_utc=settings.CELERY_ENABLE_UTC,
    task_track_started=True,
    task_time_limit=30 * 60,  # 30 minutes
    task_soft_time_limit=25 * 60,  # 25 minutes
    worker_prefetch_multiplier=1,
    worker_max_tasks_per_child=1000,
)

# Auto-discover tasks from the tasks module
celery_app.autodiscover_tasks(['app.tasks'])

# Optional: Celery beat schedule for periodic tasks
celery_app.conf.beat_schedule = {
    'collect-signals-daily': {
        'task': 'app.tasks.data_collection_tasks.collect_signals_daily',
        'schedule': 86400.0,  # Every 24 hours
        'options': {'expires': 3600}  # Expire after 1 hour
    },
    # Add more scheduled tasks as needed
}
