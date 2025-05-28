import React from "react";
import SignUp from "@/components/SignUp/SignUp";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

import { GetStaticProps } from "next";

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
  },
});

const SignUpPage: React.FC = () => {
  return (
    <div>
      <SignUp/>
    </div>
  );
};

export default SignUpPage;
