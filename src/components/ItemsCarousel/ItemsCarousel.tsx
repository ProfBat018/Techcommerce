import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css"; 
import Image from "next/image";
import styles from "./ItemsCarousel.module.css";

const ItemsCarousel = () => {
  return (
    <div className={styles.carouselcontainer}>
      <Carousel 
        showThumbs={false} 
        showStatus={false} 
        autoPlay 
        infiniteLoop 
        interval={4000} 
        transitionTime={700}
      >
        <div className={styles.imageWrapper}>
          <Image 
            src="/images/iphone-16-pro-6.jpg" 
            alt="Item 1"
            layout="responsive"
            width={500}
            height={350}
            className={styles.image}
            quality={100}
            priority
          />
          <p className={styles.legend}>iPhone 16 Pro</p>
        </div>
        <div className={styles.imageWrapper}>
          <Image 
            src="/images/PlayStation.jpeg" 
            alt="Item 2"
            layout="responsive"
            width={500}
            height={350}
            className={styles.image}
            quality={100}
            priority
          />
          <p className={styles.legend}>PlayStation 5</p>
        </div>
        <div className={styles.imageWrapper}>
          <Image 
            src="/images/small_apple-macbook-Pro-m4-specs.webp" 
            alt="Item 3"
            layout="responsive"
            width={500}
            height={350}
            className={styles.image}
            quality={100}
            priority
          />
          <p className={styles.legend}>MacBook Pro M4</p>
        </div>
      </Carousel>
    </div>
  );
};

export default ItemsCarousel;
