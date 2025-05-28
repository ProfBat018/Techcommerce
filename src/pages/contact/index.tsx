import React from "react";
import NavBar from "@/components/NavBar/NavBar";
import Contact from "@/components/Contact/Contact";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { GetStaticProps } from "next";

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
  },
});

const ContactPage: React.FC = () => {
  return (
    <div>
      <NavBar />
      <Contact />
    </div>
  );
};

export default ContactPage;
