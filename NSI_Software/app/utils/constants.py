"""
Application constants.
"""

# Company stages
COMPANY_STAGES = [
    "pre_seed",
    "seed",
    "series_a",
    "series_b",
    "series_c",
    "growth",
    "late"
]

# Signal types
SIGNAL_TYPES = [
    "hiring",
    "leadership",
    "geographic",
    "financial",
    "technical",
    "social",
    "product",
    "customer"
]

# Signal categories (three pillars)
SIGNAL_CATEGORIES = [
    "discover",
    "analyse",
    "connect"
]

# User tiers
USER_TIERS = [
    "free",
    "starter",
    "professional",
    "enterprise"
]

# Tier limits (API calls per hour)
TIER_LIMITS = {
    "free": 100,
    "starter": 500,
    "professional": 2000,
    "enterprise": 10000
}

# Memo status
MEMO_STATUS = [
    "draft",
    "final",
    "shared"
]

# Confidence levels
CONFIDENCE_LEVELS = [
    "low",
    "medium",
    "high"
]

# Industries
COMMON_INDUSTRIES = [
    "SaaS",
    "FinTech",
    "HealthTech",
    "EdTech",
    "E-Commerce",
    "Enterprise Software",
    "AI/ML",
    "Cybersecurity",
    "Developer Tools",
    "Infrastructure"
]
