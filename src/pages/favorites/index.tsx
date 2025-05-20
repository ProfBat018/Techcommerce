import React from "react";
import Favorites from "@/components/Favorites/Favorites";
import NavBar from "@/components/NavBar/NavBar";

const Favorite: React.FC = () => {
  return (
    <div>
      <NavBar/>
      <Favorites/>
    </div>
  );
};

export default Favorite;
