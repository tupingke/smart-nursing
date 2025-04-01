// WebSocket 实例
let socket = null;
let socketOpen = false;  // WebSocket 是否连接成功
let socketMsg = '';      // 接收到的消息

let account = uni.getStorageSync("account");

// 连接 WebSocket
const connectWebSocket = (url) => {
  return new Promise((resolve, reject) => {
    if (!socket) {
      console.log('尝试连接 WebSocket:', url);

      socket = uni.connectSocket({
        url: url,  // WebSocket 服务器地址
        success: () => console.log('connectSocket API 调用成功'),
        fail: (err) => console.error('connectSocket API 调用失败:', err)
      });

      // 监听 WebSocket 连接成功
      socket.onOpen(() => {
        console.log('WebSocket 连接已打开');
        socketOpen = true;
        resolve(true);  // 连接成功
      });

      // 监听 WebSocket 消息
      socket.onMessage((event) => {
        try {
          const data = JSON.parse(event.data);

          if (data.account === account) {
            // 匹配当前账户，弹出提示
            uni.showModal({
              title: '新消息',
              content: '你有一条新需求留言',
              showCancel: false,
            });
          }

          socketMsg = event.data;
          console.log('收到 WebSocket 消息:', socketMsg);
        } catch (error) {
          console.error('解析 WebSocket 消息失败:', error);
        }
      });

      // 监听 WebSocket 连接关闭
      socket.onClose(() => {
        console.log('WebSocket 连接已关闭');
        socketOpen = false;
        socket = null;  // 清空 socket 实例，确保下次可以重新连接
        resolve(false);
      });

      // 监听 WebSocket 连接错误
      socket.onError((error) => {
        console.error('WebSocket 连接错误:', error);
        reject(false);
      });
    }
  });
};

// 发送消息到 WebSocket 服务器
const sendMessage = (message) => {
  if (socket && socketOpen) {
    socket.send({
      data: JSON.stringify(message),
    });
  } else {
    console.warn('WebSocket 未连接，无法发送消息');
  }
};

// 关闭 WebSocket 连接
const closeWebSocket = () => {
  if (socket) {
    socket.close();
  }
};

// 导出模块
export default {
  connectWebSocket,
  sendMessage,
  closeWebSocket
};
