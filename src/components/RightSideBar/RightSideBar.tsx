import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css"; 
import styles from "./RightSideBar.module.css";
import { useAppSelector } from "@/store/hooks";

const calculateTimeRemaining = (time: number) => ({
  days: Math.floor(time / (1000 * 60 * 60 * 24)),
  hours: Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
  minutes: Math.floor((time % (1000 * 60 * 60)) / (1000 * 60)),
  seconds: Math.floor((time % (1000 * 60)) / 1000),
});

const RightSideBar: React.FC = () => {
  const { images, targetDate } = useAppSelector(state => state.rightSidebar);
  const [timeRemaining, setTimeRemaining] = useState(targetDate - Date.now());
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);

    const countdownTimer = setInterval(() => {
      const remainingTime = targetDate - Date.now();
      if (remainingTime <= 0) {
        clearInterval(countdownTimer);
        setTimeRemaining(0);
      } else {
        setTimeRemaining(remainingTime);
      }
    }, 1000);

    return () => clearInterval(countdownTimer);
  }, [targetDate]);

  if (!hasMounted) return null;

  const { days, hours, minutes, seconds } = calculateTimeRemaining(timeRemaining);

  return (
    <div className={styles.container}>
      <div className={styles.rightSidebarContainer}>
        <h2 className={styles.rightSidebarTitle}>Sales 50%</h2>
        <div className={styles.carouselContainer}>
          <Carousel showThumbs={false} autoPlay infiniteLoop>
            {images.map((image, index) => (
              <div key={index}>
                <Image 
                  src={image} 
                  alt={`carousel-${index}`} 
                  layout="intrinsic" 
                  width={500} 
                  height={500} 
                  objectFit="cover" 
                  quality={100} 
                  priority
                />
              </div>
            ))}
          </Carousel>
        </div>
        <div className={styles.timerContainer}>
          <p className={styles.timerText}>
            {days}d / {hours}h / {minutes}m / {seconds}s
          </p>
        </div>
      </div>
    </div>
  );
};

export default RightSideBar;
