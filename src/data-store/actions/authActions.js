import { LOGIN_SUCCESS, LOGOUT } from "../constants/authConstants";

export const login = (data) => {
  localStorage.setItem("token", data?.token);
  
  return {
    type: LOGIN_SUCCESS,
    payload: data,
  };
};

export const logout = () => {
  localStorage.removeItem("token");

  return {
    type: LOGOUT,
  };
};