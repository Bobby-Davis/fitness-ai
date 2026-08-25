// Import useState from React.
// We use state to store values that can change while the user interacts
// with the page.
import { useState } from 'react'

// Import ReactMarkdown so we can render
// Markdown returned by the AI as formatted HTML-like React elements.
import ReactMarkdown from 'react-markdown'

// Import the function we created for calling our FastAPI backend.
import { sendChatMessage } from './services/api'

// Import the CSS file for this component.
import './App.css'


// Import our fitness profile form component.
// This component will eventually collect the user's goal,
// experience level, training frequency, and equipment.
import FitnessProfileForm from './components/FitnessProfileForm'

// Define the shape of the fitness profile
// that App.tsx expects to receive from FitnessProfileForm.
type FitnessProfile = {
  // User's selected fitness goal.
  goal: string

  // User's selected experience level.
  experienceLevel: string

  // Number of workout days per week.
  daysPerWeek: number

  // Equipment selected by the user.
  equipment: string[]
}

// Define the main React component.
function App() {

  // Store the text currently typed by the user.
  const [message, setMessage] = useState('')

  // Store the AI's response.
  // We start with an empty string because no response exists yet.
  const [response, setResponse] = useState('')

  // Store whether we are currently waiting for the backend.
  // This will let us show a loading message and disable the button.
  const [isLoading, setIsLoading] = useState(false)

  // Store the latest fitness profile received
  // from the FitnessProfileForm child component.
  const [profile, setProfile] = useState<FitnessProfile>({
    // These defaults match the defaults in the form.
    goal: 'muscle gain',
    experienceLevel: 'beginner',
    daysPerWeek: 4,
    equipment: [
      'dumbbells',
      'bench'
    ]
  })


  // Create a function that runs when the user clicks
  // the "Ask Fitness AI" button.
  async function handleSubmit() {

    // If the message is empty after removing extra spaces,
    // stop here instead of sending an empty request.
    if (!message.trim()) {
      return
    }

    // Tell React that we are now waiting for a response.
    setIsLoading(true)

    // Clear the previous AI response.
    setResponse('')

    try {
      // Send the user's current message along with
      // the profile values selected in FitnessProfileForm.
      const data = await sendChatMessage({
        // Send the current chat message.
        message: message,

        // Send the selected fitness goal.
        goal: profile.goal,

        // Convert our frontend camelCase name
        // to the snake_case name expected by FastAPI.
        experience_level: profile.experienceLevel,

        // Same idea here: FastAPI expects days_per_week.
        days_per_week: profile.daysPerWeek,

        // Send the selected equipment array.
        equipment: profile.equipment
      })

      // Store the AI-generated response in React state.
      setResponse(data.response)

    } catch (error) {

      // Log the full error in the browser console
      // so we can inspect it while developing.
      console.error(error)

      // Show a simple user-friendly message on the page.
      setResponse('Something went wrong while contacting Fitness AI.')

    } finally {

      // Whether the request succeeded or failed,
      // we are no longer waiting once this code runs.
      setIsLoading(false)
    }
  }


  return (
    // Main page container.
    <div className="app">

      {/* Main application title. */}
      <h1>Fitness AI</h1>

    
      {/* Short description. */}
      <p>
        Ask questions about workouts, exercises, training, and fitness.
      </p>

      {/* Pass setProfile to the child component.
          Whenever the form changes, FitnessProfileForm
          will call this function with the newest profile. */}
      <FitnessProfileForm
        onProfileChange={setProfile}
      />

      {/* User message input. */}
      <textarea
        placeholder="Ask Fitness AI something..."
        value={message}
        onChange={(event) => setMessage(event.target.value)}
      />

      {/* Run handleSubmit when the button is clicked. */}
      <button
        type="button"
        onClick={handleSubmit}

        // Disable the button while waiting for the backend.
        disabled={isLoading}
      >
        {/* Show different button text depending on loading state. */}
        {isLoading ? 'Thinking...' : 'Ask Fitness AI'}
      </button>

      {/* Only display the response area when the AI has returned text. */}
      {response && (
        <div className="response">

          {/* Heading for the AI response section. */}
          <h2>Fitness AI Response</h2>

          {/* Render the Markdown returned by the LLM.
              This converts Markdown syntax such as:
              **bold**
              ## headings
              - bullet lists
              into properly formatted React elements. */}
          <ReactMarkdown>
            {response}
          </ReactMarkdown>

        </div>
      )}

    </div>
  )
}


// Export the component so React can render it.
export default App