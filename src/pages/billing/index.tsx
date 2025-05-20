import React from "react";
import NavBar from "@/components/NavBar/NavBar";
import Billing from "@/components/Billing/Billing";
import AccountLayout from "@/Layout/AccountLayout/AccountLayout";

const billing: React.FC = () => {
  return (
    <div>
      <NavBar/>
      <AccountLayout>
        <Billing/>
      </AccountLayout>
    </div>
  );
};

export default billing;
