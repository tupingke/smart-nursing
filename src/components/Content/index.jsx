import { React, useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Breadcrumb } from 'antd';
import { useMatches } from 'react-router-dom';

export default function Content() {

    const matches = useMatches();

    const [breadcrumb, setBreadcrumb] = useState([
        { title: '首页' },
    ]);
    useEffect(() => {
        const breadcrumbItems = matches
            .map(item => {
                if (item.data && item.data.title) {
                    return { title: item.data.title };
                }
            })
            .filter(item => item !== undefined);

        setBreadcrumb(breadcrumbItems);
    }, [matches]);

    return (
        <div className='w-full'>
            <Breadcrumb
                separator=">"
                items={breadcrumb}
                className='h-[30px] mb-4 border-b bottom-1'
            />
            <Outlet></Outlet>
        </div>
    )
}
