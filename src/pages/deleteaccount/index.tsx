import React from "react";
import NavBar from "@/components/NavBar/NavBar";
import AccountLayout from "@/Layout/AccountLayout/AccountLayout";
import DeleteAccount from "@/components/DeleteAccount/DeleteAccount";

const deleteaccount: React.FC = () => {
  return (
    <div>
      <NavBar/>
      <AccountLayout>
        <DeleteAccount/>
      </AccountLayout>
    </div>
  );
};

export default deleteaccount;
