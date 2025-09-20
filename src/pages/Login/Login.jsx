import "./Login.css";
import assets from "../../assets/assets";
import { useState } from "react";

const Login = () => {
  const [currState, setCurrState] = useState("Sign up");

  return (
    <div className="login">
      <img src={assets.logo_big} alt="" className="logo" />
      <form className="login-form">
        <h2>{currState} </h2>
        {currState === "Sign up" ? (
          <input
            type="text"
            className="form-input"
            required
            placeholder="Username"
          />
        ) : null}
        <input
          type="email"
          className="form-input"
          placeholder="Email Address"
          required
        />
        <input
          type="password"
          className="form-input"
          required
          placeholder="password"
        />
        <button type="submit">
          {currState === "Sign up" ? "Create account" : "Login Now"}
        </button>
        <div className="login-term">
          <input type="checkbox" />
          <p>Agree to the terms of use & privacy policy</p>
        </div>
        <div className="login-forgot">
          {currState === "Sign up" ? (
            <p className="login-toggle">
              Already have an account{" "}
              <span onClick={() => setCurrState("Login")}> click here</span>
            </p>
          ) : (
            <p className="login-toggle">
              Create an account
              <span onClick={() => setCurrState("Sign up")}> click here</span>
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default Login;
