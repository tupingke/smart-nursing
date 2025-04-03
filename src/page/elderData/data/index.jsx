import React, { useState, useEffect } from 'react';
import { Form, Button, Input, Select, message } from 'antd';
import * as echarts from 'echarts';
import { LeftCircleTwoTone } from '@ant-design/icons';
export default function ElderData() {

  const getEcharts = () => {
    var chartDom = document.getElementById('main');
    var myChart = echarts.init(chartDom);
    var option;

    option = {
      dataZoom: [{
        type: 'slider',
        startValue: 0,
        endValue: 10,
        height: 4,
        showDetail: false,
        zoomLock: true,
        moveOnMouseMove: true,
        zoomOnMouseWheel: true,
      }],
      title: {
        text: '统计数据'
      },
      tooltip: {
        trigger: 'axis'
      },
      legend: {
        data: ['心率', '血氧', '体温']
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      toolbox: {
        feature: {
          saveAsImage: {}
        }
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: ['11:55:02', '12:55:02', '13:55:02', '14:55:02', '15:55:02', '16:55:02', '17:55:02', '18:55:02']
      },
      yAxis: {
        type: 'value',
        min: 5,
        max: 150
      },
      series: [
        {
          name: '心率',
          type: 'line',
          color: '#FF0000',
          data: [98, 97, 98, 96, 90, 93, 91, 85]
        },
        {
          name: '体温',
          type: 'line',
          data: [37.5, 36.3, 36.7, 37, 36.9, 36.9, 36.9, 36.8]
        },
        {
          name: '血氧',
          type: 'line',
          data: [97, 98, 99, 96, 95, 95, 93, 94]
        },

      ]
    };

    option && myChart.setOption(option);
  };

  useEffect(() => {
    getEcharts();
  }, []);

  return (
    <div className='w-full'>
      <div
        className='w-[60px] flex justify-start items-center cursor-pointer'
        onClick={() => { window.history.back() }}>
        <LeftCircleTwoTone className='text-[18px] mr-2' />
        <span className='text-[#8dbeff] text-[16px] border-b border-[#8dbeff]'>返回</span>
      </div>
      <div className='w-full mt-[20px]'>
        <div id='main' className='w-full h-[400px]'></div>
      </div>
    </div>
  )
}
