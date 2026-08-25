# Import FastAPI so we can create our backend application.
from fastapi import FastAPI

# Import the router containing our chat endpoints.
from routes.chat import router as chat_router

# Import CORSMiddleware from FastAPI.
# This middleware lets our backend allow requests
# from a frontend running on a different origin.
from fastapi.middleware.cors import CORSMiddleware


# Create the main FastAPI application.
app = FastAPI()

# Add CORS middleware to our FastAPI application.
# This allows our React development server to call the backend.
app.add_middleware(
    CORSMiddleware,

    # Only allow requests from our local React development server.
    allow_origins=[
        "http://localhost:5173"
    ],

    # Allow credentials such as cookies or authorization headers.
    # We are not using them yet, but this keeps the setup ready.
    allow_credentials=True,

    # Allow all HTTP methods such as GET, POST, PUT, and DELETE.
    allow_methods=["*"],

    # Allow all request headers.
    allow_headers=["*"],
)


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