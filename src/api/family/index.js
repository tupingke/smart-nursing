import { get, post, put, del } from '../../util/http';

// 家属信息
export const getFamily = () => {
    return get(`/sys/family`, null);
};
