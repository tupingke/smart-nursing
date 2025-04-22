import { get, post, put, del } from '../../util/http';

// 家属信息
export const getFamily = () => {
    return get(`/sys/family`, null);
};
// 家属信息【员工】
export const getStaffFamily = (data) => {
    return post(`/sys/family/find`, data);
};

// 修改家属信息
export const putFamily = (data) => {
    return put(`/sys/family`, data);
};

// 删除家属
export const delFamily = (id) => {
    return del(`/sys/family/${id}`);
};
