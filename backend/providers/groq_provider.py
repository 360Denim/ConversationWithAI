from langchain_groq import ChatGroq

from backend.config import settings


class GroqProvider:

    def __init__(self):
        self.llm = ChatGroq(
            model="llama-3.3-70b-versatile",
            api_key=settings.GROQ_API_KEY,
            temperature=0.7,
        )

    async def chat(self, message: str):

        response = await self.llm.ainvoke(message)

        return response.content