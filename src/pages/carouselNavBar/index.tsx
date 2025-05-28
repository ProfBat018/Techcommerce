import React from "react";
import CarouselNavbar from "@/components/CarouselNavBar//CarouselNavBar";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { GetStaticProps } from "next";

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
  },
});

const CarouselNavbarPage: React.FC = () => {
  return (
    <div>
      <CarouselNavbar />
    </div>
  );
};

export default CarouselNavbarPage;
