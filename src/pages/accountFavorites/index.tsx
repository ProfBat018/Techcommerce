import React from "react";
import Favorites from "@/components/Favorites/Favorites";
import NavBar from "@/components/NavBar/NavBar";
import AccountSideBar from "@/components/AccountSideBar/AccountSideBar";

const accountFavorite: React.FC = () => {

  return (
    <div>
      <NavBar/>
      <AccountSideBar/>
      <Favorites/>   
    </div>
  );
};

export default accountFavorite;
