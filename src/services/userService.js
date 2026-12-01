import api from "../api/axios";
import { ENDPOINTS } from "../api/endpoints";

export const getAllUsers = () => api.get(ENDPOINTS.USER);
export const updateUserDetail = (customerCode, data) => {
    return api.put(`${ENDPOINTS.USER}/${customerCode}`, data);
};