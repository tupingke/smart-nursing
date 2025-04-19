<template>
	<view class="home-page">
		<view class="top">
			<u-swiper :list="photoList" title="true" height="300"></u-swiper>
		</view>
		<view class="content">
			<view class="content-item" @tap="getLocationAndOpenMap">
				<view class="content-item-drec">
					<view style="font-size: 38rpx;color:#fff;font-weight: 600;">
						地址
					</view>
					<view style="font-size: 30rpx;color:#f5f5f5; font-weight: 600;margin-top: 5rpx;">
						重庆市巴南区南泉街道白鹤林16号
					</view>
				</view>
				<u-image class="content-item-img" width="100rpx" height="100rpx"
					src="/static/images/home-address.svg"></u-image>
			</view>

			<view class="content-item" @tap="copyPhone">
				<view class="content-item-drec">
					<view style="font-size: 38rpx;color:#fff;font-weight: 600;">
						电话
					</view>
					<view style="font-size: 30rpx;color:#f5f5f5; font-weight: 600;margin-top: 5rpx;">
						15588988889
					</view>
				</view>
				<u-image class="content-item-img" width="90rpx" height="90rpx"
					src="/static/images/home-phone.svg"></u-image>
			</view>
		</view>
		<view class="more">
			<u-read-more show-height="800" :toggle="true">
				<rich-text :nodes="content"></rich-text>
			</u-read-more>
		</view>
	</view>
</template>

<script>
import wsService from '../../util/wsService';
import { post } from '../../util/request';
import { onShow } from "@dcloudio/uni-app";
import { connectMQTT, subscribeData, getLatestData } from '../../util/link';
// import { createDevice } from '../../util/linkTest';

export default {
	data() {
		return {
			isLogin: false,
			state: {
				account: '',
				device: {},
			},
			latestMQTTData: {},
			connectionStatus: '',
			photoList: [
				{
					image: '/static/images/nurseBg.png',
					title: "智慧养老院 智能监测辅助"
				},
				{
					image: '/static/images/photo1.jpeg',
					title: "有我们 您放心"
				},
				{
					image: '/static/images/chii1.jpg',
					title: "丰富的活动"
				}
			],
			content: `<div>
						智慧养老院坐落于风景如画的巴南区南泉街道，四周绿意盎然，
						空气清新，为老人们提供了一个远离尘嚣、亲近自然的养老环境。
						同时，养老院地理位置优越，交通便利，无论是家人探访还是老人们外出就医、休闲，都十分便捷。
						智慧养老院的最大亮点在于其将现代科技深度融入养老服务中。
						通过物联网、大数据、人工智能等前沿技术，我们为老人们提供了全方位的健康管理与安全保障。
						我们深知每位老人们都有其独特的生活习惯和兴趣爱好，因此提供高度个性化的服务方案。
						从营养膳食的定制到兴趣小组的组织，
						从康复理疗的个性化设计到文化娱乐活动的丰富多样，我们力求让每一位老人们都能在这里找到属于自己的快乐和归属感。
						我们养老院承诺：
						定制膳食：根据老人们的身体状况和口味偏好，提供个性化的营养膳食方案。
						兴趣小组：组织书法、绘画、园艺、舞蹈等各类兴趣小组，让老人们在轻松愉快的氛围中享受晚年生活。
						智慧养老院不仅是一个居住的地方，更是一个充满爱与温暖的大家庭。
						我们定期举办各类社交活动，如节日庆典、手工艺制作、健康讲座等，
						鼓励老人们之间的相互交流与合作，促进邻里间的友谊，构建一个和谐、活跃的社区氛围。<br>
						下图为养老院图片:
						<img src="/static/images/image1.png"  />
					</div>`
		};
	},
	onShow() {
		let isLogin = uni.getStorageSync("isLogin");
		const url = 'ws://8.148.71.63:8081/ws';
		if (isLogin) {
		wsService.connectWebSocket(url)
			.then((result) => {
				console.log('WebSocket连接结果：', result);
				this.connectionStatus = result ? '连接成功' : '连接失败';
			})
			.catch(() => {
				this.connectionStatus = '连接错误';
			});
		}
	},
	mounted() {
		let isLogin = uni.getStorageSync("isLogin");
		const url = 'ws://8.148.71.63:8081/ws';
		if (isLogin) {
			let account = uni.getStorageSync("account");
			this.getDevice(account);
		}
	},
	watch: {
		// 监听 WebSocket 连接状态变化
		connectionStatus(newValue, oldValue) {
			console.log('WebSocket 连接状态变化：', newValue, oldValue);
		},
		state(newState, oldState) {
			console.log('设备信息变化：', newState, oldState);
		},
	},
	methods: {
		// 获取设备信息
		getDevice(account) {
			post('/sys/device/find-by-account', { account })
				.then(res => {
					if (res.code == 200 && res.message == "success") {
						uni.setStorageSync("device", res.data[0]);
						this.state.device = res.data[0];
						connectMQTT()
							.then(() => {
								console.log("MQTT 连接成功");
								this.state.latestMQTTData = getLatestData();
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

		// 复制电话
		copyPhone() {
			uni.setClipboardData({
				data: '15588988889',
				success: () => {
					uni.showToast({
						title: '复制成功',
						icon: 'success'
					});
				},
				fail: (err) => {
					console.error('复制失败:', err);
					uni.showToast({
						title: '复制失败',
						icon: 'none'
					});
				}
			});
		},

		// 获取位置并跳转地图
		getLocationAndOpenMap() {
			uni.getLocation({
				type: 'gcj02',
				success: () => {
					uni.openLocation({
						latitude: 29.421836,
						longitude: 106.595295,
						name: '重庆市巴南区南泉街道白鹤林16号',
						address: '重庆市巴南区南泉街道白鹤林16号',
						scale: 18
					});
					uni.showToast({
						title: '地图已打开',
						icon: 'success'
					});
				},
				fail: (err) => {
					console.error('定位失败:', err);
					uni.showToast({
						title: '获取位置失败，请检查权限和GPS',
						icon: 'none'
					});
				}
			});
		}
	}
};
</script>

<style lang="scss" scoped>
.home-page {
	width: 98%;
	height: 100vh;
	padding: 20rpx;
	background-color: #f8f8f8;

	.content {
		width: 100%;
		height: 200rpx;
		background-color: #fff;
		display: flex;
		justify-content: space-around;
		align-items: center;

		.content-item {
			padding: 15rpx;
			background: linear-gradient(to right, #54abe4, #0589d5);
			border-radius: 20rpx;
			width: 300rpx;
			height: 150rpx;
			position: relative;

			.content-item-drec {
				z-index: 999;
				position: relative;
			}

			.content-item-img {
				position: absolute;
				top: 30rpx;
				left: 199rpx;
				z-index: 0;
			}
		}
	}

	.more {
		margin-top: 40rpx;
		width: 100%;
		background-color: #fff;
	}
}
</style>
