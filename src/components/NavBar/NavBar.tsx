import React, { useState, useEffect, useContext } from "react";
import styles from './NavBar.module.css';
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { toast } from "react-toastify";
import {
  faSearch,
  faHeart,
  faShoppingCart,
  faUser,
  faArrowRightToBracket,
  faBars,
  faTimes,
  faSignOut,
  faSignOutAlt,
  faSignInAlt,
} from "@fortawesome/free-solid-svg-icons";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
import { useCart } from "@/hooks/useCart";
import { useFavorites } from "@/hooks/useFavorites";
import products from "@/data/products";
import type { Product } from "@/types/Product";
import { AuthContext } from "@/contexts/AuthContext";
import { getProfile, logout } from "@/services/authService";

config.autoAddCss = false;

const NavBar: React.FC = () => {
  const router = useRouter();
  const { cartItems, isLoaded: cartLoaded } = useCart();
  const { favorites } = useFavorites();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [showResults, setShowResults] = useState(false);
  const { isAuthenticated, setIsAuthenticated } = useContext(AuthContext);

  useEffect(() => {
    const verify = async () => {
      try {
        await getProfile();
        setIsAuthenticated(true);
      } catch {
        setIsAuthenticated(false);
      }
    };
    verify();
  }, [setIsAuthenticated]);

  const toggleMenu = () => {
    setMenuOpen((prev) => {
      const next = !prev;
      document.body.style.overflow = next ? "hidden" : "auto";
      return next;
    });
  };

  useEffect(() => {
    document.body.style.overflow = "auto";
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredProducts([]);
      setShowResults(false);
      return;
    }

    const results = products.filter((product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredProducts(results);
    setShowResults(true);
  }, [searchQuery]);

  useEffect(() => {
    const handleRouteChange = () => {
      setMenuOpen(false);
      document.body.style.overflow = "auto";
    };

    router.events.on("routeChangeStart", handleRouteChange);
    return () => router.events.off("routeChangeStart", handleRouteChange);
  }, [router.events]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && menuOpen) {
        setMenuOpen(false);
        document.body.style.overflow = "auto";
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [menuOpen]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      const menuElement = document.querySelector(`.${styles.navLinks}`);
      const menuButton = document.querySelector(`.${styles.menuToggle}`);
      if (
        menuOpen &&
        menuElement &&
        !menuElement.contains(e.target as Node) &&
        !menuButton?.contains(e.target as Node)
      ) {
        setMenuOpen(false);
        document.body.style.overflow = "auto";
      }
    };

    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, [menuOpen]);

  return (
    <>
      <nav className={styles.navbar}>
        <Link href="/" className={styles.logoLink}>
          <Image
            src="/EF_ecommerce-3-removebg-preview.svg"
            alt="Logo"
            width={180}
            height={120}
            className={styles.logoImg}
            priority
          />
        </Link>

        <button className={styles.menuToggle} onClick={toggleMenu}>
          <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} />
        </button>

        <div className={`${styles.navLinks} ${menuOpen ? styles.showMenu : ""}`}>
          <Link href="/" className={styles.navLink}>Home</Link>
          <Link href="/products" className={styles.navLink}>Products</Link>
          <Link href="/contact" className={styles.navLink}>Contact</Link>

          <div className={styles.searchContainer}>
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
            <FontAwesomeIcon icon={faSearch} className={styles.searchIconInside} />

            {showResults && (
              <div className={styles.searchResults}>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <Link
                      href={`/product/${product.id}`}
                      key={product.id}
                      className={styles.searchResultItem}
                      onClick={() => setSearchQuery("")}
                    >
                      <Image src={product.image} alt={product.name} width={40} height={40} />
                      <span>{product.name}</span>
                    </Link>
                  ))
                ) : (
                  <p className={styles.noResults}>No results found</p>
                )}
              </div>
            )}
          </div>

          <Link href="/cart" className={styles.navLink}>
            <FontAwesomeIcon icon={faShoppingCart} className={styles.cart} />
            {cartLoaded && cartItems.length > 0 && (
              <span className={styles.cartItemCount}>{cartItems.length}</span>
            )}
          </Link>

          {isAuthenticated ? (
            <>
              <Link href="/accountsettings" className={styles.navLink}>
                <FontAwesomeIcon icon={faUser} className={styles.cart} />
              </Link>
              <button
                onClick={async () => {
                  try {
                    await logout(); 
                    setIsAuthenticated(false); 
                    toast.info("Вы вышли из аккаунта");
                    router.push("/");
                  } catch {
                    toast.error("Ошибка при выходе");
                  }
                }}
                className={styles.navLink}
                style={{ background: "none", border: "none", cursor: "pointer" }}
              >
                <FontAwesomeIcon
                  icon={faSignOut}
                  className={styles.cart}
                  rotation={180}
                />
              </button>
            </>
          ) : (
            <Link href="/signIn" className={styles.navLink}>
              <FontAwesomeIcon icon={faSignInAlt} className={styles.cart} />
            </Link>
          )}

          <Link href="/favorites" className={styles.navLink}>
            <FontAwesomeIcon icon={faHeart} className={styles.favoritesIcon} />
          </Link>
        </div>
      </nav>

      {menuOpen && <div className={styles.menuOverlay} onClick={toggleMenu} />}
    </>
  );
};

export default NavBar;
