import React from "react";
import NavBar from "@/components/NavBar/NavBar";
import Cart from "@/components/Cart/Cart";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { GetStaticProps } from "next";

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
  },
});

const CartPage: React.FC = () => {
  return (
    <div>
      <NavBar />
      <Cart />
    </div>
  );
};

export default CartPage;
