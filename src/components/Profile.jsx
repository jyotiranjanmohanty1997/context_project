import React, { useContext } from "react";
import UserContext from "../context/UserContext";

const Profile = () => {
  const { user } = useContext(UserContext);
  if (!user) return <h2>Please Login...</h2>;
  return (
    <div>
      <h2>Name:-{user.name}</h2>
    </div>
  );
};

export default Profile;
