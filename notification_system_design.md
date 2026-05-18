# Notification System Design

## Stage 1

### Objective

The objective of Stage 1 was to develop a notification management system capable of displaying the highest priority unread notifications for campus students.

The system prioritizes notifications based on notification type and recency.

Priority Order:

1. Placement
2. Result
3. Event

---

## Notification Fetching

Notifications are fetched from the provided API endpoint:

```txt
https://20.244.56.144/evaluation-service/notifications

The API is protected and requires Bearer Token authentication.

Sorting Logic

Notifications are sorted using priority mapping.

const priority = {

  Placement: 1,
  Result: 2,
  Event: 3
};

The notifications are sorted in ascending order of priority.

notifications.sort(
  (a, b) =>
    priority[a.Type] -
    priority[b.Type]
);

This ensures that Placement notifications always appear first followed by Result and Event notifications.

Logging Middleware

A reusable logging middleware was implemented for tracking frontend activities and API events.

Log Structure
Log(
  stack,
  level,
  package,
  message
);
Example
Log(
  "frontend",
  "info",
  "component",
  "Notification added"
);
Logging Features
API success logs
API failure logs
Component interaction logs
Notification add/delete logs
Read status logs
Stage 2
Objective

The objective of Stage 2 was to build a responsive frontend application for displaying and managing campus notifications.

The frontend was implemented using ReactJS and Vite.

Features Implemented
1. Responsive UI

The application supports:

Desktop View
Mobile View

Responsive CSS styling was implemented using Flexbox and media-friendly layouts.

2. Notification Display

Notifications are displayed as cards containing:

Notification Type
Message
Timestamp
3. Filter Functionality

Users can filter notifications by:

All
Placement
Result
Event

Filtering is implemented using React state management.

4. Add Notification

Users can add custom notifications dynamically.

New notifications are inserted at the top of the list.

5. Delete Notification

Users can delete notifications using the Delete button.

The notification list updates dynamically without page reload.

6. Mark as Read

Notifications can be marked as read.

Read notifications are visually differentiated using reduced opacity and background styling.

7. Pagination

Pagination functionality was implemented using page state and array slicing.

Features:

Previous Page
Next Page
Limited notifications per page
8. API Error Handling

If the external API fails or times out, fallback demo notifications are displayed.

This ensures uninterrupted frontend functionality.

Technologies Used
ReactJS
Vite
JavaScript
CSS3
Folder Structure
notification_app_fe/
│
├── src/
│   ├── api/
│   ├── components/
│   ├── middleware/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
│
├── public/
├── package.json
└── vite.config.js
Conclusion

The Campus Notification System successfully implements:

Priority-based notification management
Responsive frontend design
Notification filtering
Read/unread management
Pagination
Logging middleware
API integration and fallback handling

The solution follows modular frontend architecture and reusable component design principles.