import WorkoutSection from "./WorkoutSection.jsx";

export default function MultiSectionWorkout({ workout, workoutKey }) {
  return (
    <div>
      <h2>{workout.title}</h2>

      {Object.entries(workout.sections).map(([sectionName, exercises]) => (
        <WorkoutSection
          key={sectionName}
          title={sectionName}
          exercises={exercises}
          storageKey={`${workoutKey}_${sectionName}`}
        />
      ))}
    </div>
  );
}
