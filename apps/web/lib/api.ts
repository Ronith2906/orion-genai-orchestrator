import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_URL,
  timeout: 60000, // 60 seconds timeout
});

export async function runTask(goal: string) {
  const res = await api.post("/run", { goal });
  return res.data;
}

export async function healthCheck() {
  const res = await axios.get(`${API_URL}/health`);
  return res.data;
}



