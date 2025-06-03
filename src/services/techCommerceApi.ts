
import axios from 'axios';
import { CategoryResponseDTO, PaginatedResult } from '../types/responseDTOs';

export const createTechCommerceApi = (locale: string) =>
  axios.create({
    baseURL: 'http://localhost:5002/api/v1',
    headers: {
      'Content-Type': 'application/json',
      'Accept-Language': locale
    },
  });


export const fetchCategoriesPage = async (
  page: number,
  pageSize: number,
  locale: string
): Promise<PaginatedResult<CategoryResponseDTO>> => {
  const api = createTechCommerceApi(locale);
  const response = await api.get<PaginatedResult<CategoryResponseDTO>>(
    `/Category/All/${page}/${pageSize}`
  );
  return response.data;
};

export const fetchAllCategories = async (
  locale: string
): Promise<CategoryResponseDTO[]> => {
  const allCategories: CategoryResponseDTO[] = [];
  let currentPage = 1;
  const pageSize = 50;
  let totalPages = 1;

  console.log(allCategories);

  const firstPageResult = await fetchCategoriesPage(currentPage, pageSize, locale);
  if (!firstPageResult.isSuccess || !firstPageResult.data) {
    throw new Error(firstPageResult.message || 'Ошибка при получении первой страницы категорий');
  }

  allCategories.push(...firstPageResult.data);
  totalPages = firstPageResult.totalPages;

  
  while (currentPage < totalPages) {
    currentPage += 1;
    const nextPageResult = await fetchCategoriesPage(currentPage, pageSize, locale);
    if (!nextPageResult.isSuccess || !nextPageResult.data) {
      throw new Error(nextPageResult.message || `Ошибка при получении страницы ${currentPage} категорий`);
    }
    allCategories.push(...nextPageResult.data);
  }

  return allCategories;
};
