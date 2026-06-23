from motor.motor_asyncio import AsyncIOMotorClient

from .config import get_settings

settings = get_settings()
client: AsyncIOMotorClient | None = None


async def connect_db() -> None:
    global client
    if client is None:
        client = AsyncIOMotorClient(settings.mongodb_uri, serverSelectionTimeoutMS=3000)
        try:
            await client.admin.command("ping")
        except Exception:
            if not settings.use_demo_fallback:
                raise
            client.close()
            client = None


async def close_db() -> None:
    global client
    if client is not None:
        client.close()
        client = None


def get_db():
    if client is None:
        return None
    return client[settings.mongodb_db]
