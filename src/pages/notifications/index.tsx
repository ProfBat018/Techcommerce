import React from "react";
import NavBar from "@/components/NavBar/NavBar";
import Notifications from "@/components/Notifications/Notifications";
import AccountLayout from "@/Layout/AccountLayout/AccountLayout";

const notifications: React.FC = () => {

  return (
    <div>
      <NavBar/>
      <AccountLayout>
        <Notifications/>
      </AccountLayout>
    </div>
  );
};

export default notifications;
