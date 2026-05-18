import { useEffect, useState } from "react";

import Log from "../middleware/logger";

function NotificationPage() {

  const [notifications, setNotifications] =
    useState([]);

  const [filter, setFilter] =
    useState("");

  async function fetchNotifications() {

    try {

      const response = await fetch(
        "http://20.244.56.144/evaluation-service/notifications"
      );

      const data = await response.json();

      console.log(data);

      setNotifications(data.notifications);

      Log(
        "frontend",
        "info",
        "api",
        "Notifications fetched"
      );

    } catch (error) {

      console.log(error);
    }
  }

  useEffect(() => {

    fetchNotifications();

  }, []);

  const filteredNotifications =
    filter === ""
      ? notifications
      : notifications.filter(
          (item) => item.Type === filter
        );
        const priorityOrder = {

  Placement: 1,

  Result: 2,

  Event: 3
};

filteredNotifications.sort(
  (a, b) =>
    priorityOrder[a.Type] -
    priorityOrder[b.Type]
);

  return (

    <div className="container">

      <h1>Campus Notifications</h1>

      <div className="input-section">

        <button
          onClick={() => setFilter("")}
        >
          All
        </button>

        <button
          onClick={() =>
            setFilter("Placement")
          }
        >
          Placement
        </button>

        <button
          onClick={() =>
            setFilter("Event")
          }
        >
          Event
        </button>

        <button
          onClick={() =>
            setFilter("Result")
          }
        >
          Result
        </button>

      </div>

      {filteredNotifications.map(
        (item) => (

        <div
          className="notification-card"
          key={item.ID}
        >

          <div>

            <h3>{item.Type}</h3>

            <p>{item.Message}</p>

            <small>
              {item.Timestamp}
            </small>

          </div>

        </div>
      ))}

    </div>
  );
}

export default NotificationPage;