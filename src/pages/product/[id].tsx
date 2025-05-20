import { useRouter } from "next/router";
import React, { useEffect, useState, useRef } from "react";
import styles from "./productPage.module.css";
import Image from "next/image";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addReview, editReview, deleteReview, loadReviewsFromStorage } from "@/store/productsSlice";
import { addToCart } from "@/store/cartSlice";
import NavBar from "@/components/NavBar/NavBar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronUp, faChevronDown } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

const ProductPage: React.FC = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [comment, setComment] = useState("");
  const [added, setAdded] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editComment, setEditComment] = useState("");
  const [showReviews, setShowReviews] = useState(true);

  const scrollRef = useRef<HTMLDivElement>(null);
  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      scrollRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth,
        behavior: "smooth",
      });
    }
  };

  const isReady = router.isReady;
  const productId = isReady ? parseInt(router.query.id as string) : NaN;

  useEffect(() => {
    if (isReady) dispatch(loadReviewsFromStorage());
  }, [dispatch, isReady]);

  const product = useAppSelector((state) =>
    !isNaN(productId) ? state.products.products.find((p) => p.id === productId) : undefined
  );

  const allProducts = useAppSelector((state) => state.products.products);
  const similarProducts = allProducts.filter((p) => p.id !== product?.id && p.category === product?.category);
  const [mainImage, setMainImage] = useState(product?.image || "");

  useEffect(() => {
    if (product) setMainImage(product.image);
  }, [product]);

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

  const handleImageClick = (image: string) => setMainImage(image);

  const handleAddToCart = () => {
    if (!product) return;
    dispatch(addToCart(product));
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  };

  const handleReviewSubmit = () => {
    if (!product) return;
    if (rating > 0 && comment.trim()) {
      dispatch(addReview({ productId: product.id, review: { rating, comment, userId: "any" } }));
      setRating(0);
      setComment("");
    } else {
      alert("Please provide a valid rating and comment.");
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

  if (!isReady || !product) {
    return (
      <div className={styles.productPage}>
        <button className={styles.backButton} onClick={() => router.back()}>Back</button>
        <p>Loading product...</p>
      </div>
    );
  }

  const reviews = product.reviews ?? [];

  return (
    <div >
      <NavBar />
      <div className={styles.productContent}>
        {/* Фотографии слева */}
        <div className={styles.leftColumn}>
          <div className={styles.scrollableImages}>
            {product.additionalImages.map((img, index) => (
              <div key={index} className={styles.scrollImageItem} onClick={() => handleImageClick(img)}>
                <Image src={img} alt={`Product ${index}`} width={100} height={100} className={styles.scrollImage} />
              </div>
            ))}
          </div>

          <div>
            <div className={styles.mainImageContainer}>
              <Image src={mainImage} alt={product.name} width={300} height={300} className={styles.productImage} />
            </div>

            <div className={styles.productSpecs}>
              <h3 className={styles.specsTitle}>Характеристики</h3>
              <ul className={styles.specsList}>
                <li><strong>Производитель:</strong> Apple</li>
                <li><strong>Модель:</strong> iPhone 16</li>
                <li><strong>Дисплей:</strong> 6.1 OLED</li>
                <li><strong>Память:</strong> 256 GB</li>
                <li><strong>Процессор:</strong> A17 Bionic</li>
                <li><strong>Цвет:</strong> Черный</li>
                <li><strong>Состояние:</strong> Новый</li>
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
            {added ? "Added!" : "Add to Cart"}
          </button>

          <div className={styles.deliveryInfo}>
            🚚 <strong>Доставка:</strong> Бесплатная доставка по Азербайджану в течение 2–3 рабочих дней.
          </div>

          <div className={styles.guaranteeInfo}>
            🛡️ <strong>Гарантия:</strong> Возврат товара в течение 14 дней. Гарантия производителя 1 год.
          </div>

          <div className={styles.reviewSection}>
            <h3>Rate and Comment</h3>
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
              placeholder="Leave a comment..."
            />

            <button className={styles.submitReviewButton} onClick={handleReviewSubmit}>
              Submit Review
            </button>
          </div>

          <button className={styles.reviewToggle} onClick={() => setShowReviews(!showReviews)}>
            <FontAwesomeIcon
              icon={showReviews ? faChevronUp : faChevronDown}
              style={{ fontSize: "1rem", marginRight: "8px", color: "#024455" }}
            />
            {showReviews ? "Скрыть отзывы" : "Показать отзывы"}
          </button>

          <div className={`${styles.reviewsWrapper} ${showReviews ? styles.visible : styles.hidden}`}>
            <div className={styles.reviewsList}>
              <h3>Reviews:</h3>
              {reviews.length === 0 ? (
                <p>No reviews yet.</p>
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
                          Save
                        </button>
                      </>
                    ) : (
                      <p>{review.comment}</p>
                    )}
                    <div className={styles.reviewActions}>
                      <button onClick={() => handleEditClick(index, review.comment)}>Edit</button>
                      <button onClick={() => handleDeleteReview(index)}>Delete</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Похожие товары */}
      <div className={styles.similarProducts}>
        <h3>Похожие товары</h3>
        <div className={styles.sliderControls}>
          <button onClick={() => scroll("left")} className={styles.scrollButton}>←</button>
          <button onClick={() => scroll("right")} className={styles.scrollButton}>→</button>
        </div>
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
            [...Array(4)].map((_, i) => <div key={i} className={styles.skeletonCard} />)
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
