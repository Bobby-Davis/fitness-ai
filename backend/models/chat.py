# Import BaseModel from Pydantic.
# We use it to define and validate incoming request data.
from pydantic import BaseModel


# Define the structure of a chat request.
class ChatRequest(BaseModel):

    # The user's current message.
    message: str

    # The user's main fitness goal.
    goal: str

    # The user's training experience level.
    experience_level: str

    # The number of days per week the user plans to train.
    days_per_week: int

    # A list of equipment available to the user.
    equipment: list[str]