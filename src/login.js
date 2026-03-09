import React, { useState } from "react";

function Login() {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      email: email,
      password: password
    };

    try{
      const response = await fetch(
        "https://worksheet-auth.mashupstack.com/login",
        {
          method:"POST",
          headers:{
            "Content-Type":"application/json"
          },
          body: JSON.stringify(data)
        }
      );

      const result = await response.json();

      if(response.ok){
        console.log("Token:", result.token);
        alert("Successfully Logged In");
      }else{
        setError(result.message);
      }

    }catch(err){
      setError("Login failed");
    }
  };

  return (
    <div>
      <h2>Login</h2>

      {error && <p style={{color:"red"}}>{error}</p>}

      <form onSubmit={handleSubmit}>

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

        <button type="submit">Login</button>

      </form>
    </div>
  );
}

export default Login;