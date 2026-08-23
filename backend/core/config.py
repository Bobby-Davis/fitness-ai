# Import Python's built-in os module.
# We use it to read environment variables.
import os

# Import load_dotenv so we can load values from our .env file.
from dotenv import load_dotenv


# Load environment variables from the .env file.
load_dotenv()


# Read the OpenAI API key from the environment.
# The key stays outside of our source code.
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")