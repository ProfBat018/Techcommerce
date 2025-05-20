import React, { useState, useEffect } from 'react';
import styles from './SideBar.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { fetchCategoriesAsync } from '@/store/categoriesSlice';

const SideBar: React.FC = () => {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const dispatch = useAppDispatch();

  const { categories, loading, error } = useAppSelector((state) => state.categories);

  useEffect(() => {
    dispatch(fetchCategoriesAsync());
  }, [dispatch]);
  const [isClient, setIsClient] = useState(false);

useEffect(() => {
  setIsClient(true);
}, []);


  const toggleCategory = (category: string) =>
    setExpandedCategory((prev) => (prev === category ? null : category));  

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  if (!isClient) return null;
  return (
      <div className={`${styles.sidebar} fadeIn`}>
        <h2 className={styles.sidebarTitle}>Categories</h2>
        {/* ✅ Показываем, если нет категорий и нет загрузки */}
        {categories.length === 0 && !loading && !error && (
          <p className={styles.empty}>No categories available.</p>
        )}
    
        <ul className={styles.categoryList}>
          {categories.map((category) => (
            <li
              key={category.title}
              className={`${styles.categoryItem} ${
                expandedCategory === category.title ? styles.active : ''
              }`}
            >
              <button
                className={styles.categoryButton}
                onClick={() => toggleCategory(category.title)}
                aria-expanded={expandedCategory === category.title}
                aria-controls={`subcategory-list-${category.title}`}
              >
                {category.title}
                <FontAwesomeIcon
                  icon={expandedCategory === category.title ? faChevronDown : faChevronRight}
                  className={styles.icon}
                />
              </button>
    
              {expandedCategory === category.title && (
                <ul
                  id={`subcategory-list-${category.title}`}
                  className={styles.subcategoryList}
                  role="list"
                >
                  {category.subcategories?.map((subcategory) => (
                    <li key={subcategory} className={styles.subcategoryItem}>
                      {subcategory}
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
