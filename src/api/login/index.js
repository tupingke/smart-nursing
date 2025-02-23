import { get, post, put, del } from '../../util/http';

export const login=(data)=>{
    return post('/sys/staffs/login',data);
};

