import { get, post, put, del } from '../../util/http';

// 获取老人基本信息
export const getElderInfo = () => {
    return get(`/sys/elder`, null);
};

//获取老人需求信息
export const getElderRequir = () => {
    return get(`/sys/elder_msg`, null);
}

// 发布老人需求信息
export const postElderRequir = (data) => {
    return post(`/sys//sys/elder_msg`, data);
}