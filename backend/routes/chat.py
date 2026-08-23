# Import APIRouter from FastAPI.
# APIRouter lets us define API endpoints in a separate file
# instead of putting every endpoint inside main.py.
from fastapi import APIRouter

# Import our ChatRequest model.
# This defines and validates the data expected by the /chat endpoint.
from models.chat import ChatRequest

# Import our AI service function.
# The route will call this function when it needs an AI response.
from services.ai_services import get_fitness_response


# Create a router object.
# This router will contain the endpoints defined in this file.
router = APIRouter()


# Create a POST endpoint at "/chat".
# When a POST request is sent here, FastAPI runs the function below.
@router.post("/chat")
def chat(request: ChatRequest):

    # Call our AI service and pass it the information
    # that FastAPI received and validated.
    ai_response = get_fitness_response(
        message=request.message,
        goal=request.goal,
        experience_level=request.experience_level,
        days_per_week=request.days_per_week,
        equipment=request.equipment
    )

    # Return the original user message and the AI-generated response.
    # FastAPI automatically converts this dictionary into JSON.
    return {
        "message": request.message,
        "response": ai_response
    }