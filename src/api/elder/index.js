import { get, post, put, del } from '../../util/http';

// 获取老人基本信息
export const getElderInfo = () => {
    return get(`/sys/elder`, null);
};
// 获取老人基本信息【员工】
export const getElderInfoByAccounts = data => {
    return post(`/sys/elder/find/accounts`, data);
};


//获取老人需求信息
export const getElderRequir = () => {
    return get(`/sys/elder_msg`, null);
}

//获取老人需求信息【员工】
export const getElderRequirByAccount = (data) => {
    return post(`/sys/elder_msg/find`, data);
}

// 发布老人需求信息
export const postElderRequir = (data) => {
    return post(`/sys/elder_msg`, data);
}

// 删除老人需求
export const delElderRequir = (id) => {
    return del(`/sys/elder_msg/${id}`);
}