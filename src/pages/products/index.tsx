import React from "react";
import Products from "@/components/Products/Products";
import NavBar from "@/components/NavBar/NavBar";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { GetStaticProps } from "next";

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
  },
});

const ProductsPage: React.FC = () => {
  return (
    <div>
      <NavBar/>
      <Products />
    </div>
  );
};

export default ProductsPage;
