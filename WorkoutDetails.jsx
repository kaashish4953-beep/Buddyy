import { useContext } from "react";
import { WorkoutContext } from "../context/WorkoutContext";

const WorkoutDetails = ({ workout }) => {
  const { dispatch } = useContext(WorkoutContext);

  const handleDelete = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/workouts/${workout._id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (response.ok) {
        dispatch({
          type: "DELETE_WORKOUT",
          payload: data,
        });
      } else {
        alert(data.error || "Could not delete workout");
      }
    } catch (error) {
      alert("Could not connect to server");
    }
  };

  const date = new Date(workout.createdAt);
  const time = date.toLocaleString();

  return (
    <div className="workout-card">
      <button
        className="delete-button"
        onClick={handleDelete}
        aria-label="Delete workout"
      >
        🗑️
      </button>

      <h3>{workout.title}</h3>

      <p>
        <strong>Load (in Kgs):</strong> {workout.load}
      </p>

      <p>
        <strong>Reps:</strong> {workout.reps}
      </p>

      <p className="created-time">
        Created: {time}
      </p>
    </div>
  );
};

export default WorkoutDetails;