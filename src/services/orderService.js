import api from '../api/axios';
import { ENDPOINTS } from '../api/endpoints';

export const getAllOrders = () => api.get(ENDPOINTS.ORDER);

export const updateOrders = (id, data) => {
  return api.put(`${ENDPOINTS.ORDER}/${id}`, data);
};

export const deleteOrder = (id) =>
  api.delete(`${ENDPOINTS.ORDER}/${id}`);