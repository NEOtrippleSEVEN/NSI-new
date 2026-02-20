"""
Celery tasks for score calculation.
"""

from typing import List
from celery import shared_task

from app.db.session import SessionLocal
from app.services.scoring.engine import ScoringEngine
from app.crud import company, signal, score


@shared_task(name="calculate_company_score")
def calculate_company_score_task(company_id: str) -> dict:
    """
    Background task to calculate score for one company.

    Args:
        company_id: Company UUID

    Returns:
        Task result dictionary
    """
    db = SessionLocal()
    try:
        # Fetch company
        company_obj = company.company.get(db, id=company_id)
        if not company_obj:
            return {"status": "error", "error": "Company not found"}

        # Fetch recent signals
        signal_list = signal.signal.get_by_company(
            db,
            company_id=company_id,
            days_back=90,
            limit=1000
        )

        # Run scoring engine
        engine = ScoringEngine()
        score_data = engine.calculate_score(company_obj, signal_list)

        # Save score to database
        from app.schemas.score import ScoreCreate
        score_obj = score.score.create(db, obj_in=ScoreCreate(**score_data))

        return {
            "status": "success",
            "company_id": company_id,
            "score": float(score_data["overall_score"])
        }

    except Exception as e:
        return {
            "status": "error",
            "company_id": company_id,
            "error": str(e)
        }
    finally:
        db.close()


@shared_task(name="batch_calculate_scores")
def batch_calculate_scores_task(company_ids: List[str]) -> dict:
    """
    Calculate scores for multiple companies.

    Args:
        company_ids: List of company UUIDs

    Returns:
        Task result dictionary
    """
    results = []
    for company_id in company_ids:
        # Queue individual score calculations
        result = calculate_company_score_task.delay(company_id)
        results.append({
            "company_id": company_id,
            "task_id": result.id
        })

    return {
        "status": "queued",
        "count": len(company_ids),
        "tasks": results
    }


@shared_task(name="recalculate_all_scores")
def recalculate_all_scores_task() -> dict:
    """
    Recalculate scores for all active companies.
    Run this as a scheduled task (e.g., daily).

    Returns:
        Task result dictionary
    """
    db = SessionLocal()
    try:
        # Get all company IDs
        companies = company.company.get_multi(db, skip=0, limit=100000)
        company_ids = [str(c.id) for c in companies]

        # Queue batch calculation
        result = batch_calculate_scores_task.delay(company_ids)

        return {
            "status": "queued",
            "total_companies": len(company_ids),
            "task_id": result.id
        }

    except Exception as e:
        return {"status": "error", "error": str(e)}
    finally:
        db.close()
