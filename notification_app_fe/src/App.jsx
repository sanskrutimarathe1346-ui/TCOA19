import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";

import Log from "./middleware/logger";

import "./styles/app.css";

function App() {

  const [notifications, setNotifications] =
    useState([]);

  const [message, setMessage] =
    useState("");

  const [filter, setFilter] =
    useState("");
  const [readNotifications, setReadNotifications] =
  useState([]);

  const [page, setPage] = useState(1);

  useEffect(() => {

    loadNotifications();

  }, []);

  async function loadNotifications() {

    try {

      const token =
        localStorage.getItem("token");

      const response = await fetch(
        "https://20.244.56.144/evaluation-service/notifications",
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      );

      console.log(response);

      const data =
        await response.json();

      console.log(data);

      if (!data.notifications) {

        console.log(
          "Notifications not found"
        );

        return;
      }

      const sortedNotifications =
        data.notifications.sort(
          (a, b) => {

            const priority = {

              Placement: 1,
              Result: 2,
              Event: 3
            };

            return (
              priority[a.Type] -
              priority[b.Type]
            );
          }
        );

      setNotifications(
        sortedNotifications
      );

      Log(
        "frontend",
        "info",
        "api",
        "Notifications fetched successfully"
      );

    } catch (error) {

      console.log(error);

      const demoData = [

        {
          ID: "1",
          Type: "Placement",
          Message:
            "Microsoft hiring drive",
          Timestamp:
            "2026-04-22 10:30:00"
        },

        {
          ID: "2",
          Type: "Result",
          Message:
            "Mid sem results declared",
          Timestamp:
            "2026-04-22 09:00:00"
        },

        {
          ID: "3",
          Type: "Event",
          Message:
            "Hackathon tomorrow",
          Timestamp:
            "2026-04-21 06:00:00"
        }
      ];

      setNotifications(demoData);

      alert(
        "API failed, showing demo data"
      );
    }
  }

  function addNotification() {

    if (message === "") return;

    const newNotification = {

      ID: Date.now(),

      Type: "Event",

      Message: message,

      Timestamp:
        new Date().toLocaleString()
    };

    setNotifications([
      newNotification,
      ...notifications
    ]);

    setMessage("");

    Log(
      "frontend",
      "info",
      "component",
      "Notification added"
    );
  }

  function deleteNotification(id) {

    const updatedNotifications =
      notifications.filter(
        (item) => item.ID !== id
      );

    setNotifications(
      updatedNotifications
    );

    Log(
      "frontend",
      "warn",
      "component",
      "Notification deleted"
    );
  }

  const filteredNotifications =
    filter === ""
      ? notifications
      : notifications.filter(
          (item) =>
            item.Type === filter
        );

        function markAsRead(id) {

  setReadNotifications([
    ...readNotifications,
    id
  ]);

  Log(
    "frontend",
    "info",
    "component",
    "Notification marked as read"
  );
}
const itemsPerPage = 3;

const startIndex =
  (page - 1) * itemsPerPage;

const paginatedNotifications =
  filteredNotifications.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (

    <div className="container">

      <Navbar />

      <h1>Campus Notifications</h1>

      <div className="input-section">

        <input
          type="text"
          placeholder="Add notification"
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
        />

        <button
          onClick={addNotification}
        >
          Add
        </button>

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
            setFilter("Result")
          }
        >
          Result
        </button>

        <button
          onClick={() =>
            setFilter("Event")
          }
        >
          Event
        </button>

      </div>

      {paginatedNotifications.map(
        (item) => (

        <div
  className={`notification-card ${
    readNotifications.includes(item.ID)
      ? "read"
      : ""
  }`}
  key={item.ID}
>

  <div>

    <h3>{item.Type}</h3>

    <p>{item.Message}</p>

    <small>
      {item.Timestamp}
    </small>

  </div>

  <div className="button-group">

    <button
      onClick={() =>
        markAsRead(item.ID)
      }
    >
      Read
    </button>

    <button
      onClick={() =>
        deleteNotification(item.ID)
      }
    >
      Delete
    </button>

  </div>

 </div>
      ))}
      <div className="pagination">

  <button
    onClick={() =>
      setPage(page - 1)
    }
    disabled={page === 1}
  >
    Prev
  </button>

  <button
    onClick={() =>
      setPage(page + 1)
    }
  >
    Next
  </button>

</div>

    </div>
  );
}

export default App;