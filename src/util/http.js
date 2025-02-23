
//导入axios  重写aixos  暴露新的axios给接口对应层使用
import axios from 'axios'

const API_URL = '/api';


const instance = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// 处理请求
instance.interceptors.request.use(
  config => {
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

// 处理响应
instance.interceptors.response.use(
  response => {
    return response.data;
  },
  error => {
    console.error('请求错误:', error);
    return Promise.reject(error);
  }
);

export const post = async (url, data) => {
  try {
    const response = await instance.post(url, data);
    return response;
  } catch (error) {
    return await Promise.reject(error);
  }
};

export const get = async (url, params = {}) => {
  try {
    const response = await instance.get(url, { params });
    return response;
  } catch (error) {
    return await Promise.reject(error);
  }
};


export const put = async (url, data) => {
  try {
    const response = await instance.put(url, data);
    return response;
  } catch (error) {
    return await Promise.reject(error);
  }
};

export const del = async (url, data) => {
  try {
    const response = await instance.delete(url, { data });
    return response;
  } catch (error) {
    return await Promise.reject(error);
  }
};