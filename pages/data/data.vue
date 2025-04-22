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
import { post } from '../../util/request';
import { timestampToTime } from '../../util/dateUtil';

export default {
	data() {
		return {
			state: {
				isFall: false,
				date: new Date()
					.toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\//g, '-'),
				isLogin: uni.getStorageSync("isLogin") || false,
				form: {
					people: {
						icon: '/static/images/old.svg',
						title: '姓名：',
						status: 0,
						info: "房间：",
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
		this.getList();
		this.state.isLogin = uni.getStorageSync("isLogin");
		let params = uni.getStorageSync("deviceParams");
		this.state.form.people.title = '姓名：' + (uni.getStorageSync("user").associatedOld || '--');
		this.state.form.people.info = '房间：' + (uni.getStorageSync("user").elderRoom || '--');

		this.state.form.heart.info = params?.heart || '--';
		this.state.form.spo2.info = params?.spo2 || '--';
		this.state.form.tem.info = params?.tem || '--';
		if (params?.fall_statu == 1) {
			this.state.isFall = true;
		}
		this.state.form.fall.info = this.state.isFall ? '存在异常' : '正常';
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
		this.state.form.people.title = '姓名：' + (uni.getStorageSync("user").associatedOld || '--');
		this.state.form.people.info = '房间：' + (uni.getStorageSync("user").elderRoom || '--');
		this.state.form.heart.info = params?.heart ?? '--';
		this.state.form.spo2.info = params?.spo2 ?? '--';
		this.state.form.tem.info = params?.tem ?? '--';
		

		// 订阅 MQTT 数据更新
		subscribeData(() => {
			const latestData = getLatestData();
			// console.log("MQTT 数据更新:", latestData);
			if (latestData) {
				this.state.form.heart.info = latestData?.heart==0?'--':latestData?.heart;
				this.state.form.spo2.info = latestData?.spo2 ==0?'--':latestData?.spo2;
				this.state.form.tem.info = latestData?.tem ?? '--';
				if (latestData?.fall_status == 1) {
					this.getList();
				}
			}
		});

		// 立即获取一次最新数据
		const latestData = getLatestData();
		if (latestData) {
			this.state.form.heart.info = latestData?.heart==0?'--':latestData?.heart;
			this.state.form.spo2.info = latestData?.spo2 ==0?'--':latestData?.spo2;
			this.state.form.tem.info = latestData?.tem ?? '--';
			if (latestData?.fall_status == 1) {
				this.getList();
			}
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
		},

		getList() {
			let param = {
				accounts: [uni.getStorageSync('account')]
			};
			post('/elder/data/find/accounts', param).then(res => {
				this.state.list = res.data.map(item => {
					return {
						...item,
						selectData: timestampToTime(Number(item.date)).split(' ')[0],
						date: timestampToTime(Number(item.date)).split(' ')[1]
					}
				});
				this.state.form.fall.info = this.state.list
					.filter(item => item.selectData == this.state.date).length ? '存在异常' : '正常';
			});
		},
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
