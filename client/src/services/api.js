import axios from "axios";

const BASE_URL = "http://localhost:5000/api";

export const uploadResume = async (data) => {
  const res = await axios.post(`${BASE_URL}/resume/upload`, data);
  return res.data;
};