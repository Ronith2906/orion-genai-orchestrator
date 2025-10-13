import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function runTask(goal: string) {
  const res = await axios.post(`${API_URL}/run`, { goal });
  return res.data;
}

export async function healthCheck() {
  const res = await axios.get(`${API_URL}/health`);
  return res.data;
}

