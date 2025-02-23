import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { decryptToken, useAuthority } from '@/util/authority';

export const ProtectedRouteAdmin = ({ children }) => {

    const authority = useAuthority();

    if (authority === null) {
        return <div>加载中...</div>;
    }

    return authority ? children : <Navigate to="*" replace />;
};

export const ProtectedRoute = ({ children }) => {

    const [authority, setAuthority] = useState(null);

    useEffect(() => {
        const storedToken = localStorage.getItem('authority');
        const decryptedAuthority = decryptToken(storedToken, 'authority');
        if (decryptedAuthority) {
            setAuthority(true);
        } else {
            console.error('Token 解密失败或无效');
            setAuthority(false);
        }
    }, []);


    if (authority === null) {
        return <div>加载中...</div>;
    }

    return authority ? children : <Navigate to="*" replace />;
};
