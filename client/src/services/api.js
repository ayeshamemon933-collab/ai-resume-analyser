import axios from "axios";

const BASE_URL ="https://ai-resume-analyser-od8k.onrender.com/api";

export const uploadResume = async (data) => {
  const res = await axios.post(`${BASE_URL}/resume/upload`, data);
  return res.data;
};