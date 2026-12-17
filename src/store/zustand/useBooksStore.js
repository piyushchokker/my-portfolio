import { create } from 'zustand';
import booksData from '../data/books.json';
import { fetchPortfolioSection } from '../../lib/api';

const useBooksStore = create((set) => ({
  books: booksData,
  loadBooks: async () => {
    const { items } = await fetchPortfolioSection('books');
    if (items.length) set({ books: items.map((item) => ({ id: item.id, ...item.payload })) });
  }
}));

export default useBooksStore; 
