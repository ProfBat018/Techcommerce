import React from "react";
import NavBar from "@/components/NavBar/NavBar";
import ProductList from "@/components/ProductList/ProductList";
import Footer from "@/components/Footer/Footer";
import SideBar from "@/components/SideBar/SideBar";
import CarouselNavbar from "@/components/CarouselNavBar/CarouselNavBar";
import RightSideBar from "@/components/RightSideBar/RightSideBar";
import styles from "/src/styles/Home.module.css"
import ItemsCarousel from "@/components/ItemsCarousel/ItemsCarousel";
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

import { GetStaticProps } from "next";

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
  },
});


const Home: React.FC = () => {

  return (
    <div >
      <NavBar />
      <CarouselNavbar/>
      
      <div className={styles.mainLayout}>
  <aside className={styles.sidebar}>
    <SideBar />
  </aside>

  <main className={styles.carouselWrapper}>
    <ItemsCarousel />
  </main>

  <aside className={styles.rightSideBar}>
    <RightSideBar />
  </aside>
</div>

      <div className={styles.productList}>
        <ProductList />
      </div> 
      <div className={styles.footer} >
        <Footer />
      </div>
      
    </div>
  );
};

export default Home;
