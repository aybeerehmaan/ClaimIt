import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * ─────────────────────────────────────────────────────────────
 *  IMPORTANT: Change BASE_URL to match your setup
 *
 *  Android Emulator  →  http://10.0.2.2:5000/api
 *  iOS Simulator     →  http://localhost:5000/api
 *  Physical Device   →  http://<YOUR_PC_LAN_IP>:5000/api
 *    e.g.            →  http://192.168.1.105:5000/api
 *
 *  To find your PC IP:
 *    Windows: run  ipconfig  → look for IPv4 Address
 *    Mac/Linux: run  ifconfig | grep "inet "
 * ─────────────────────────────────────────────────────────────
 */
export const BASE_URL = 'http://192.168.100.205:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(
  async config => {
    const token = await AsyncStorage.getItem('claimit_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  error => Promise.reject(error),
);

api.interceptors.response.use(
  response => response,
  async error => {
    if (error.response?.status === 401) {
      await AsyncStorage.multiRemove(['claimit_token', 'claimit_user']);
    }
    return Promise.reject(error);
  },
);

export default api;