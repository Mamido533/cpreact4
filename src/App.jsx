import React from "react";
import "./app.css";
import Profile from "./components/Profile";
import Counter from "./components/Counter";

function App() {
  return (
    <div>
      <h1>React Debugging Checkpoint</h1>

      {/* Profile Component */}
      <div className="profile-container">
        <Profile 
          name="Lionel Messi" 
          age={37} 
          img="https://i.imgur.com/5M0Y1.jpg"  // you can replace the URL later
        />
      </div>

      {/* Counter Component */}
      <div className="counter-box">
        <Counter />
      </div>
    </div>
  );
}

export default App;
