<template>
	<view class="my-mine">
		<view class="my-mime-top">
			<view>
				<view class="my-avatar">
					{{ user.memberName ? user.memberName[0] : '请登录' }}
				</view>
			</view>
			<view class="my-mine-top-content">
				<view class="my-mime-name" @tap="toLogin" v-if="!user.memberName">
					点击登录
				</view>
				<view class="my-mime-name" v-else>
					{{ user.memberName }}
				</view>
				<view class="my-mime-phone" v-if="user.phone">
					{{ user.phone }}
				</view>
			</view>
		</view>
		<view class="my-mine-content">
			<view v-if="isLogin">
				<view class="my-mine-menu" @tap="edit">
					<view>
						<u-icon name="edit-pen"></u-icon>&nbsp;&nbsp;
						个人信息
					</view>
					<u-icon name="arrow-right"></u-icon>
				</view>
				<view class="my-mine-divider"></view>
			</view>
			<view>
				<view class="my-mine-menu" @tap="about">
					<view>
						<u-icon name="info-circle"></u-icon>&nbsp;&nbsp;
						关于我们
					</view>
					<u-icon name="arrow-right"></u-icon>
				</view>
				<view class="my-mine-divider"></view>
			</view>
			<view v-if="isLogin">
				<view class="my-mine-menu" @tap="toMessage">
					<view>
						<u-icon name="email"></u-icon>&nbsp;&nbsp;
						需求留言
					</view>
					<u-icon name="arrow-right"></u-icon>
				</view>
				<view class="my-mine-divider"></view>
			</view>
			<view v-if="isLogin">
				<view class="my-mine-menu" @tap="logout">
					<view>
						<u-icon name="close"></u-icon>&nbsp;&nbsp;
						退出登录
					</view>
					<u-icon name="arrow-right"></u-icon>
				</view>
				<view class="my-mine-divider"></view>
			</view>
		</view>
	</view>
</template>
<script>
import { post } from '../../util/request';
import { disconnectMQTT } from '../../util/link';
export default {
	data() {
		return {
			isLogin: false,
			user: {
				memberName: '',
				phone: ''
			},
		};
	},
	created() {
		this.isLogin = uni.getStorageSync("isLogin");
		this.user = uni.getStorageSync("user");
	},
	onShow() {
		this.isLogin = uni.getStorageSync("isLogin");
		this.user = uni.getStorageSync("user");
	},
	methods: {
		edit() {
			let isLogin = uni.getStorageSync("isLogin");
			if (!isLogin) {
				uni.reLaunch({
					url: '/pages/login/login'
				});
			} else {
				uni.navigateTo({
					url: '/pages/mine/edit/edit'
				});
			}
		},
		toLogin() {
			uni.redirectTo({
				url: '/pages/login/login'
			});
		},
		about() {
			uni.navigateTo({
				url: '/pages/mine/about/about'
			});
		},
		toMessage() {
			uni.navigateTo({
				url: '/pages/mine/messagePage/messagePage'
			});
		},
		logout() {
			post('/sys/family/logout', { account: this.user.account }).then(res => {
				if (res.message == 'success') {
					disconnectMQTT();
					uni.redirectTo({
						url: '/pages/login/login'
					});
					uni.clearStorageSync();
				}
			})
		}
	}
};
</script>
<style lang="scss" scoped>
.my-avatar {
	width: 150rpx;
	height: 150rpx;
	border-radius: 50%;
	background-color: #fff;
	font-size: 48rpx;
	text-align: center;
	line-height: 150rpx;
	color: #6e35ae;
}

.my-mine {
	width: 100%;
	height: 100%;
	background-color: #f5f5f5;

	.my-mime-top {
		width: 100%;
		height: 350rpx;
		padding: 48rpx;
		display: flex;
		justify-content: flex-start;
		align-items: center;
		background: url('../../static/images/loginBg.png');
	}

	.my-mine-top-content {
		margin-left: 36rpx;

		.my-mime-name {
			font-size: 48rpx;
			color: #6e35ae;
		}

		.my-mime-phone {
			font-size: 36rpx;
			color: #6e35ae;
		}
	}

	.my-mine-content {
		margin-top: 24rpx;
		display: flex;
		flex-direction: column;
		background-color: #fff;

		.my-mine-divider {
			width: 100%;
			height: 4rpx;
			background: #f5f5f6;
		}

		.my-mine-menu {
			width: 100%;
			padding: 36rpx;
			height: 120rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
		}
	}
}
</style>