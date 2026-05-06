import axios from "axios";

const apiClient = axios.create({
  baseURL: "https://example.com",
  timeout: 2000,
});

export const fakeApi = (waitMs = 2000) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.5) {
        resolve({ ok: true });
      } else {
        reject(new Error("Mock API failed"));
      }
    }, waitMs);
  });

export default apiClient;
