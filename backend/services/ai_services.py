# Import the OpenAI class so we can communicate
# with the OpenAI API.
from openai import OpenAI

# Import our API key from the application's configuration.
from core.config import OPENAI_API_KEY

# Import the instructions that define how our
# fitness assistant should behave.
from prompts.fitness_prompt import FITNESS_AI_INSTRUCTIONS


# Create the OpenAI client.
# This object handles communication with the OpenAI API.
client = OpenAI(
    api_key=OPENAI_API_KEY
)


# Create a function responsible for sending
# fitness requests to the AI model.
def get_fitness_response(
    message: str,
    goal: str,
    experience_level: str,
    days_per_week: int,
    equipment: list[str]
) -> str:

    # Build additional context about the user.
    # This allows the AI to personalize its response.
    user_context = f"""
User fitness information:

Goal: {goal}
Experience level: {experience_level}
Training days per week: {days_per_week}
Available equipment: {", ".join(equipment)}

User message:
{message}
"""

    # Send the request to the OpenAI API.
    response = client.responses.create(
        model="gpt-5.6-luna",
        instructions=FITNESS_AI_INSTRUCTIONS,
        input=user_context
    )

    # Return only the generated text.
    return response.output_text