import { useState } from "react";
import { deleteActivity } from "../api/activities";

export default function ActivityList({ activities, token, onDelete }) {
  const [error, setError] = useState("");
  const [errorActivityId, setErrorActivityId] = useState(null);

  async function handleDelete(activityId) {
    try {
      setError("");
      setErrorActivityId(null);

      await deleteActivity(token, activityId);
      onDelete(activityId);
    } catch (e) {
      setError(e.message);
      setErrorActivityId(activityId);
    }
  }

  return (
    <>
      <ul>
        {activities.map((activity) => (
          <li key={activity.id}>
            {activity.name}
            <br></br>
            <button onClick={() => handleDelete(activity.id)}>Delete</button>

            {errorActivityId === activity.id && <p>{error}</p>}
          </li>
        ))}
      </ul>
    </>
  );
}
