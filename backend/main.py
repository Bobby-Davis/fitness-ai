# Import FastAPI so we can create our backend application.
from fastapi import FastAPI

# Import the router containing our chat endpoints.
from routes.chat import router as chat_router


# Create the main FastAPI application.
app = FastAPI()


# Register our chat router with the FastAPI application.
# This makes the endpoints inside routes/chat.py
# available through our main application.
app.include_router(chat_router)


# Create a simple GET endpoint at "/".
# We keep this as a basic health check to verify
# that our backend application is running.
@app.get("/")
def home():

    # Return a simple JSON response.
    return {
        "message": "Fitness AI backend is running!"
    }