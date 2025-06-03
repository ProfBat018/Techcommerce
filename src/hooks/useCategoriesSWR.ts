// hooks/useCategoriesSWR.ts

import useSWR from 'swr';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { buildCategoryTree, CategoryNode } from '../utils/buildCategoryTree';
import { CategoryResponseDTO } from '../types/responseDTOs';
import { fetchAllCategories } from '@/services/techCommerceApi';
import { getCategoryHubConnection } from '@/services/signalR/categoryHub';

export const useCategoriesSWR = () => {
  // Получаем текущую локаль из i18next
  const { i18n } = useTranslation();
  const locale = i18n.language; // 'ru', 'uz', 'en' и т.д.

  // Вызываем SWR с ключом, зависящим от locale
  const { data, error, mutate } = useSWR<CategoryResponseDTO[]>(
    ['categories', locale],
    () => fetchAllCategories(locale),
    { revalidateOnFocus: false }
  );

  const flatList: CategoryResponseDTO[] = data || [];
  const tree: CategoryNode[] = data ? buildCategoryTree(data) : [];

  useEffect(() => {
    const connection = getCategoryHubConnection();

    // Когда получает событие, перезапрашиваем данные
    const onCategoryChanged = () => {
      // SWR автоматически поймёт, что ключ ['categories', locale] не изменился,
      // и выполнит повторную загрузку через fetchAllCategories(locale)
      mutate();
    };

    connection
      .start()
      .then(() => {
        connection.on('CategoryCreated', onCategoryChanged);
        connection.on('CategoryUpdated', onCategoryChanged);
        connection.on('CategoryDeleted', onCategoryChanged);
      })
      .catch(err => {
        console.error('Ошибка подключения к SignalR (CategoriesHub):', err);
      });

    return () => {
      connection.off('CategoryCreated', onCategoryChanged);
      connection.off('CategoryUpdated', onCategoryChanged);
      connection.off('CategoryDeleted', onCategoryChanged);
      connection.stop().catch(e => {
        console.error('Ошибка остановки SignalR (CategoriesHub):', e);
      });
    };
  }, [locale, mutate]);

  return {
    flatList,
    tree,
    isLoading: !error && !data,
    isError: error,
    mutateCategories: mutate,
  };
};
