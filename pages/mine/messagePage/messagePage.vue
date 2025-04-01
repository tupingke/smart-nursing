<template>
	<view>
		<view class="message-page" v-if="form.length">
			<u-notice-bar :autoplay="true" :list="list"></u-notice-bar>
			<view class="my-content" v-for="(item, index) in form" :key="index">
				<view class="cotent-title">
					<span>{{ item.date }} </span>
					<span class="my-del" @tap="showDel(item)">删除</span>
				</view>
				<view class="content-info">
					<span>{{ item.requirement }}</span>
				</view>
			</view>
		</view>
		<view v-else class="my-empty">
			<u-empty mode="list" text="暂无数据"></u-empty>
		</view>
		<u-modal v-model="show" title="删除记录" content="确定删除该记录？" show-cancel-button="true" @confirm="deleteInfo"
			@cancel="show = false">
		</u-modal>
	</view>
</template>

<script>
import { del, get, post } from '../../../util/request';

export default {
	data() {
		return {
			show: false,
			delInfo: {},
			list: ["消息请注意查收!"],
			form: [],
			account: ''
		};
	},
	mounted() {
		let user = uni.getStorageSync("user");
		this.account = user.account;
		this.getList(user.account);
	},
	methods: {
		// 获取消息列表
		getList(account) {
			post("/sys/elder_msg/find", { accounts: [account] }).then(res => {
				if (res.message == 'success') {
					this.form = res.data;
				} else {
					uni.showToast({
						title: '获取信息失败',
						icon: 'none'
					});
				}
			}).catch(err => {
				uni.showToast({
					title: '获取信息失败',
					icon: 'none'
				});
			});
		},
		// 显示删除确认框
		showDel(item) {
			this.delInfo = item;
			this.show = true;
		},
		// 删除消息
		deleteInfo() {
			this.show = false;
			let id = this.delInfo.id;
			del(`/sys/elder_msg/${id}`, null).then(res => {
				if (res.message == "success") {
					uni.showToast({
						title: '删除成功',
						icon: 'success'
					});
					this.getList(this.account);
				}
			}).catch(err => {
				uni.showToast({
					title: '删除失败',
					icon: 'error'
				});
			});
		}
	}
};
</script>

<style lang="scss" scoped>
.my-empty {
	margin-top: 50%;
}

.message-page {
	width: 100%;
	height: 100%;
	display: flex;
	flex-direction: column;
	align-items: center;
	background-color: #fff;

	.my-content {
		width: 80%;
		margin-top: 30rpx;
		height: 240rpx;
		padding: 24rpx;
		display: flex;
		flex-direction: column;
		align-items: center;
		background-color: #f7f8ff;
		border-radius: 16rpx;
		margin-bottom: 48rpx;

		.cotent-title {
			width: 100%;
			height: 50rpx;
			display: flex;
			justify-content: space-between;
			margin-bottom: 10rpx;
			color: #6b7884;
			border-bottom: 1px solid #eee;

			.my-del {
				color: red;
			}
		}

		.content-info {
			width: 90%;
			max-height: 150rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			overflow-y: scroll;
		}
	}
}
</style>
