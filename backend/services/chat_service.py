# from backend.providers.mock_provider import MockProvider
# from backend.providers.groq_provider import GroqProvider
from backend.providers.factory import ProviderFactory


# async def generate_response(
#     message: str
# ):
#     provider = GroqProvider()

#     return await provider.chat(message)from backend.providers.factory import ProviderFactory


async def generate_response(message: str):

    provider = ProviderFactory.get_provider()

    return await provider.chat(message)