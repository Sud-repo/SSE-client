import  React, { useEffect, useState } from 'react'
import SendNotificationButton from './components/NotificationButton'
import Chat from './components/Chat'
import './App.css'

function App() {
//   useEffect(() => {
//       const eventSource = new EventSource("http://localhost:8080/notifications/subscribe");

//       eventSource.onopen = () => {
//         console.log("✅ Connected to server... " );
//       };

//       eventSource.addEventListener("notification", (event) => {
//         console.log("📩 Notification event:", event.data);
//         alert("Notification: " + event.data);
//       });

//       eventSource.onerror = (err) => {
//         console.error("❌ SSE connection error:", err);
//         eventSource.close();
//         console.log("Connection closed due to error!");
//       };

//       // Optional: handle default unnamed messages (if you ever send any)
//       eventSource.onmessage = (event) => {
//         console.log("Unnamed event received:", event.data);
//       };

//       return () => {
//         console.log("Cleaning up SSE connection...");
//         eventSource.close();
//       };
//     }, []); // Empty dependency array to run only once on mount

//   return (
//     <div className="App">
//       <h1>Server-Sent Events (SSE) in React</h1>
//       <p>Check your browser console to see server messages!</p>
//       <SendNotificationButton />
//     </div>
//   );
// }

  const [username, setUsername] = useState("");
  const [isJoined, setIsJoined] = useState(false);

  const handleJoin = () => {
    if (username.trim()) {
      setIsJoined(true);
    } else {
      alert("Please enter a username");
    }
  };

  return (
    <div className="App">
      {!isJoined ? (
        <div className="join-container">
          <h2>💬 Join the Chat</h2>
          <input
            type="text"
            placeholder="Enter your name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button onClick={handleJoin}>Join Chat</button>
        </div>
      ) : (
        <Chat username={username} />
      )}
    </div>
  );
}

export default App;
