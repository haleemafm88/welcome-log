import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      user_name: name,
      email: email,
      password: password
    };

    try{
      const response = await fetch(
        "https://worksheet-auth.mashupstack.com/register",
        {
          method:"POST",
          headers:{
            "Content-Type":"application/json"
          },
          body: JSON.stringify(data)
        }
      );

      const result = await response.json();
      console.log(result);   

      if(response.ok){
        alert("Registration Successful");
        navigate("/login");
      }else{
        setError(result.message);
      }

    }catch(err){
      setError("Something went wrong");
    }
  };

  return (
    <div>
      <h2>Register</h2>

      {error && <p style={{color:"red"}}>{error}</p>}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />
        <br/><br/>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />
        <br/><br/>

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />
        <br/><br/>

        <button type="submit">Register</button>

      </form>
    </div>
  );
}

export default Register;