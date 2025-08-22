import React from "react";
import "./SignInPage.css";
import { Link } from "react-router-dom";

const SignInPage = () => {
  return (
    <div>
      <div className="sign-in">
        <h2>Signin to your PopX account</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
        <form className="form">
          <label>Email Address</label>
          <input type="text" placeholder="Enter email address" />
          <label>Password</label>
          <input type="text" placeholder="Enter password" />
        </form>
        <Link to="/account" className="link login"><button>Login</button></Link>
      </div>
    </div>
  );
};

export default SignInPage;
