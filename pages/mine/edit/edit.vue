<template>
	<view class="my-edit">
		<u-form :model="user" ref="form1">
			<u-form-item label="姓名" prop="member_name">
				<u-input v-model="user.memberName" :border="true" />
			</u-form-item>
			<u-form-item label="家属" prop="associated_old">
				<u-input v-model="user.associatedOld" disabled />
			</u-form-item>
			<u-form-item label="家属房间" prop="elder_room">
				<u-input v-model="user.elderRoom" disabled />
			</u-form-item>
			<u-form-item label="电话" prop="phone">
				<u-input v-model="user.phone" type="number" :border="true" />
			</u-form-item>
			<u-form-item label="家庭地址" prop="address">
				<u-input v-model="user.address" type="textarea" :border="true" />
			</u-form-item>
			<u-form-item label="密码" prop="password">
				<u-input v-model="user.password" type="password" :password-icon="true" :border="true" />
			</u-form-item>
		</u-form>
		<button @tap="submit" style="margin-top: 36rpx;width: 400rpx;">保存</button>
	</view>
</template>

<script>
import { put, post } from '../../../util/request';

export default {
	data() {
		return {
			user: {},
			elderData: {},
			rules: {
				phone: [{
					required: true,
					message: '请输入手机',
					trigger: ['change']
				}],
				password: [{
					required: true,
					message: '请输入密码',
					trigger: ['change', 'blur']
				}]
			}
		};
	},
	mounted() {
		this.user = uni.getStorageSync("user") || {};
		this.getElder(this.user.account)
		this.$nextTick(() => {
			this.$refs.form1.setRules(this.rules);
		});
	},
	methods: {
		getElder(account) {
			post('/sys/elder/find/account', { account }).then(res => {
				if (res.code == 200) {
					console.log("获取老人信息", res.data);
					this.elderData = res.data[0];
				}
			})
		},
		putElder(form) {
			put('/sys/elder', form).then(res => {
			});
		},
		submit() {
			put('/sys/family', this.user)
				.then(res => {
					if (res.code == 200) {
						uni.showToast({
							title: '修改成功',
							icon: 'success',
							duration: 2000
						});
						let form = {
							...this.elderData,
							address: this.user.address,
							familyName: this.user.associatedOld,
							familyPhone: this.user.phone,
						}
						this.putElder(form);
						uni.setStorageSync('user', res.data);
					} else {
						uni.showToast({
							title: '修改失败',
							icon: 'error',
							duration: 2000
						});
					}
				})
				.catch(err => {
					uni.showToast({
						title: '修改失败',
						icon: 'error',
						duration: 2000
					});
				});
		}
	}
};
</script>

<style lang="scss" scoped>
.my-edit {
	width: 90%;
	height: 100%;
	padding: 36rpx;
}
</style>
