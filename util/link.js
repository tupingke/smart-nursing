import mqtt from './mqtt.js';
import { post } from './request.js';
const aliyunOpt = require('../util/aliyun/aliyun_connect.js');

let client = null;
let listeners = [];
let dataStore = {
    heart: null,
    tem: null,
    sp02: null,
    fall_status: null
};

let user = uni.getStorageSync("user");

const sendToDataBase = (data) => {
    let date = Date.parse(new Date());
    let form = {
        date: date,
        name: user.associatedOld,
        account: user.account,
        heart: data.heart,
        spo2: data.spo2,
        tem: data.tem,
        fallStatus: data.fall_statu
    }
    post('/elder/data', form)
}

// 触发所有监听回调
const notifyListeners = () => {
    listeners.forEach(callback => callback(dataStore));
};

// 订阅回调方法
export const subscribeData = (callback) => {
    if (typeof callback === 'function') {
        listeners.push(callback);
    }
};

// 连接 MQTT
export const connectMQTT = () => {
    return new Promise((resolve, reject) => {
        let deviceData = uni.getStorageSync("device");
        if (!deviceData) {
            return reject("设备信息不存在");
        }

        let aliyunInfo = {
            productKey: 'k15zeWeY7Cm',
            deviceName: deviceData.deviceName,
            deviceSecret: deviceData.deviceKey,
            regionId: 'cn-shanghai',
            // pubTopic: `/k15zeWeY7Cm/${deviceData.deviceName}/user/wxDUAN`,
            subTopic: `/k15zeWeY7Cm/${deviceData.deviceName}/user/get`,
        };

        let clientOpt = aliyunOpt.getAliyunIotMqttClient({
            productKey: aliyunInfo.productKey,
            deviceName: aliyunInfo.deviceName,
            deviceSecret: aliyunInfo.deviceSecret,
            regionId: aliyunInfo.regionId,
        });

        let host = `wxs://${clientOpt.host}`;
        let options = {
            protocolVersion: 4,
            clean: false,
            reconnectPeriod: 1000,
            connectTimeout: 30 * 1000,
            resubscribe: true,
            clientId: clientOpt.clientId,
            username: clientOpt.username,
            password: clientOpt.password,
        };

        client = mqtt.connect(host, options);

        client.on('connect', () => {
            console.log("MQTT 连接成功");
            client.subscribe(aliyunInfo.subTopic, (err) => {
                if (!err) {
                    console.log("订阅成功:");
                    console.log(aliyunInfo.subTopic);
                } else {
                    console.error("订阅失败:", err);
                }
            });
            resolve();
        });

        client.on("message", (topic, payload) => {
            // console.log("收到消息:", topic, payload);
            try {
                let data = JSON.parse(payload.toString());
                console.log("收到数据:", data);
                uni.setStorageSync("deviceParams", data);
                if (data && data.fall_statu) {
                    sendToDataBase(data)
                    console.log("监测到异常");
                    uni.showModal({
                        title: '检测到跌倒',
                        content: '检测到异常',
                        showCancel: false,
                        duration: 3000
                    });
                }
                dataStore = { ...dataStore, ...data }; // 更新数据
                notifyListeners();
            } catch (error) {
                console.error("解析 MQTT 消息失败:", error);
            }
        });

        client.on("error", (error) => console.error("MQTT 连接错误:", error));
        client.on("reconnect", () => console.log("MQTT 正在重连..."));
        client.on("offline", () => console.log("MQTT 已断开"));
    });
};

// 获取最新数据
// 断开 MQTT 连接
export const disconnectMQTT = () => {
    console.log("MQTT 已断开连接");
    if (client && client.connected) {
        client.end(true, () => {
            console.log("MQTT 已断开连接");
        });
    } else {
        console.log("MQTT 客户端未连接或已断开");
    }
};
export const getLatestData = () => dataStore;
