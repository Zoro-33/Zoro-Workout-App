import { useState, useEffect, useRef } from "react";

export default function WorkoutSection({ title, exercises, storageKey }) {
  const [completed, setCompleted] = useState({});
  const isFirstLoad = useRef(true);

  // Load saved data when storageKey changes
  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    setCompleted(saved ? JSON.parse(saved) : {});
    isFirstLoad.current = true;
  }, [storageKey]);

  // Save data (skip first load to prevent overwrite)
  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }

    localStorage.setItem(storageKey, JSON.stringify(completed));
  }, [completed, storageKey]);

  const toggle = (exercise) => {
    setCompleted((prev) => ({
      ...prev,
      [exercise]: !prev[exercise],
    }));
  };

  return (
    <div style={{ marginTop: 20 }}>
      <h3>{title}</h3>

      {exercises.map((exercise, index) => (
        <label key={index} style={{ display: "block" }}>
          <input
            type="checkbox"
            checked={!!completed[exercise]}
            onChange={() => toggle(exercise)}
          />
          {" "}
          {exercise}
        </label>
      ))}
    </div>
  );
}
