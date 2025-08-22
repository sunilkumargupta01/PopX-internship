import React from "react";
import "./CreateAccount.css";
import { Link } from "react-router-dom";

const CreateAccount = () => {
  return (
    <div>
      <div className="create-account">
        <h1>Create your PopX account</h1>
        <form className="form">
          <label>
            Full Name<span>*</span>
          </label>
          <input type="text" placeholder="Marry Doe" />
          <label>
            Phone number<span>*</span>
          </label>
          <input type="text" placeholder="Marry Doe" />
          <label>
            Email address<span>*</span>
          </label>
          <input type="email" placeholder="Marry Doe" />
          <label>
            Password<span>*</span>
          </label>
          <input type="text" placeholder="Marry Doe" />
          <label>
            Company name<span>*</span>
          </label>
          <input type="text" placeholder="Marry Doe" />
        </form>
        <p>
          Are you an Agency?<span>*</span>
        </p>
        <div className="check-box">
          <div className="check">
            <span>Yes</span>
          </div>
          <div className="check none">
            <span>No</span>
          </div>
        </div>
        <Link to="/account" className="create"><button>Create Account</button></Link>
      </div>
    </div>
  );
};

export default CreateAccount;
