import { useState, useEffect } from "react";
import { getActivities } from "../api/activities";
import { useAuth } from "../auth/AuthContext";
import ActivityList from "./ActivityList";
import ActivityForm from "./ActivityForm";

export default function ActivitiesPage() {
  const [activities, setActivities] = useState([]);
  const { token } = useAuth();

  const syncActivities = async () => {
    const data = await getActivities();
    setActivities(data);
  };

  useEffect(() => {
    syncActivities();
  }, []);

  function handleDelete(activityId) {
    setActivities(activities.filter((activity) => activity.id !== activityId));
  }

  return (
    <>
      <h1>Activities</h1>
      <ActivityList
        activities={activities}
        token={token}
        onDelete={handleDelete}
      />
      <ActivityForm syncActivities={syncActivities} />
    </>
  );
}
