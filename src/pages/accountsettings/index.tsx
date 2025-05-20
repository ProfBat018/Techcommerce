import React from "react";
import NavBar from "@/components/NavBar/NavBar";
import AccountSettings from "@/components/AccountSettings/AccountSettings";
import AccountLayout from "@/Layout/AccountLayout/AccountLayout";

const accountSettings: React.FC = () => {
  return (

    <div>
        <NavBar/>
        <AccountLayout>
          <AccountSettings/>
        </AccountLayout>     
      </div>
  );
};

export default accountSettings;
