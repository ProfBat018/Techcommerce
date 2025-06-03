// utils/buildCategoryTree.ts

import { CategoryResponseDTO } from '../types/responseDTOs';

export interface CategoryNode {
  categoryName: string;
  parentCategoryName: string | null;
  displayName: string;
  children: CategoryNode[];
}

/**
 * Строит дерево категорий из плоского массива CategoryResponseDTO.
 */
export const buildCategoryTree = (
  flatList: CategoryResponseDTO[]
): CategoryNode[] => {
  // 1) Сначала делаем словарь всех узлов:
  const nodeMap: Record<string, CategoryNode> = {};
  flatList.forEach(cat => {
    nodeMap[cat.categoryName] = {
      categoryName: cat.categoryName,
      parentCategoryName: cat.parentCategoryName,
      displayName: cat.displayName,
      children: []
    };
  });

  // 2) Составляем дерево: либо кладём в корни, либо в “children” родителя
  const roots: CategoryNode[] = [];
  flatList.forEach(cat => {
    const node = nodeMap[cat.categoryName];
    if (cat.parentCategoryName) {
      const parentNode = nodeMap[cat.parentCategoryName];
      if (parentNode) {
        parentNode.children.push(node);
      } else {
        // Если вдруг родителя нет в словаре, считаем узел корнем
        roots.push(node);
      }
    } else {
      // parentCategoryName === null => корень
      roots.push(node);
    }
  });

  return roots;
};
