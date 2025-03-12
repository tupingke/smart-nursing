import { get, post, put, del } from '../../util/http';

// 家属信息
export const getFamily = () => {
    return get(`/sys/family`, null);
};

// 修改家属信息
export const putFamily = (data) => {
    return put(`/sys/family`, data);
};
