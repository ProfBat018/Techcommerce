import React, { useState, useEffect } from 'react';
import styles from './SideBar.module.css';
import { useCategoriesSWR } from '@/hooks/useCategoriesSWR';
import { CategoryNode } from '@/utils/buildCategoryTree';

const SideBar: React.FC = () => {
  // Храним Set открытых категорий (можно одновременно несколько)
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const { tree: categories, isLoading, isError } = useCategoriesSWR();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const toggleCategory = (categoryName: string) => {
    setExpandedCategories(prev => {
      const next = new Set(prev);
      if (next.has(categoryName)) {
        next.delete(categoryName);
      } else {
        next.add(categoryName);
      }
      return next;
    });
  };

  if (!isClient) return null;
  if (isLoading) return <div className={styles.message}>Загрузка категорий...</div>;
  if (isError) return <div className={styles.message}>Ошибка загрузки категорий</div>;

  /**
   * Рекурсивный рендер узлов:
   * - Сначала оборачиваем массив nodes в <ul className={styles.categoryList}> (или subcategoryList, если вложенный).
   * - Затем для каждого node создаём <li> с кнопкой и, если есть дети, вложенным <ul className={styles.subcategoryList}>.
   */
  const renderNodes = (nodes: CategoryNode[], isSub = false) => {
    // Если isSub=false, это корневой список: className=categoryList
    // Если isSub=true, это вложенный список: className=subcategoryList
    const ListClass = isSub ? styles.subcategoryList : styles.categoryList;

    return (
      <ul className={ListClass}>
        {nodes.map(node => {
          const isOpen = expandedCategories.has(node.categoryName);
          const hasChildren = node.children && node.children.length > 0;

          return (
            <li
              key={node.categoryName}
              className={`${styles.categoryItem} ${isOpen ? styles.open : ''}`}
            >
              <button
                className={styles.categoryButton}
                onClick={() => {
                  if (hasChildren) toggleCategory(node.categoryName);
                }}
                aria-expanded={hasChildren ? isOpen : undefined}
                aria-controls={hasChildren ? `sub-${node.categoryName}` : undefined}
                disabled={!hasChildren}
              >
                <span className={styles.buttonText}>{node.displayName}</span>
                {hasChildren && <span className={styles.chevron} aria-hidden="true" />}
              </button>

              {hasChildren && (
                <div
                  id={`sub-${node.categoryName}`}
                  className={isOpen ? styles.subcategoryOpenWrapper : styles.subcategoryWrapper}
                >
                  {renderNodes(node.children, true)}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    );
  };

  return (
    <div className={`${styles.sidebar} fadeIn`}>
      <h2 className={styles.sidebarTitle}>Категории</h2>
      {categories.length === 0 ? (
        <p className={styles.empty}>Категорий нет</p>
      ) : (
        renderNodes(categories)
      )}
    </div>
  );
};

export default SideBar;
