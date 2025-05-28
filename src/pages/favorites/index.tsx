import React from "react";
import Favorites from "@/components/Favorites/Favorites";
import NavBar from "@/components/NavBar/NavBar";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { GetStaticProps } from "next";

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
  },
});

const FavoritePage: React.FC = () => {
  return (
    <div>
      <NavBar/>
      <Favorites/>
    </div>
  );
};

export default FavoritePage;
