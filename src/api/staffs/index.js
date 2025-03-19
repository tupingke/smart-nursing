import { get, post, put, del } from '../../util/http';

// 查询所有员工
export const getStaffs = () => {
    return get(`/sys/staffs`, null);
};

// 根据id查询
export const getStaffInfo = (id) => {
    return get(`/sys/staffs/${id}`, null);
}

// 修改员工
export const putStaffInfo = (data) => {
    return put(`/sys/staffs`, data);
}

// 新增员工
export const postStaffInfo = (data) => {
    return post(`/sys/staffs`, data);
}

// 删除员工
export const delStaffInfo = (id) => {
    return del(`/sys/staffs/${id}`);
}
