import api from './api';
import { Order } from '../types';

export const orderService = {
  async createOrder(): Promise<Order> {
    const response = await api.post<Order>('/orders');
    return response.data;
  },

  async getOrders(): Promise<Order[]> {
    const response = await api.get<Order[]>('/orders');
    return response.data;
  },

  async getOrderById(orderId: number): Promise<Order> {
    const response = await api.get<Order>(`/orders/${orderId}`);
    return response.data;
  },
};
