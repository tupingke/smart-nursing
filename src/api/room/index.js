import { get, post, put, del } from '../../util/http';

// 获取房间信息
export const getRooms = () => {
    return get(`/sys/room`, null);
};

// 修改房间
export const putRoom = (data) => {
    return put(`/sys/room`, data);
};