import { get, post, put, del } from '../../util/http';

export const getStaffInfo=(id)=>{
    return get(`/sys/staffs/${id}`,null);
};

