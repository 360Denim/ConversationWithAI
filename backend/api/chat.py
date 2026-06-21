from fastapi import APIRouter
from backend.schemas.chat import ChatRequest
from backend.services.chat_service import generate_response

router = APIRouter(prefix="/api")

@router.post("/chat")
async def chat(req: ChatRequest):

    response = await generate_response(
        req.message
    )

    return {
        "response": response
    }