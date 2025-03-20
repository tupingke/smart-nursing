import { get, post, put, del } from '../../util/http';

// 获取老人基本信息
export const getElderInfo = () => {
    return get(`/sys/elder`, null);
};

// 获取个人信息
export const getElderInfoByAccount = data => {
    return post(`/sys/elder/find/account`, data);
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

// 新增老人信息
export const postElderInfo = (data) => {
    return post(`/sys/elder`, data);
}

// 修改老人信息
export const putElderRequir = (data) => {
    return put(`/sys/elder`, data);
}

// 获取设备信息
export const getDeviceInfo = () => {
    return get(`/sys/device`, null);
};
// 获取设备信息【数组】
export const getDeviceDetail = (data) => {
    return post(`/sys/device/find-by-account`, data);
};

// 获取老人数据信息
export const getElderData = () => {
    return get(`/elder/data`, null);
};

// 删除老人信息
export const delElder = (id) => {
    return del(`/sys/elder/${id}`);
}

// 绑定设备
export const bindDevice = (data) => {
    return post(`/sys/device`, data);
};
// 修改设备绑定
export const putDevice = (data) => {
    return put(`/sys/device`, data);
};
