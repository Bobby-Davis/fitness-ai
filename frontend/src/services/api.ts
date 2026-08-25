// Define the shape of the data that our FastAPI /chat endpoint expects.
//
// This mirrors the ChatRequest model we created in Python.
export type ChatRequest = {
  // The user's current message.
  message: string

  // The user's main fitness goal.
  goal: string

  // The user's training experience level.
  experience_level: string

  // Number of days the user trains each week.
  days_per_week: number

  // Equipment available to the user.
  equipment: string[]
}


// Define the shape of the data that our backend sends back.
//
// Right now our FastAPI route returns:
// {
//   "message": "...",
//   "response": "..."
// }
export type ChatResponse = {
  // Echo of the original user message.
  message: string

  // The AI-generated response.
  response: string
}


// Create a reusable function that sends a chat request
// from the React frontend to the FastAPI backend.
export async function sendChatMessage(
  // The function expects one argument named request
  // and that argument must match the ChatRequest type.
  request: ChatRequest

// Promise<ChatResponse> means:
// this function is asynchronous, and when it finishes,
// it should give us a ChatResponse object.
): Promise<ChatResponse> {

  // Send an HTTP request to our FastAPI /chat endpoint.
  const response = await fetch(
    'http://127.0.0.1:8000/chat',
    {
      // Use POST because we are sending data to the backend.
      method: 'POST',

      // Tell FastAPI that the request body contains JSON.
      headers: {
        'Content-Type': 'application/json'
      },

      // Convert our JavaScript/TypeScript object into JSON text
      // before sending it across HTTP.
      body: JSON.stringify(request)
    }
  )

  // Check whether the backend returned a successful HTTP status.
  //
  // response.ok is true for successful 2xx responses
  // such as 200 OK.
  if (!response.ok) {
    // Throw an error if the backend request failed.
    throw new Error('Failed to get a response from Fitness AI')
  }

  // Convert the JSON response body from the backend
  // into a JavaScript object.
  const data: ChatResponse = await response.json()

  // Return that parsed response to whoever called this function.
  return data
}