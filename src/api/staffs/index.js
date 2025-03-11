import { get, post, put, del } from '../../util/http';

export const getStaffs=()=>{
    return get(`/sys/staffs`,null);
};

