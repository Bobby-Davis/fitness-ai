// Import useState from React.
// We use state to remember which fitness goal the user selects.
import { useEffect, useState, } from 'react'


// Define the shape of the profile data
// that this component will send back to App.tsx.
type FitnessProfile = {
  // User's selected fitness goal.
  goal: string

  // User's selected experience level.
  experienceLevel: string

  // Number of training days per week.
  daysPerWeek: number

  // Selected equipment.
  equipment: string[]
}


// Define the props this component expects.
//
// onProfileChange is a function provided by App.tsx.
// We will call it whenever the profile changes.
type FitnessProfileFormProps = {
  onProfileChange: (profile: FitnessProfile) => void
}

// Define the FitnessProfileForm component.
function FitnessProfileForm({ onProfileChange }: FitnessProfileFormProps) {

  // Create a state variable named "goal".
  //
  // The starting value is "muscle gain".
  //
  // setGoal is the function React gives us
  // to update the selected goal.
  const [goal, setGoal] = useState('muscle gain')

  // Store the user's selected training experience level.
  // We start with "beginner" as the default value.
  const [experienceLevel, setExperienceLevel] = useState('beginner')

  // Store how many days per week the user plans to train.
  // We start with 4 days.
  const [daysPerWeek, setDaysPerWeek] = useState(4)

  // Store all equipment selected by the user.
  //
  // Unlike goal or experience level, equipment can contain
  // multiple values at the same time.
  const [equipment, setEquipment] = useState<string[]>([
    'dumbbells',
    'bench'
  ])

  // Run this effect whenever any profile value changes.
  //
  // The purpose is to send the latest profile information
  // back up to App.tsx.
  useEffect(() => {

    // Call the function that App.tsx provided
    // and send it the current profile values.
    onProfileChange({
      goal: goal,
      experienceLevel: experienceLevel,
      daysPerWeek: daysPerWeek,
      equipment: equipment
    })

  }, [
    // Re-run the effect whenever one of these values changes.
    goal,
    experienceLevel,
    daysPerWeek,
    equipment,
    onProfileChange
  ])
  
// Create a function that adds or removes equipment
// when the user checks or unchecks a checkbox.
function handleEquipmentChange(
  // The equipment name we are changing.
  item: string,

  // Whether the checkbox is currently checked.
  checked: boolean
) {

  // If the checkbox was checked,
  // add the equipment item to the existing array.
  if (checked) {
    setEquipment([
      ...equipment,
      item
    ])

    // Stop the function here after adding the item.
    return
  }

  // If the checkbox was unchecked,
  // create a new array that excludes that equipment item.
  setEquipment(
    equipment.filter(
      (equipmentItem) => equipmentItem !== item
    )
  )
}

  return (
    // Use a section to group the profile-related controls.
    <section>

      {/* Heading for this part of the page. */}
      <h2>Your Fitness Profile</h2>

      {/* Label describes what the dropdown is for. */}
      <label htmlFor="goal">
        Goal
      </label>

      {/* The select element creates a dropdown menu. */}
      <select
        // Connect this select element to the label above.
        id="goal"

        // React state controls which option is currently selected.
        value={goal}

        // Whenever the user selects a different option,
        // update the goal state with that new value.
        onChange={(event) => setGoal(event.target.value)}
      >

        {/* Each option represents one possible fitness goal. */}
        <option value="muscle gain">
          Muscle Gain
        </option>

        <option value="fat loss">
          Fat Loss
        </option>

        <option value="strength">
          Strength
        </option>

        <option value="general fitness">
          General Fitness
        </option>

      </select>

      {/* Label for the experience level dropdown. */}
      <label htmlFor="experience-level">
      Experience Level 
      </label>

      {/* Dropdown that lets the user choose their training experience. */}
      <select
      id="experience-level"

      // React state controls the selected value.
      value={experienceLevel}

      // Update the state whenever the user chooses a new option.
      onChange={(event) => setExperienceLevel(event.target.value)}
      >
      <option value="beginner">
          Beginner  
      </option>

      <option value="intermediate">
          Intermediate  
      </option>

      <option value="advanced">
          Advanced  
      </option>
      </select>


      {/* Label for the training-days input. */}
      <label htmlFor="days-per-week">
      Days Per Week
      </label>

      {/* Number input for weekly training frequency. */}
      <input
      id="days-per-week"
      type="number"

      // Limit the value to something reasonable.
      min={1}
      max={7}

      // The displayed value comes from our React state.
      value={daysPerWeek}

      // HTML input values arrive as strings.
      // Number(...) converts the value into a JavaScript number
      // before we store it in state.
      onChange={(event) => setDaysPerWeek(Number(event.target.value))}
      />


      {/* These are temporary so we can verify
          that all three state values update correctly. */}
      <p>
      Selected goal: {goal}
      </p>

      <p>
      Experience: {experienceLevel}
      </p>

      <p>
      Days per week: {daysPerWeek}
      </p>

      {/* Group the equipment checkboxes together. */}
      <fieldset>

        {/* Describe what this group of checkboxes controls. */}
        <legend>
          Available Equipment
        </legend>


        {/* Dumbbells checkbox. */}
        <label>
          <input
            type="checkbox"

            // Determine whether this checkbox should currently
            // appear checked by looking in the equipment array.
            checked={equipment.includes('dumbbells')}

            // When the checkbox changes, tell our helper function
            // which equipment changed and whether it is checked.
            onChange={(event) =>
              handleEquipmentChange(
                'dumbbells',
                event.target.checked
              )
            }
          />

          Dumbbells
        </label>


        {/* Bench checkbox. */}
        <label>
          <input
            type="checkbox"
            checked={equipment.includes('bench')}
            onChange={(event) =>
              handleEquipmentChange(
                'bench',
                event.target.checked
              )
            }
          />

          Bench
        </label>


        {/* Barbell checkbox. */}
        <label>
          <input
            type="checkbox"
            checked={equipment.includes('barbell')}
            onChange={(event) =>
              handleEquipmentChange(
                'barbell',
                event.target.checked
              )
            }
          />

          Barbell
        </label>


        {/* Pull-up bar checkbox. */}
        <label>
          <input
            type="checkbox"
            checked={equipment.includes('pull up bar')}
            onChange={(event) =>
              handleEquipmentChange(
                'pull up bar',
                event.target.checked
              )
            }
          />

          Pull-up Bar
        </label>

      </fieldset>

      {/* Temporarily show the selected equipment
          so we can verify that checkbox state is working. */}
      <p>
        Equipment: {equipment.join(', ')}
      </p>

    </section>
  )
}


// Export the component so App.tsx can use it.
export default FitnessProfileForm