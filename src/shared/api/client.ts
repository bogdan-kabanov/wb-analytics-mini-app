import axios from 'axios';
import { getTgId, getInitData } from '@/shared/lib/telegram';

const apiClient = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  config.headers['X-Tg-Id'] = getTgId();
  const initData = getInitData();
  if (initData) {
    config.headers['X-Tg-Init-Data'] = initData;
  }
  return config;
});

export { apiClient };