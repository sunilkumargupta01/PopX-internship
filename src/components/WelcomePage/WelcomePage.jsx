import React from "react";
import "./WelcomePage.css";
import { Link } from "react-router-dom";

const WelcomePage = () => {
  return (
    <div>
      <div className="welcome">
        <h1 className="heading">Welcome to PopX</h1>
        <p className="paragraph">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
        <Link to="/create-account" className="link">
          <button>Create Account</button>
        </Link>
        <Link to="/sign-in" className="link register">
          <button>Already Registered? Login</button>
        </Link>
      </div>
    </div>
  );
};

export default WelcomePage;
