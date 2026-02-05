import api from './api';
import { Book } from '../types';

export const bookService = {
  async getAllBooks(): Promise<Book[]> {
    const response = await api.get<Book[]>('/books');
    return response.data;
  },
};
