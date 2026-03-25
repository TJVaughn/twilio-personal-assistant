"""
twilio_client.py
----------------
Singleton-style factory that returns an authenticated Twilio REST client.
Credentials are loaded from environment variables (via .env).
"""

import os
from functools import lru_cache

from dotenv import load_dotenv
from twilio.rest import Client

load_dotenv()


@lru_cache(maxsize=1)
def get_client(account_sid: str | None = None, auth_token: str | None = None) -> Client:
    """
    Return an authenticated Twilio REST Client.

    Credentials are resolved in this order:
      1. Explicit arguments (useful for sub-account support)
      2. TWILIO_ACCOUNT_SID / TWILIO_AUTH_TOKEN environment variables

    The result is cached so the same Client instance is reused across calls.
    """
    sid = account_sid or os.environ.get("TWILIO_ACCOUNT_SID")
    token = auth_token or os.environ.get("TWILIO_AUTH_TOKEN")

    if not sid or not token:
        raise EnvironmentError(
            "Twilio credentials not found. "
            "Set TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN in your .env file."
        )

    return Client(sid, token)


def get_account_sid() -> str:
    """Convenience helper — returns the configured Account SID."""
    return os.environ.get("TWILIO_ACCOUNT_SID", "")
