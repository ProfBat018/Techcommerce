import React from "react";
import SignIn from "@/components/SignIn/SignIn";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

import { GetStaticProps } from "next";

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
  },
});

const SignInPage: React.FC = () => {
  return (
    <div>
      <SignIn/>
    </div>
  );
};

export default SignInPage;
