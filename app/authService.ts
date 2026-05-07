import axios from "axios";

const API_BASE_URL = "http://192.168.43.142:4000/api/auth"; 

export const signup = async (data: {
  username: string;
  email: string;
  password: string;
  phone?: string;
}) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/register`, data);
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Server Error" };
  }
};

export const login = async (data: {
  email: string;
  password: string;
}) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/login`, data);
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Server Error" };
  }
};
