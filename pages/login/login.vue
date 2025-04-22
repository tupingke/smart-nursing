<template>
  <div class="login-page">
    <div class="login-title">智慧养老院监测系统</div>
    <div class="my-login">
      <u-form :model="form" ref="form1">
        <u-form-item label="账号" prop="account">
          <div style="border-bottom: 1px solid #2dc4d0;">
            <u-input v-model="form.account" />
          </div>
        </u-form-item>
        <u-form-item label="密码" prop="password">
          <div style="border-bottom: 1px solid #2dc4d0;">
            <u-input v-model="form.password" type="password" :password-icon="true" />
          </div>
        </u-form-item>
      </u-form>
      <button @click="submit" style="margin-top: 36rpx;width: 400rpx;">登录</button>
    </div>
  </div>
</template>

<script>
import { post } from '../../util/request';
import { connectMQTT, subscribeData, getLatestData } from '../../util/link';
import wsService from '../../util/wsService';
export default {
  data() {
    return {
      form1: null,
      form: {
        account: '',
        password: ''
      },
      rules: {
        account: [
          { required: true, message: '请输入账号', trigger: ['change', 'blur'] }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: ['change', 'blur'] }
        ]
      }
    };
  },
  mounted() {
    this.$refs.form1.setRules(this.rules);
  },
  methods: {
    submit() {
      if (this.form.account && this.form.password) {
        post('/sys/family/login', this.form)
          .then(res => {
            if (res.message === 'success') {
              uni.showToast({
                title: '登录成功',
                icon: 'success',
                duration: 2000
              });
              const url = 'ws://8.148.71.63:8081/ws';
              uni.switchTab({ url: '/pages/home/home' });
              uni.setStorageSync('user', res.data);
              uni.setStorageSync('account', res.data.account);
              this.getDevice(res.data.account);
              wsService.connectWebSocket(url)
                .then((result) => {
                  console.log('WebSocket连接结果：', result);
                  this.connectionStatus = result ? '连接成功' : '连接失败';
                })
                .catch(() => {
                  this.connectionStatus = '连接错误';
                });

              uni.setStorageSync('isLogin', true);
            } else {
              uni.showToast({
                title: '账号或密码错误',
                icon: 'error',
                duration: 2000
              });
            }
          })
          .catch(err => {
            uni.showToast({
              title: '登录失败',
              icon: 'error',
              duration: 2000
            });
          });
      } else {
        uni.showToast({
          title: '请输入账号和密码',
          icon: 'none',
          duration: 2000
        });
      }
    },

    // 获取设备信息
    getDevice(account) {
      post('/sys/device/find-by-account', { account })
        .then(res => {
          if (res.code == 200 && res.message == "success") {
            uni.setStorageSync("device", res.data[0]);
            // this.state.device = res.data[0];
            connectMQTT()
              .then(() => {
                console.log("MQTT 连接成功");
                // this.state.latestMQTTData = getLatestData();
                // console.log("最新数据:", this.state.latestMQTTData);
              })
              .catch((err) => {
                console.error("MQTT 连接失败:", err);
              });
          }
        })
        .catch(err => {
          console.error(err);
        });
    },
  }
};
</script>

<style lang="scss" scoped>
.login-page {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: url('../../static/images/loginBg.png');
}

.my-login {
  width: 90%;
  height: 100%;
  padding: 36rpx;
}

.login-title {
  margin-top: 100rpx;
  font-size: 64rpx;
  font-weight: 600;
  color: #000;
  margin-bottom: 48rpx;
}
</style>
