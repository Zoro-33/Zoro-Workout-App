import { useState } from "react";
import { workouts } from "./data/workouts.js";
import MultiSectionWorkout from "./components/MultiSectionWorkout.jsx";
import "./index.css";
import WorkoutPage from "./components/WorkoutPage.jsx";


export default function App() {
  const [selectedWorkout, setSelectedWorkout] = useState(null);

  return (
    <div className="app-container">
      <h1 className="app-title">What today, Zoro?</h1>

      {!selectedWorkout && (
        <div className="workout-grid">
          {Object.entries(workouts).map(([key, workout]) => (
            <div
              key={key}
              className="workout-card"
              style={{ "--accent": workout.color }}
              onClick={() => setSelectedWorkout(key)}
            >
              <div className="workout-icon">{workout.icon}</div>
              <div className="workout-title">{workout.title}</div>
            </div>
          ))}
        </div>
      )}

      {selectedWorkout && (
  <div>
    <button
      className="back-button"
      onClick={() => setSelectedWorkout(null)}
    >
      ← Back
    </button>

    <WorkoutPage workout={workouts[selectedWorkout]} />

  </div>
)}

    </div>
  );
}
