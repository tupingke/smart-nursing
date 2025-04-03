import React, { useState, useEffect } from 'react';
import { DatePicker, message } from 'antd';
import * as echarts from 'echarts';
import { LeftCircleTwoTone } from '@ant-design/icons';
import { getStaffElderData } from '@/api/elder';
import { useLocation } from 'react-router-dom';
import { timestampToTime } from '@/util/timestampToTime';
import dayjs from 'dayjs';
export default function ElderData() {
  const location = useLocation();
  const [selectedDate, setSelectedDate] = useState(dayjs().format('YYYY-MM-DD'));
  const [data, setData] = useState([]);
  const [list, setList] = useState([]);
  const [echartsData, setEchartsData] = useState();

  const getData = async (account) => {
    try {
      const res = await getStaffElderData({ accounts: [account] });
      if (res.code == 200 && res.message == 'success') {
        let list = res.data.map(item => {
          return {
            ...item,
            selectData: timestampToTime(Number(item.date)).split(' ')[0],
            date: timestampToTime(Number(item.date)).split(' ')[1],
            key: item.id
          }
        });
        console.log(list);
        let data1 = list.filter(item => item.selectData == selectedDate);
        console.log(data1);
        let dateList = data1.map(item => item.date);
        let heartList = data1.map(item => item.heart);
        let spo2List = data1.map(item => item.spo2);
        let temList = data1.map(item => item.tem);
        let option = {
          title: `${new URLSearchParams(location.search).get('name')} 统计数据`,
          dateList, heartList, spo2List, temList
        }
        setEchartsData(option);
        setList(list);
        setData(data1);
        console.log(option);
      }
    } catch (error) {
      console.error(error);
      message.error('获取数据失败');
    }
  };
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
        text: echartsData?.title,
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
        data: echartsData?.dateList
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
          data: echartsData?.heartList
        },
        {
          name: '体温',
          type: 'line',
          data: echartsData?.temList
        },
        {
          name: '血氧',
          type: 'line',
          data: echartsData?.spo2List
        },

      ]
    };

    option && myChart.setOption(option);
  };

  useEffect(() => {
    const account = new URLSearchParams(location.search).get('account');
    getEcharts();
    getData(account);
  }, []);

  const handleSearch = (e) => {
    setSelectedDate(dayjs(e).format('YYYY-MM-DD'));
    let data1 = list.filter(item => item.selectData == dayjs(e).format('YYYY-MM-DD'));
    let dateList = data1.map(item => item.date);
    let heartList = data1.map(item => item.heart);
    let spo2List = data1.map(item => item.spo2);
    let temList = data1.map(item => item.tem);
    let option = {
      title: `${new URLSearchParams(location.search).get('name')} 统计数据`,
      dateList, heartList, spo2List, temList
    }
    setEchartsData(option);
    setData(data1);
  }

  useEffect(() => {
    getEcharts();
  }, [echartsData]);

  return (
    <div className='w-full'>
      <div
        className='w-[60px] flex justify-start items-center cursor-pointer'
        onClick={() => { window.history.back() }}>
        <LeftCircleTwoTone className='text-[18px] mr-2' />
        <span className='text-[#8dbeff] text-[16px] border-b border-[#8dbeff]'>返回</span>
      </div>
      <div className='w-full mt-[20px]'>
        <DatePicker onChange={handleSearch}
          className='w-[200px] mb-4'
          format={'YYYY-MM-DD'}
          defaultValue={dayjs(selectedDate, 'YYYY-MM-DD')}
        />
        <div id='main' className='w-full h-[400px]'></div>
      </div>
    </div>
  )
}
