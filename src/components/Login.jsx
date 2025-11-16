import React, { useContext, useState } from "react";
import UserContext from "../context/UserContext";
const Login = () => {
  const [ name, setName ] = useState("");
  const [ password, setPassword ] = useState("");
  const { setUser } = useContext(UserContext);
  const handleSubmit = (e) => {
    e.preventDefault();
    setUser({ name, password });
  };
  return (
    <div>
      <h2>Login Page</h2>
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleSubmit}>Login</button>
    </div>
  );
};

export default Login;
