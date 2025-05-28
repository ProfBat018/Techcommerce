import React from "react";
import NavBar from "@/components/NavBar/NavBar";
import Billing from "@/components/Billing/Billing";
import AccountLayout from "@/Layout/AccountLayout/AccountLayout";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { GetStaticProps } from "next";

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
  },
});

const BillingPage: React.FC = () => {
  return (
    <div>
      <NavBar/>
      <AccountLayout>
        <Billing/>
      </AccountLayout>
    </div>
  );
};

export default BillingPage;
