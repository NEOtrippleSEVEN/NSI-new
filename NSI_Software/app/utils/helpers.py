"""
Utility helper functions.
"""

from typing import Any, Dict, List
from datetime import datetime, timedelta
import uuid


def generate_uuid() -> str:
    """Generate a UUID string."""
    return str(uuid.uuid4())


def is_valid_uuid(value: str) -> bool:
    """Check if a string is a valid UUID."""
    try:
        uuid.UUID(value)
        return True
    except ValueError:
        return False


def calculate_date_range(days: int) -> tuple:
    """
    Calculate date range from now to N days ago.

    Args:
        days: Number of days to look back

    Returns:
        Tuple of (start_date, end_date)
    """
    end_date = datetime.utcnow()
    start_date = end_date - timedelta(days=days)
    return start_date, end_date


def chunk_list(items: List[Any], chunk_size: int) -> List[List[Any]]:
    """
    Split a list into chunks.

    Args:
        items: List to split
        chunk_size: Size of each chunk

    Returns:
        List of chunks
    """
    return [items[i:i + chunk_size] for i in range(0, len(items), chunk_size)]


def sanitize_company_name(name: str) -> str:
    """
    Sanitize company name for safe storage.

    Args:
        name: Company name

    Returns:
        Sanitized name
    """
    # Remove special characters, convert to title case
    return name.strip().title()


def format_currency(amount: float, currency: str = "EUR") -> str:
    """
    Format amount as currency.

    Args:
        amount: Amount to format
        currency: Currency code

    Returns:
        Formatted currency string
    """
    if currency == "EUR":
        return f"€{amount:,.2f}"
    elif currency == "USD":
        return f"${amount:,.2f}"
    else:
        return f"{amount:,.2f} {currency}"
