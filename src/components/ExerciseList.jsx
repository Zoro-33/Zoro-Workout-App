import { useState, useEffect, useRef } from "react";

export default function ExerciseList({
  title,
  exercises,
  interactive = false,
}) {
  if (!exercises || exercises.length === 0) return null;

  const storageKey = `progress_${title}`;
  const [states, setStates] = useState({});
  const isFirstLoad = useRef(true);

  // Load saved progress
  useEffect(() => {
    if (!interactive) return;

    const saved = localStorage.getItem(storageKey);
    setStates(saved ? JSON.parse(saved) : {});
    isFirstLoad.current = true;
  }, [storageKey, interactive]);

  // Save progress
  useEffect(() => {
    if (!interactive) return;

    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }

    localStorage.setItem(storageKey, JSON.stringify(states));
  }, [states, storageKey, interactive]);

  // Cycle state: 0 → 1 → 2 → 0
  const toggleExercise = (exercise) => {
    if (!interactive) return;

    setStates((prev) => {
      const current = prev[exercise] || 0;
      const next = (current + 1) % 3;

      return {
        ...prev,
        [exercise]: next,
      };
    });
  };

  const getClass = (exercise) => {
    if (!interactive) return "exercise-item";

    const state = states[exercise] || 0;

    if (state === 1) return "exercise-item completed";
    if (state === 2) return "exercise-item skipped";

    return "exercise-item";
  };

  return (
    <div className="exercise-section">
      <h3 className="exercise-section-title">{title}</h3>

      <div className="exercise-list">
        {exercises.map((exercise, index) => (
          <div
            key={index}
            className={getClass(exercise)}
            onClick={() => toggleExercise(exercise)}
          >
            {exercise}
          </div>
        ))}
      </div>
    </div>
  );
}
