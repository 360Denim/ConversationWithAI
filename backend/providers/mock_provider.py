from .base import BaseProvider

class MockProvider(BaseProvider):

    async def chat(self, message: str):
        return f"You said: {message}"