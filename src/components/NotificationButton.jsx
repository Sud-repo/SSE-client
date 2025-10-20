import React from "react";

function SendNotificationButton() {
  const handleClick = async () => {
    try {
      const response = await fetch("http://localhost:8080/notifications/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify("Hello from Network!"),
      });

      if (response.ok) {
        console.log("Notification sent successfully!");
      } else {
        console.error("Failed to send notification:", response.status);
      }
    } catch (error) {
      console.error("Error sending notification:", error);
    }
  };

  return (
    <button onClick={handleClick}>
      Send Notification
    </button>
  );
}

export default SendNotificationButton;
