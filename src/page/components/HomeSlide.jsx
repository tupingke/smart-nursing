import React, { useState, useEffect } from 'react';
import photo2 from '@/assets/images/young-chii.jpg';
import photo1 from '@/assets/images/nurseBg.png';
import photo3 from '@/assets/images/chii1.jpg';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';

const images = [
    photo1,
    photo2,
    photo3
];

function HomePhotoSlide() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
            handleNext();
        }, 8000);

        return () => clearInterval(intervalId);
    }, []);

    const handlePrev = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
    };

    const handleNext = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    };

    return (
        <div className='w-full p-6 flex items-center justify-between'>
            {/* <div onClick={handlePrev}
                className='w-[50px] h-[100px] 
                flex justify-center items-center 
                hover:bg-[#fff] hover:bg-opacity-15 rounded-md cursor-pointer'>
                <LeftOutlined className='text-[50px] text-[#666666]' />
            </div> */}
            <div
                className='w-[100%] h-[400px] relative'
                style={{ overflow: 'hidden' }}
            >
                <div
                    className='absolute inset-0 w-full h-full'
                    style={{
                        backgroundImage: `url(${images[currentIndex]})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        filter: 'blur(40px)',
                        zIndex: 1,
                    }}>
                </div>

                <img
                    src={images[currentIndex]}
                    style={{ width: '100%', height: '100%' }}
                    className='w-full h-full object-contain relative z-10' />
            </div>
            {/* <div onClick={handleNext}
                className='w-[50px] h-[100px] 
                flex justify-center items-center 
                hover:bg-[#fff] hover:bg-opacity-15 rounded-md cursor-pointer'>
                <RightOutlined className='text-[50px] text-[#666666]' />
            </div> */}
        </div>
    );
};


export { HomePhotoSlide };