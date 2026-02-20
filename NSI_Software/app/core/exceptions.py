"""
Custom exception classes for the application.
"""

from fastapi import HTTPException, status


class NSInvestException(Exception):
    """Base exception for NSInvest application."""
    pass


class DatabaseException(NSInvestException):
    """Exception for database-related errors."""
    pass


class AuthenticationException(NSInvestException):
    """Exception for authentication errors."""
    pass


class AuthorizationException(NSInvestException):
    """Exception for authorization errors."""
    pass


class NotFoundException(NSInvestException):
    """Exception for resource not found errors."""
    pass


class ValidationException(NSInvestException):
    """Exception for validation errors."""
    pass


class RateLimitException(NSInvestException):
    """Exception for rate limit errors."""
    pass


class ExternalAPIException(NSInvestException):
    """Exception for external API errors."""
    pass


# HTTP Exception helpers
def not_found_exception(resource: str):
    """Create a 404 Not Found exception."""
    return HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail=f"{resource} not found"
    )


def unauthorized_exception(detail: str = "Not authenticated"):
    """Create a 401 Unauthorized exception."""
    return HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail=detail,
        headers={"WWW-Authenticate": "Bearer"},
    )


def forbidden_exception(detail: str = "Not authorized to access this resource"):
    """Create a 403 Forbidden exception."""
    return HTTPException(
        status_code=status.HTTP_403_FORBIDDEN,
        detail=detail
    )


def rate_limit_exceeded_exception():
    """Create a 429 Too Many Requests exception."""
    return HTTPException(
        status_code=status.HTTP_429_TOO_MANY_REQUESTS,
        detail="Rate limit exceeded. Please try again later.",
        headers={"Retry-After": "60"}
    )
