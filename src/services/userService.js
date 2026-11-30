import api from "../api/axios";
import { ENDPOINTS } from "../api/endpoints";

export const getAllUsers = () => api.get(ENDPOINTS.USER);
export const updateUserDetail = (id, data) => {
    return api.put(`${ENDPOINTS.USER}/${id}`, data);
};