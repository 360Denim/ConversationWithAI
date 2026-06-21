from backend.providers.groq_provider import GroqProvider

groq_provider = GroqProvider()


class ProviderFactory:

    @staticmethod
    def get_provider():
        return groq_provider