import React from "react";
import NavBar from "@/components/NavBar/NavBar";
import Orders from "@/components/Orders/Orders";
import AccountLayout from "@/Layout/AccountLayout/AccountLayout";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { GetStaticProps } from "next";

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
  },
});

const OrdersPage: React.FC = () => {

  return (
    <div>
      <NavBar/>
      <AccountLayout>
        <Orders/>
      </AccountLayout>
    </div>
  );
};

export default OrdersPage;
