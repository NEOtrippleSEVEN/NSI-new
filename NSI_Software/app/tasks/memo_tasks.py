"""
Celery tasks for investment memo generation.
"""

from celery import shared_task

from app.db.session import SessionLocal
from app.services.memo_generator import MemoGenerator
from app.crud import company, score, signal, memo
from app.schemas.memo import MemoCreate


@shared_task(name="generate_memo")
def generate_memo_task(company_id: str, user_id: str) -> dict:
    """
    Generate investment memo for a company.

    Args:
        company_id: Company UUID
        user_id: User UUID requesting the memo

    Returns:
        Task result dictionary
    """
    db = SessionLocal()
    try:
        # Fetch company
        company_obj = company.company.get(db, id=company_id)
        if not company_obj:
            return {"status": "error", "error": "Company not found"}

        # Fetch latest score
        score_obj = score.score.get_latest_for_company(db, company_id=company_id)
        if not score_obj:
            return {"status": "error", "error": "No score available"}

        # Fetch recent signals
        signal_list = signal.signal.get_by_company(
            db,
            company_id=company_id,
            days_back=90
        )

        # Generate memo
        generator = MemoGenerator()
        memo_content = generator.generate(
            company=company_obj.__dict__,
            score=score_obj.__dict__,
            signals=[s.__dict__ for s in signal_list]
        )

        # Save memo to database
        memo_data = {
            "company_id": company_id,
            "user_id": user_id,
            "title": memo_content["title"],
            "executive_summary": memo_content["executive_summary"],
            "market_analysis": memo_content["market_analysis"],
            "investment_thesis": memo_content["investment_thesis"],
            "status": "final"
        }

        memo_obj = memo.memo.create(db, obj_in=memo_data)

        return {
            "status": "success",
            "memo_id": str(memo_obj.id),
            "company_id": company_id
        }

    except Exception as e:
        return {"status": "error", "error": str(e)}
    finally:
        db.close()
