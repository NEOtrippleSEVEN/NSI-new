"""
Custom validators for data validation.
"""

import re
from typing import Optional


def validate_email(email: str) -> bool:
    """
    Validate email format.

    Args:
        email: Email address

    Returns:
        True if valid
    """
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return bool(re.match(pattern, email))


def validate_url(url: str) -> bool:
    """
    Validate URL format.

    Args:
        url: URL string

    Returns:
        True if valid
    """
    pattern = r'^https?://[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}.*$'
    return bool(re.match(pattern, url))


def validate_company_stage(stage: str) -> bool:
    """
    Validate company stage.

    Args:
        stage: Company stage

    Returns:
        True if valid
    """
    from app.utils.constants import COMPANY_STAGES
    return stage.lower() in COMPANY_STAGES


def validate_score(score: float) -> bool:
    """
    Validate score is between 0 and 100.

    Args:
        score: Score value

    Returns:
        True if valid
    """
    return 0 <= score <= 100
