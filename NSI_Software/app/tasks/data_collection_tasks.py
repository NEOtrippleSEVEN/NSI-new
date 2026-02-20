"""
Celery tasks for data collection.
"""

from typing import List
from celery import shared_task
import asyncio

from app.db.session import SessionLocal
from app.services.data_pipeline.processor import DataPipeline
from app.crud import company


@shared_task(name="collect_signals_for_company")
def collect_signals_for_company_task(company_id: str) -> dict:
    """
    Collect signals for a single company.

    Args:
        company_id: Company UUID

    Returns:
        Task result dictionary
    """
    try:
        pipeline = DataPipeline()
        result = asyncio.run(pipeline.run_for_company(company_id))

        return {
            "status": "success",
            "company_id": company_id,
            "signals_collected": result.get("signals_collected", 0)
        }

    except Exception as e:
        return {
            "status": "error",
            "company_id": company_id,
            "error": str(e)
        }


@shared_task(name="collect_signals_batch")
def collect_signals_batch_task(company_ids: List[str]) -> dict:
    """
    Collect signals for a batch of companies.

    Args:
        company_ids: List of company UUIDs

    Returns:
        Task result dictionary
    """
    try:
        pipeline = DataPipeline()
        result = asyncio.run(pipeline.run_batch(company_ids))

        return {
            "status": "success",
            "total_companies": result.get("total_companies", 0),
            "successful": result.get("successful", 0)
        }

    except Exception as e:
        return {"status": "error", "error": str(e)}


@shared_task(name="collect_signals_daily")
def collect_signals_daily() -> dict:
    """
    Daily scheduled task to collect signals for all companies.

    Returns:
        Task result dictionary
    """
    db = SessionLocal()
    try:
        # Get all active companies
        companies = company.company.get_multi(db, skip=0, limit=100000)
        company_ids = [str(c.id) for c in companies]

        # Process in chunks of 100
        chunk_size = 100
        total_chunks = (len(company_ids) + chunk_size - 1) // chunk_size

        for i in range(0, len(company_ids), chunk_size):
            chunk = company_ids[i:i + chunk_size]
            collect_signals_batch_task.delay(chunk)

        return {
            "status": "queued",
            "total_companies": len(company_ids),
            "chunks": total_chunks
        }

    except Exception as e:
        return {"status": "error", "error": str(e)}
    finally:
        db.close()
