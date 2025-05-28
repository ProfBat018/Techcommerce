import React from "react";
import NavBar from "@/components/NavBar/NavBar";
import AccountSettings from "@/components/AccountSettings/AccountSettings";
import AccountLayout from "@/Layout/AccountLayout/AccountLayout";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { GetStaticProps } from "next";

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
  },
});

const AccountSettingsPage: React.FC = () => {
  return (

    <div>
        <NavBar/>
        <AccountLayout>
          <AccountSettings/>
        </AccountLayout>     
      </div>
  );
};

export default AccountSettingsPage;
