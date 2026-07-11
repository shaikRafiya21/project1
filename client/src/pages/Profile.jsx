import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const [editing, setEditing] = useState(false);

  const [name, setName] = useState(
    localStorage.getItem("name") || "Not Set"
  );

  const [email, setEmail] = useState(
    localStorage.getItem("email") || "Not Set"
  );

  const [phone, setPhone] = useState(
    localStorage.getItem("phone") || "Not Set"
  );

  const [income, setIncome] = useState(
    localStorage.getItem("income") || "0"
  );

  const saveProfile = () => {
    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("phone", phone);
    localStorage.setItem("income", income);

    alert("Profile Updated Successfully!");

    setEditing(false);
  };

  return (
    <div className="container">

      <button onClick={() => navigate(-1)}>
        ⬅ Back
      </button>

      <h2>My Profile</h2>

      {!editing ? (
        <>
          <div className="card">
            <h3>Personal Details</h3>

            <p>
              <strong>Name:</strong> {name}
            </p>

            <p>
              <strong>Email:</strong> {email}
            </p>

            <p>
              <strong>Phone:</strong> {phone}
            </p>

            <p>
              <strong>Monthly Income:</strong> ₹{income}
            </p>
          </div>

          <button onClick={() => setEditing(true)}>
            Edit Profile
          </button>
        </>
      ) : (
        <>
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <br /><br />

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <br /><br />

          <input
            type="text"
            placeholder="Enter Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <br /><br />

          <input
            type="number"
            placeholder="Monthly Income"
            value={income}
            onChange={(e) => setIncome(e.target.value)}
          />

          <br /><br />

          <button onClick={saveProfile}>
            Save Profile
          </button>

          <button
            style={{ marginLeft: "10px" }}
            onClick={() => setEditing(false)}
          >
            Cancel
          </button>
        </>
      )}
    </div>
  );
}

export default Profile;