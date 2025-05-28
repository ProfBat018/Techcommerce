import React, { useState, useEffect } from 'react';
import styles from './SideBar.module.css';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { fetchCategoriesAsync } from '@/store/categoriesSlice';
import { useTranslation } from 'react-i18next';

const SideBar: React.FC = () => {
  
  const { t } = useTranslation();
  
  
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const dispatch = useAppDispatch();
  const { categories, loading, error } = useAppSelector((state) => state.categories);
  const [isClient, setIsClient] = useState(false);
  

  useEffect(() => {
    setIsClient(true);
    dispatch(fetchCategoriesAsync());
  }, [dispatch]);

  const toggleCategory = (category: string) =>
    setExpandedCategory((prev) => (prev === category ? null : category));  

  if (!isClient) return null;
  if (loading) return <div>{t("sidebar.loading")}</div>;
  if (error) return <div>{t("sidebar.error", { error })}</div>;
  

  return (
    <div className={`${styles.sidebar} fadeIn`}>
      <h2 className={styles.sidebarTitle}>{t("sidebar.categories")}</h2>
      {categories.length === 0 && (
        <p className={styles.empty}>{t("sidebar.empty")}</p>
      )}

      <ul className={styles.categoryList}>
        {categories.map((category) => (
          <li key={category.title} className={`${styles.categoryItem} ${expandedCategory === category.title ? styles.active : ''}`}>
                <button
  className={styles.categoryButton}
  onClick={() => toggleCategory(category.title)}
  aria-expanded={expandedCategory === category.title}
  aria-controls={`subcategory-list-${category.title}`}
>
  {t(`categories.${category.title}`)}
</button>


{expandedCategory === category.title && (
  <ul
    id={`subcategory-list-${category.title}`}
    className={styles.subcategoryList}
    role="list"
  >
   {category.subcategories?.map((subcategory) => (
  <li key={subcategory} className={styles.subcategoryItem}>
    {t(`categories.subcategories.${subcategory}`)}
  </li>
))}

  </ul>
)}

          </li>
        ))}
      </ul>
    </div>
  );
};


export default SideBar;
