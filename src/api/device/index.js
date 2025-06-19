import { get, post, put, del } from '../../util/http';

// 绑定设备
export const bindDevice = (data) => {
    return post(`/sys/device`, data);
};
// 修改设备绑定
export const putDevice = (data) => {
    return put(`/sys/device`, data);
};

// 绑定设备
export const bindWebDevice = (data) => {
    return post(`/sys/device_web`, data);
};
// 修改设备绑定
export const putWebDevice = (data) => {
    return put(`/sys/device_web`, data);
};
// 获取设备信息
export const getDeviceInfo = () => {
    return get(`/sys/device`, null);
};
// 获取设备信息
export const getWebDeviceInfo = () => {
    return get(`/sys/device_web`, null);
};

// 获取设备信息
export const getDeviceDetail = (data) => {
    return post(`/sys/device/find-by-account`, data);
};

// 获取设备信息
export const getWebDeviceDetail = (data) => {
    return post(`/sys/device_web/find-by-account`, data);
};

// 删除设备信息
export const delDevice = (id) => {
    return del(`/sys/device/${id}`);
};