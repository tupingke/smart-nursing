import { get, post, put, del } from '../../util/http';

// 活动
export const getActivity = () => {
    return get(`/sys/activity`, null);
};
// 发布活动
export const postActivity = (data) => {
    return post(`/sys/activity`, data);
};
// 修改活动
export const putActivity = (data) => {
    return put(`/sys/activity`, data);
};
// 删除活动
export const delActivity = (id) => {
    return del(`/sys/activity/${id}`);
};