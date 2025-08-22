import React from "react";
import "./Account.css";

const Account = () => {
  return (
    <div className="account">
      <h3>Account Settings</h3>
      <div className="account-box">
        <div className="profile">
          <img src="../src/assets/marryDoe.jpeg" alt="" />
          <div className="data">
            <h4>Marry Doe</h4>
            <p>Marry@Gmail.com</p>
          </div>
        </div>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cupiditate
          quis fuga maxime quidem vitae, consequatur atque veniam! Quam beatae
          ducimus iusto repellat dolores!
        </p>
        <hr />
      </div>
    </div>
  );
};

export default Account;
