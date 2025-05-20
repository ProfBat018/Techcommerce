import React from "react";
import NavBar from "@/components/NavBar/NavBar";
import Orders from "@/components/Orders/Orders";
import AccountLayout from "@/Layout/AccountLayout/AccountLayout";

const orders: React.FC = () => {

  return (
    <div>
      <NavBar/>
      <AccountLayout>
        <Orders/>
      </AccountLayout>
    </div>
  );
};

export default orders;
