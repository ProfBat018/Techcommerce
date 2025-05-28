import React from "react";
import Favorites from "@/components/Favorites/Favorites";
import NavBar from "@/components/NavBar/NavBar";
import AccountSideBar from "@/components/AccountSideBar/AccountSideBar";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { GetStaticProps } from "next";

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
  },
});


const AccountFavorite: React.FC = () => {

  return (
    <div>
      <NavBar/>
      <AccountSideBar/>
      <Favorites/>   
    </div>
  );
};

export default AccountFavorite;
