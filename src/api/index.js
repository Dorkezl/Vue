import axios from '../utilis/request'
import path from './path'


const api = {
    // 完整地址
    getBaidu: () => {
        return axios.get(path.baseUrl + path.baidu)
    }
}

export default api