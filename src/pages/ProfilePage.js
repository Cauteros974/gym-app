import React, { useState } from "react";
import "./Pages.css";
function ProfilePage() {
  const [user, setUser] = useState({
    name: "Bohdan Vyhovskyi",
    email: "example@gmail.com",
    memebership: "Premium",
    lastVisit: "2025-07-30",
  });

  return (
    <div className="page-container">
      <h2>Personal Account</h2>
      <div className="profile-info">
        <p>
          <strong>Name:</strong>
          {user.name}
        </p>
        <p>
          <strong>Email:</strong>
          {user.email}
        </p>
        <p>
          <strong>Membership:</strong>
          {user.membership}
        </p>
        <p>
          <strong>lastVisit:</strong>
          {user.lastVisit}
        </p>
      </div>
      <h3>Your latest achievements</h3>
      <ul>
        <li>Bench Press: 80 kg (5x5)</li>
        <li>Squats: 100 kg (3x8)</li>
        <li>Run: 5 km in 25 minutes</li>
      </ul>
      <p>
        Here you can manage your data, view your progress and browsing history
      </p>
    </div>
  );
}

export default ProfilePage;
