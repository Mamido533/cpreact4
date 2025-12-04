import React from "react";

function Profile({ name, age, img }) {
  return (
    <div>
      <img src={img} alt={name} />
      <h2>{name}</h2>
      <p>Age: {age}</p>
    </div>
  );
}

export default Profile;
