import { get, post, put, del } from '../../util/http';

// 获取老人基本信息
export const getElderInfo=()=>{
    return get(`/sys/elder`,null);
};