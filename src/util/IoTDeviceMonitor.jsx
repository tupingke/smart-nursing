// import React, { useState, useEffect } from 'react';
// import mqtt from 'mqtt';

// const IoTDeviceMonitor = () => {
//   const [message, setMessage] = useState('连接mqtt');
//   const [mqttvalue, setMqttvalue] = useState('mqtt接收的值');
  
//   const options = {
//     connectTimeout: 4000, // 超时
//     clientId: 'k15zeWeY7Cm.mqtt_stm32|securemode=2', // id
//     username: 'mqtt_stm32&k15zeWeY7Cm', // 用户名
//     password: '12f02dc949cb5b6a176545be3d2f81a09b83f461bba568f2f121c0d22bbda2d3', // 密码
//     cleanSession: false,
//     keepAlive: 60, // 心跳值
//   };
  
//   let client;

//   // 登录后连接mqtt
//   const connectMqtt = () => {
//     client = mqtt.connect(
//       'ws://iot-06z00johgiehfhl.mqtt.iothub.aliyuncs.com', // 连接域名
//       options
//     );

//     client.on('connect', (e) => {
//       setMessage(`连接成功${e}`);
//       console.log('连接成功', e);
//       client.subscribe(
//         '/sys/k15zeWeY7Cm/mqtt_stm32/thing/service/propert/set', // 订阅的主题
//         { qos: 0 },
//         (error) => {
//           if (error) {
//             console.log(error);
//           }
//         }
//       );
//     });

//     client.on('error', (error) => {
//       console.log('连接出错', error);
//     });

//     client.on('message', (topic, message) => {
//       setMqttvalue(message.toString());
//       console.log(`接收${topic}消息:${message.toString()}`);
//     });
//   };

//   // 断开mqtt连接
//   const disconnectMqtt = () => {
//     client.end();
//     console.log('断开');
//   };

//   // 在页面加载时连接
//   useEffect(() => {
//     // 登录成功后执行连接mqtt的操作
//     connectMqtt();

//     // 清理函数，页面卸载时断开连接
//     return () => {
//       if (client) {
//         client.end();
//       }
//     };
//   }, []);

//   return (
//     <div>
//       <h1>{message}</h1>
//       <p>{mqttvalue}</p>
//       <button onClick={disconnectMqtt}>断开连接</button>
//     </div>
//   );
// };

// export default IoTDeviceMonitor;
