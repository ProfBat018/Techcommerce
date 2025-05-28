import React, { useEffect, useState, useContext } from "react";
import styles from './NavBar.module.css';
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch, faHeart, faShoppingCart, faUser, faBars, faTimes, faSignOut, faSignInAlt,
} from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { AuthContext } from "@/contexts/AuthContext";
import { getProfile, logout } from "@/services/authService";
import { useCart } from "@/hooks/useCart";
import { useFavorites } from "@/hooks/useFavorites";
import products from "@/data/products";
import type { Product } from "@/types/Product";

const NavBar: React.FC = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const { cartItems, isLoaded: cartLoaded } = useCart();
  const { favorites } = useFavorites();
  const { isAuthenticated, setIsAuthenticated } = useContext(AuthContext);

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [mounted, setMounted] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.style.overflow = "auto";
  };
  
  useEffect(() => setMounted(true), []);

  const handleChangeLang = (lng: string) => {
    const { pathname, query, asPath } = router;
    router.push({ pathname, query }, asPath, { locale: lng });
  };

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

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredProducts([]);
      setShowResults(false);
    } else {
      const results = products.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredProducts(results);
      setShowResults(true);
    }
  }, [searchQuery]);

  useEffect(() => {
    const handleRouteChange = () => {
      closeMenu(); // заменили setMenuOpen(false)
    };
  
    router.events.on("routeChangeStart", handleRouteChange);
    return () => router.events.off("routeChangeStart", handleRouteChange);
  }, [router]);
  
  

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && menuOpen) {
        closeMenu(); // заменили setMenuOpen(false)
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
        closeMenu(); // заменили setMenuOpen(false)
      }
    };
  
    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, [menuOpen]);
  

  return (
    <>
      <nav className={styles.navbar}>
        <Link href="/" className={styles.logoLink} >
          <Image src="/Digital-Photoroom.svg" alt="Logo" width={130} height={120} className={styles.logoImg} priority />
        </Link>

        <button className={styles.menuToggle} onClick={() => setMenuOpen((prev) => !prev)}>
          <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} />
        </button>

        <div className={`${styles.navLinks} ${menuOpen ? styles.showMenu : ""}`}>
        {mounted && <Link href="/" className={styles.navLink}>{t("home")}</Link>}
          {mounted && <Link href="/products" className={styles.navLink}>{t("products")}</Link>}
          {mounted && <Link href="/contact" className={styles.navLink}>{t("contact")}</Link>}

          <div className={styles.searchContainer}>
            <input
              type="text"
              placeholder={t("searchPlaceholder")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
            {mounted && <FontAwesomeIcon icon={faSearch} className={styles.searchIconInside} />}

            {showResults && (
              <div className={styles.searchResults}>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <Link href={`/product/${product.id}`} key={product.id} className={styles.searchResultItem}>
                      <Image src={product.image} alt={product.name} width={40} height={40} />
                      <span>{product.name}</span>
                    </Link>
                  ))
                ) : (
                  mounted && <p className={styles.noResults}>{t("noResults")}</p>
                )}
              </div>
            )}
          </div>

          <Link href="/cart" className={styles.navLink}>
            <FontAwesomeIcon icon={faShoppingCart} className={styles.cart} />
            {cartLoaded && cartItems.length > 0 && <span className={styles.cartItemCount}>{cartItems.length}</span>}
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
                    toast.info(mounted ? t("signOutSuccess") : "Signed out");
                    router.push("/");
                  } catch {
                    toast.error(mounted ? t("signOutError") : "Error");
                  }
                }}
                className={styles.navLink}
                style={{ background: "none", border: "none", cursor: "pointer" }}
              >
                <FontAwesomeIcon icon={faSignOut} className={styles.cart} rotation={180} />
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

          {mounted && (
            <div className={styles.languageSelector}>
              <label htmlFor="langSelect">{t("language")}:</label>
              <select
                id="langSelect"
                value={router.locale}
                onChange={(e) => handleChangeLang(e.target.value)}
                className={styles.languageDropdown}
              >
                <option value="en">{mounted ? t("language_en") : "..."}</option>
                <option value="ru">{mounted ? t("language_ru") : "..."}</option>
                <option value="az">{mounted ? t("language_az") : "..."}</option>


              </select>
            </div>
          )}
        </div>
      </nav>

     <nav>{menuOpen && <div className={styles.menuOverlay} onClick={closeMenu} />}
     </nav> 
    </>
  );
};

export default NavBar;
