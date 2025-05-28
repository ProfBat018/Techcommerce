import React from "react";
import NavBar from "@/components/NavBar/NavBar";
import Notifications from "@/components/Notifications/Notifications";
import AccountLayout from "@/Layout/AccountLayout/AccountLayout";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { GetStaticProps } from "next";

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
  },
});

const NotificationsPage: React.FC = () => {

  return (
    <div>
      <NavBar/>
      <AccountLayout>
        <Notifications/>
      </AccountLayout>
    </div>
  );
};

export default NotificationsPage;
