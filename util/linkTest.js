const iot = require('./dist/alibabacloud-iot-device-sdk');
// import iot from './dist/alibabacloud-iot-device-sdk';

export function createDevice({
    productKey='k15zeWeY7Cm',
    deviceName,
    deviceSecret,
    instanceId = 'iot-06z00johgiehfhl',
    region = 'cn-shanghai' }) {
    
    const brokerUrl = instanceId
        ? `wss://${instanceId}.mqtt.iothub.aliyuncs.com:443`
        : `wss://${productKey}.iot-as-mqtt.${region}.aliyuncs.com:443`;

    const device = iot.device({
        productKey,
        deviceName,
        deviceSecret,
        brokerUrl,
        tls: true,
    });

    // 用来保存接收到的设备数据
    let deviceData = null;

    // 消息处理器
    const messageHandler = (topic, payload) => {
        console.log('Received message:', topic, payload.toString());
        
        // 如果收到特定主题的数据，则保存
        if (topic === `/k15zeWeY7Cm/${deviceName}/user/get`) {
            deviceData = JSON.parse(payload.toString()); // 假设数据是JSON格式
            console.log('Device Data:', deviceData);
        }
    };

    // 错误处理器
    const errorHandler = (error) => {
        console.error('Connection error:', error);
    };

    // 连接成功后的订阅
    const handleConnect = () => {
        device.subscribe(`/k15zeWeY7Cm/${deviceName}/user/get`);
    };

    // 连接设备并处理事件
    const connectDevice = () => {
        device.on('connect', handleConnect);
        device.on('message', messageHandler);
        device.on('error', errorHandler);
    };

    // 关闭设备连接
    const closeDevice = () => {
        device.end();
        console.log('Connection closed');
    };

    // 发布消息
    const publishMessage = () => {
        const payload = { params: '我叫web' };
        device.publish(`/k15zeWeY7Cm/${deviceName}/user/update`, JSON.stringify(payload));
    };

    // 获取设备数据
    const getDeviceData = () => {
        return deviceData;
    };

    // 方法定义
    const cli = (e) => {
        e.stopPropagation(); // 防止事件冒泡
        if (e.target.checked) {
            get();
        } else {
            closeDevice();
        }
    };

    const get = () => {
        // 已在 connect 事件中订阅，此处可添加其他逻辑
        console.log('Subscribed to topic');
    };

    // 返回所需的方法
    return {
        connectDevice,
        closeDevice,
        publishMessage,
        cli,
        get,
        getDeviceData // 允许获取设备数据
    };
}
