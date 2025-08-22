import React from "react";
import WelcomePage from "./components/WelcomePage/WelcomePage";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CreateAccount from "./components/CreateAccount/CreateAccount";
import Account from "./components/Account/Account";
import SignInPage from "./components/SignInPage/SignInPage";
const App = () => {
  return (
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/create-account" element={<CreateAccount />} />
          <Route path="/account" element={<Account />} />
          <Route path="/sign-in" element={<SignInPage/>} />
        </Routes>
    </BrowserRouter>
  );
};

export default App;
