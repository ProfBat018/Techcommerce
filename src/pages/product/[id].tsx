import { useRouter } from "next/router";
import React, { useEffect, useState, useRef, TouchEvent } from "react";
import styles from "./productPage.module.css";
import Image from "next/image";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addReview, editReview, deleteReview, loadReviewsFromStorage } from "@/store/productsSlice";
import { addToCart } from "@/store/cartSlice";
import NavBar from "@/components/NavBar/NavBar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronUp, faChevronDown, faChevronLeft, faChevronRight, faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { GetStaticPaths, GetStaticProps } from "next";
import products from "@/data/products"; // пока локальные данные
import { toast } from "react-toastify";

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = products.map((product) => ({
    params: { id: product.id.toString() },
  }));

  return {
    paths,
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps = async (context) => {
  return {
    props: {
      ...(await serverSideTranslations(context.locale ?? "en", ["common"])),
    },
    revalidate: 60,
  };
};


const ProductPage: React.FC = () => {
  const { t, ready } = useTranslation();


  const router = useRouter();
  const dispatch = useAppDispatch();

  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [comment, setComment] = useState("");
  const [added, setAdded] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editComment, setEditComment] = useState("");
  const [showReviews, setShowReviews] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState<number>(0);
  const [transitioning, setTransitioning] = useState(false);
  
  



  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const scrollRef = useRef<HTMLDivElement>(null);
  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
  
    const container = scrollRef.current;
    const cardWidth = 220; // ширина одной карточки с отступом
    const maxScrollLeft = container.scrollWidth - container.clientWidth;
    const currentScroll = container.scrollLeft;
  
    if (direction === "right") {
      const nextScroll = currentScroll + cardWidth;
      container.scrollTo({
        left: Math.min(nextScroll, maxScrollLeft),
        behavior: "smooth",
      });
    }
  
    if (direction === "left") {
      const nextScroll = currentScroll - cardWidth;
      container.scrollTo({
        left: Math.max(0, nextScroll),
        behavior: "smooth",
      });
    }
  };
  

  const isReady = router.isReady;
  const productId = isReady ? parseInt(router.query.id as string) : NaN;

  useEffect(() => {
    if (isReady) dispatch(loadReviewsFromStorage());
  }, [dispatch, isReady]);

  const product = !isNaN(productId) ? products.find((p) => p.id === productId) : undefined;
  //const product = !isNaN(productId) ? products.find((p) => p.id === productId) : undefined;

  //const allProducts = useAppSelector((state) => state.products.products);
  //const product = !isNaN(productId) ? allProducts.find((p) => p.id === productId) : undefined;

  const allProducts = useAppSelector((state) => state.products.products);
  const similarProducts = allProducts.filter((p) => p.id !== product?.id && p.category === product?.category);
  const [mainImage, setMainImage] = useState(product?.image || "");

  useEffect(() => {
    if (product) setMainImage(product.image);
  }, [product]);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
  
    let interval: NodeJS.Timeout | null = null;
  
    const startAutoScroll = () => {
      stopAutoScroll(); // сбросить предыдущий таймер
      interval = setInterval(() => {
        const cardWidth = 220;
        const maxScrollLeft = container.scrollWidth - container.clientWidth;
  
        if (container.scrollLeft + cardWidth >= maxScrollLeft - 10) {
          container.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          container.scrollBy({ left: cardWidth, behavior: "smooth" });
        }
      }, 4000); // каждые 4 сек
    };
  
    const stopAutoScroll = () => {
      if (interval) {
        clearInterval(interval);
        interval = null;
      }
    };
  
    startAutoScroll();
    container.addEventListener("mouseenter", stopAutoScroll);
    container.addEventListener("mouseleave", startAutoScroll);
  
    return () => {
      stopAutoScroll();
      container.removeEventListener("mouseenter", stopAutoScroll);
      container.removeEventListener("mouseleave", startAutoScroll);
    };
  }, []);
  

  

  useEffect(() => {
    const el = scrollRef.current;
    if (el && window.innerWidth < 768) {
      const timeout = setTimeout(() => {
        el.scrollTo({
          left: 120,
          behavior: "smooth",
        });
      }, 1200);
      return () => clearTimeout(timeout);
    }
  }, []);

  // const handleImageClick = (image: string) => setMainImage(image);

  const handleAddToCart = () => {
    if (!product) return;
    dispatch(addToCart(product));
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  };

  const handleReviewSubmit = () => {
    if (!product) return;
  
    if (rating > 0 && comment.trim()) {
      dispatch(
        addReview({
          productId: product.id,
          review: { rating, comment, userId: "anonymous" },
        })
      );
      toast.success(t("product.reviewSubmitted") || "Review submitted!");
      setRating(0);
      setComment("");
    } else {
      toast.error(t("product.reviewError") || "Please provide a rating and comment.");
    }
  };
  

  const handleEditClick = (index: number, currentComment: string) => {
    setEditingIndex(index);
    setEditComment(currentComment);
  };

  const handleSaveEdit = () => {
    if (!product || editingIndex === null) return;
    dispatch(editReview({ productId: product.id, index: editingIndex, comment: editComment }));
    setEditingIndex(null);
    setEditComment("");
  };

  const handleDeleteReview = (index: number) => {
    if (!product) return;
    dispatch(deleteReview({ productId: product.id, index }));
  };

  const openImageModal = (index: number) => {
    setModalIndex(index);
    setIsModalOpen(true);
  };
  
  const closeImageModal = () => {
    setIsModalOpen(false);
  };

  const changeImage = (newIndex: number) => {
    setTransitioning(true);
    setTimeout(() => {
      setModalIndex(newIndex);
      setTransitioning(false);
    }, 300);
  };

  const nextImage = () => {
    if (product) {
      changeImage((modalIndex + 1) % product.additionalImages.length);
    }
  };

  const prevImage = () => {
    if (product) {
      changeImage((modalIndex - 1 + product.additionalImages.length) % product.additionalImages.length);
    }
  };


const handleTouchStart = (e: TouchEvent) => {
  touchStartX.current = e.touches[0].clientX;
};

const handleTouchMove = (e: TouchEvent) => {
  touchEndX.current = e.touches[0].clientX;
};

const handleTouchEnd = () => {
  const delta = touchStartX.current - touchEndX.current;
  if (delta > 50) {
    nextImage(); // swipe left
  } else if (delta < -50) {
    prevImage(); // swipe right
  }
};


if (!isReady || !product || !ready) return null;

  const reviews = product.reviews ?? [];

  return (
    <div>  
      <NavBar />
      <button onClick={() => router.push("/")} className={styles.backButton}> 
      {ready && <FontAwesomeIcon icon={faAngleLeft} />}
      </button>
      
      
      <div className={styles.productContent}>
        
        {/* Фотографии слева */}
        <div className={styles.leftColumn}>
          <div className={styles.scrollableImages}>
            {product.additionalImages.map((img, index) => (
              <div key={index} className={styles.scrollImageItem} onClick={() => openImageModal(index)}>
                <Image src={img} alt={`Product ${index}`} width={100} height={100} className={styles.scrollImage} />
              </div>
            ))}
          </div>

          <div>
            <div className={styles.mainImageContainer}>
              <Image src={mainImage} alt={product.name} width={300} height={300} className={styles.productImage}
 />
            </div>

            <div className={styles.productSpecs}>
            <h3 className={styles.specsTitle}>{t("product.characteristics")}</h3>
              <ul className={styles.specsList}>
              <li><strong>{t("product.manufacturer")}:</strong> Apple</li>
              <li><strong>{t("product.model")}:</strong> iPhone 16</li>
              <li><strong>{t("product.display")}:</strong> 6.1 OLED</li>
              <li><strong>{t("product.memory")}:</strong> 256 GB</li>
              <li><strong>{t("product.processor")}:</strong> A17 Bionic</li>
              <li><strong>{t("product.color")}:</strong> Черный</li>
              <li><strong>{t("product.condition")}:</strong> Новый</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Детали продукта справа */}
        <div className={styles.productDetails}>
          <h1 className={styles.productName}>{product.name}</h1>
          <p className={styles.productDescription}>{product.description}</p>
          <p className={styles.productPrice}>${product.price.toFixed(2)}</p>

          <button className={`${styles.addToCartButton} ${added ? styles.animated : ""}`} onClick={handleAddToCart}>
          {added ? t("product.added") : t("product.addToCart")}
          </button>

          <div className={styles.deliveryInfo}>
             🚚 <strong>{t("product.delivery")}:</strong> {t("product.deliveryInfo")}
          </div>

          <div className={styles.guaranteeInfo}>
             🛡️ <strong>{t("product.guarantee")}:</strong> {t("product.guaranteeInfo")}
          </div>

          <div className={styles.reviewSection}>
          <h3>{t("product.rateAndComment")}</h3>
            <div className={styles.ratingStars}>
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={`${styles.star} ${(hoverRating ?? rating) >= star ? styles.filled : ""}`}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(null)}
                  onClick={() => setRating(star)}
                  style={{ color: (hoverRating ?? rating) >= star ? "#f5b301" : "#ccc" }}
                >
                  ★
                </span>
              ))}
            </div>

            <textarea
              className={styles.commentBox}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={t("product.leaveComment")}
            />

<button className={styles.submitReviewButton} onClick={handleReviewSubmit}>  {t("product.submitReview")}</button>
          </div>

          <button className={styles.reviewToggle} onClick={() => setShowReviews(!showReviews)}>
          {ready && (
              <FontAwesomeIcon
                icon={showReviews ? faChevronUp : faChevronDown}
                style={{ fontSize: "1rem", marginRight: "8px", color: "#024455" }}
              />
            )}
            {showReviews ? t("product.hideReviews") : t("product.showReviews")}
          </button>

          <div className={`${styles.reviewsWrapper} ${showReviews ? styles.visible : styles.hidden}`}>
            <div className={styles.reviewsList}>
              {reviews.length === 0 ? (
                <h3>{t("product.reviews")}</h3>
              ) : (
                reviews.map((review, index) => (
                  <div key={index} className={styles.reviewItem}>
                    <div className={styles.reviewRating}>{"★".repeat(review.rating)}</div>
                    {editingIndex === index ? (
                      <>
                        <textarea
                          value={editComment}
                          onChange={(e) => setEditComment(e.target.value)}
                          className={styles.commentBox}
                        />
                        <button className={styles.submitReviewButton} onClick={handleSaveEdit}>
                  {t("product.save")}
                </button>
                      </>
                    ) : (
                      <p>{review.comment}</p>
                    )}
                    <div className={styles.reviewActions}>
                    <button onClick={() => handleEditClick(index, review.comment)}>
                  {t("product.edit")}
                </button>
                <button onClick={() => handleDeleteReview(index)}>
                  {t("product.delete")}
                </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {isModalOpen && product && (
        <div className={styles.modalOverlay} onClick={closeImageModal}>
          <div className={`${styles.modalContent}
           ${styles.modalFade}`} 
           onClick={(e) => e.stopPropagation()}
           onTouchStart={handleTouchStart}
           onTouchMove={handleTouchMove}
           onTouchEnd={handleTouchEnd}>
            <button className={styles.closeModal} onClick={closeImageModal}>×</button>
            <button className={styles.modalNavLeft} onClick={prevImage}> {ready && <FontAwesomeIcon icon={faAngleLeft} />}</button>
            <div className={`${styles.modalImageWrapper} ${transitioning ? styles.imageFadeOut : styles.imageFadeIn}`} >
              <Image
                src={product.additionalImages[modalIndex]}
                alt="Enlarged Product"
                fill
                className={styles.modalImage}
              />
            </div>
            <button className={styles.modalNavRight} onClick={nextImage}>{ready && <FontAwesomeIcon icon={faAngleRight} />}</button>
          </div>
        </div>
      )}
      </div>

      {/* Похожие товары */}
      <div className={styles.similarProducts}>
      <h3>{t("product.similarProducts")}</h3>
  <div className={styles.similarProductListWrapper}>
    <button onClick={() => scroll("left")} className={styles.scrollButton}>←</button>
    
    <div className={styles.similarProductList} ref={scrollRef}>
      {similarProducts.length > 0 ? (
        similarProducts.map((p) => (
          <Link key={p.id} href={`/product/${p.id}`} className={styles.similarProductItem}>
            <div className={styles.similarCard}>
              <Image
                src={p.image}
                alt={p.name}
                width={180}
                height={180}
                className={styles.scrollImage}
              />
              <div className={styles.similarText}>
                <p className={styles.similarName}>{p.name}</p>
                <p className={styles.similarPrice}>${p.price.toFixed(2)}</p>
              </div>
            </div>
          </Link>
        ))
      ) : (
        [...Array(20)].map((_, i) => <div key={i} className={styles.skeletonCard} />)
      )}
    </div>

    <button onClick={() => scroll("right")} className={styles.scrollButton}>→</button>
  </div>
</div>

    </div>
  );
};

export default ProductPage; 