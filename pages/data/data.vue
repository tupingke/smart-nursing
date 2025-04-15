<template>
	<view>
		<view v-if="state.isLogin" class="my-data">
			<view class="my-card" v-for="(item, key) in state.form" :key="key" @click="toInfo">
				<u-image :src="item.icon" :alt="item.title" width="100rpx" height="100rpx"></u-image>
				<view class="my-card-content">
					<u-alert-tips :type="item.status ? 'error' : 'primary'" :title="item.title"></u-alert-tips>
					<view class="my-card-info" style="color:#cb2d01" v-if="item.status">
						异常
					</view>
					<view class="my-card-info" style="color:#fff" v-else>
						{{ item.info }}
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
import { subscribeData, getLatestData } from '../../util/link';
import { onShow } from "@dcloudio/uni-app";

export default {
	data() {
		return {
			state: {
				isLogin: uni.getStorageSync("isLogin") || false,
				form: {
					people: {
						icon: '/static/images/old.svg',
						title: '姓名：' + (uni.getStorageSync("user").associatedOld || '--'),
						status: 0,
						info: "房间：" + (uni.getStorageSync("user").elderRoom || '--'),
					},
					tem: {
						icon: '/static/images/temp.svg',
						title: '温度',
						status: 0,
						info: '--'
					},
					heart: {
						icon: '/static/images/heart.svg',
						title: '心率',
						status: 0,
						info: '--'
					},
					spo2: {
						icon: '/static/images/spo2.svg',
						title: '血氧',
						status: 0,
						info: '--'
					},
					fall: {
						icon: '/static/images/fall.svg',
						title: '状态',
						status: 0,
						info: '--'
					}
				}
			}
		};
	},
	onShow() {
		this.state.isLogin = uni.getStorageSync("isLogin");
		let params = uni.getStorageSync("deviceParams");
		this.state.form.heart.info = params?.heart || '--';
		this.state.form.spo2.info = params?.spo2 || '--';
		this.state.form.tem.info = params?.tem || '--';
		this.state.form.fall.info = params?.fall_statu ? '异常' : '正常';
		if (!this.state.isLogin) {
			uni.showToast({
				title: '请先登录',
				icon: 'error',
				duration: 2000,
				success: () => {
					setTimeout(() => {
						uni.redirectTo({
							url: '/pages/login/login'
						});
					}, 1000);
				}
			});
		}
	},
	created() {
		this.state.isLogin = uni.getStorageSync("isLogin");
		let params = uni.getStorageSync("deviceParams");
		this.state.form.heart.info = params?.heart ?? '--';
		this.state.form.spo2.info = params?.spo2 ?? '--';
		this.state.form.tem.info = params?.tem ?? '--';
		this.state.form.fall.info = params?.fall_statu ? '异常' : '正常';
		// 订阅 MQTT 数据更新
		subscribeData(() => {
			const latestData = getLatestData();
			// console.log("MQTT 数据更新:", latestData);
			if (latestData) {
				this.state.form.heart.info = latestData?.heart ?? '--';
				this.state.form.spo2.info = latestData?.spo2 ?? '--';
				this.state.form.tem.info = latestData?.tem ?? '--';
				this.state.form.fall.info = latestData?.fall_statu ? '异常' : '正常';
			}
		});

		// 立即获取一次最新数据
		const latestData = getLatestData();
		if (latestData) {
			this.state.form.heart.info = latestData?.heart ?? '--';
			this.state.form.spo2.info = latestData?.sp02 ?? '--';
			this.state.form.tem.info = latestData?.tem ?? '--';
			this.state.form.fall.info = latestData?.fall_status ? '异常' : '正常';
		}
	},
	methods: {
		toLogin() {
			uni.redirectTo({
				url: '/pages/login/login'
			});
		},
		toInfo() {
			uni.navigateTo({
				url: '/pages/data/info/info'
			});
		}
	}
};
</script>

<style lang="scss" scoped>
.my-data {
	width: 100%;
	height: 100vh;
	background: linear-gradient(to bottom, #97c7e5, #b6faff);
	display: flex;
	flex-direction: column;
	justify-content: space-around;
	align-items: center;
}

.my-card {
	margin-bottom: 34rpx;
	width: 500rpx;
	height: 200rpx;
	border-radius: 36rpx;
	background: linear-gradient(to right, #2193b0, #6dd5ed);
	display: flex;
	justify-content: space-around;
	align-items: center;

	.my-card-content {
		height: 80%;
		display: flex;
		flex-direction: column;
		justify-content: space-around;
	}

	.my-card-info {
		font-size: 48rpx;
	}
}
</style>
