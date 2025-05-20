import axios from 'axios';

const API_URL = '/mock/categories.json';
 // замени на реальный URL

export interface Category {
  title: string;
  subcategories: string[];
}

export const fetchCategories = async (): Promise<Category[]> => {
  const response = await axios.get<Category[]>(API_URL);
  return response.data;
};
