import axios from 'axios'
import queryString from 'query-string'


const errorHandle = (status,info) => {
    switch (status) {
        case 400:
            console.log('语义有误');
            break;
        case 401:
            console.log('服务器认证失败');
            break;
        case 403:
            console.log('服务器拒绝访问');
            break;
        case 404:
            console.log('地址错误');
            break;
        case 500:
            console.log('服务器内部错误');
            break;
        case 502:
            console.log('服务器无响应');
            break;
        default:
            console.log('其他错误',info);
            break;
    }
}


const instance = axios.create({
  timeout: 5000,
})

instance.interceptors.request.use(
  config => {
    if (config.method === 'post') {
      config.data = queryString.stringify(config.data)
      config.headers['Content-Type'] = 'application/x-www-form-urlencoded'
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

instance.interceptors.response.use(
  response => (response.status >= 200 && response.status < 300)? response : Promise.reject(response),
  error => {
    if (error.response) {
        errorHandle(error.response.status,error.response.data);
    } else {
        console.log('其他错误',error.message);
    }
    return Promise.reject(error)
   }
)


export default instance