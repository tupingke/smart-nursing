const BASE_URL = 'http://8.148.71.63:8081';

const request = (url, method, data) => {
    return new Promise((resolve, reject) => {
        uni.request({
            url: BASE_URL + url,
            method,
            data,
            header: {
                'Content-Type': 'application/json' 
            },
            success: res => {
                resolve(res.data);
            },
            fail: err => {
                reject(err);
            }
        });
    });
}

// GET 请求
export const get = (url, data) => {
    return request(url, 'GET', data);
}

// POST 请求
export const post = (url, data) => {
    return request(url, 'POST', data);
}

// PUT 请求
export const put = (url, data) => {
    return request(url, 'PUT', data);
}

// DELETE 请求
export const del = (url, data) => {
    return request(url, 'DELETE', data);
}
