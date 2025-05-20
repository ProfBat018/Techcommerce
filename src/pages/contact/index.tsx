import React from "react";
import NavBar from "@/components/NavBar/NavBar";
import AccountLayout from "@/Layout/AccountLayout/AccountLayout";
import Contact from "@/components/Contact/Contact";

const logout: React.FC = () => {
  return (
    <div>
      <NavBar/>
        <Contact/>
    </div>
  );
};

export default logout;
