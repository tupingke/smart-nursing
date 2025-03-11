import { get, post, put, del } from '../../util/http';

export const login=(data)=>{
    return post('/sys/staffs/login',data);
};
export const logout=(data)=>{
    return post('/sys/staffs/logout',data);
}

