import CryptoJS from 'crypto-js';
import { useState, useEffect } from 'react';
export const decryptToken = (token, secretKey) => {
    try {
        const bytes = CryptoJS.AES.decrypt(token, secretKey);
        const decryptedStr = bytes.toString(CryptoJS.enc.Utf8);

        if (decryptedStr) {
            return decryptedStr;
        } else {
            console.error('Token 解密失败');
            return null;
        }
    } catch (error) {
        console.error('解密过程中出错:', error);
        return null;
    }
};

export const useAuthority = () => {
    const [authority, setAuthority] = useState(null);

    useEffect(() => {
        const fetchAuthority = async () => {
            const storedToken = localStorage.getItem('authority');
            if (!storedToken) {
                console.error(`未找到存储在 localStorage 中的 Token，键名`);
                setAuthority(false);
                return;
            }

            try {
                const decryptedAuthority = decryptToken(storedToken, 'authority');

                const hasAdmin = decryptedAuthority.includes('admin');
                setAuthority(hasAdmin);
            } catch (error) {
                console.error('解密 Token 失败:', error);
                setAuthority(false);
            }
        };

        fetchAuthority();
    }, []);

    return authority;
};
