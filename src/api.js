import axios from 'axios';

// 创建一个 axios 实例
const api = axios.create({
  baseURL: 'http://localhost:8081', // 这里指定后端服务的地址和端口，根据实际情况修改
  timeout: 5000 // 设置请求超时时间，单位为毫秒
});

export default api;