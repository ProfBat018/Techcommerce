import React from "react";
import NavBar from "@/components/NavBar/NavBar";
import AccountLayout from "@/Layout/AccountLayout/AccountLayout";
import DeleteAccount from "@/components/DeleteAccount/DeleteAccount";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { GetStaticProps } from "next";

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
  },
});

const DeleteAccountPage: React.FC = () => {
  return (
    <div>
      <NavBar/>
      <AccountLayout>
        <DeleteAccount/>
      </AccountLayout>
    </div>
  );
};

export default DeleteAccountPage;
