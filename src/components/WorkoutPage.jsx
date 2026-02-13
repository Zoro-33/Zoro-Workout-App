import { useState, useEffect } from "react";
import ExerciseList from "./ExerciseList.jsx";

export default function WorkoutPage({ workout }) {
  const [tab, setTab] = useState("warmup");
  const [link, setLink] = useState("");

  const storageKey = `link_${workout.title}`;

  // Load saved link
  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) setLink(saved);
  }, [storageKey]);

  // Save link
  useEffect(() => {
    localStorage.setItem(storageKey, link);
  }, [link, storageKey]);

  return (
    <div>
      <h2 style={{ marginBottom: 18 }}>{workout.title}</h2>

      {/* -------- TABS -------- */}

      <div className="tabs">
        <button
          className={tab === "warmup" ? "tab active" : "tab"}
          onClick={() => setTab("warmup")}
        >
          Warm-Up
        </button>

        <button
          className={tab === "workout" ? "tab active" : "tab"}
          onClick={() => setTab("workout")}
        >
          Workout
        </button>
      </div>

      {/* -------- CONTENT -------- */}

      {tab === "warmup" && (
        <ExerciseList
          title="Warmup"
          exercises={workout.warmup}
          interactive={false}
        />
      )}

      {tab === "workout" && (
        <>
          <ExerciseList
            title="Workout"
            exercises={workout.workout}
            interactive={true}
          />

          {/* Reference Link Section */}

          <div className="exercise-section">
            <h3 className="exercise-section-title">
              Reference Link
            </h3>

            <input
              type="text"
              placeholder="Paste reel / video link..."
              value={link}
              onChange={(e) => setLink(e.target.value)}
              className="link-input"
            />

            {link && (
              <button
                className="open-link-btn"
                onClick={() => window.open(link, "_blank")}
              >
                Open Link
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
