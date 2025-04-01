<template>
	<view>
		<u-table v-if="state.list.length">
			<u-tr>
				<u-th style="width: 20%;">日期</u-th>
				<u-th style="width: 20%;">心率</u-th>
				<u-th style="width: 20%;">血氧</u-th>
				<u-th style="width: 20%;">体温</u-th>
				<u-th style="width: 20%;">状态</u-th>
			</u-tr>
			<u-tr v-for="(item, index) in state.list" :key="index">
				<u-td style="width: 20%;">{{ item.date || '' }}</u-td>
				<u-td style="width: 20%;">{{ item.minHeart || '' }}/{{ item.maxHeart || '' }}</u-td>
				<u-td style="width: 20%;">{{ item.minSpo2 || '' }}/{{ item.maxSpo2 || '' }}(%)</u-td>
				<u-td style="width: 20%;">{{ item.minTem || '' }}/{{ item.maxTem || '' }}(℃)</u-td>
				<u-td style="width: 20%;">{{ Number(item.fallStatus) ? '摔倒' : '正常' }}</u-td>
			</u-tr>
		</u-table>
		<view class="my-empty">
			<u-empty v-if="state.list.length == 0" mode="list" text="暂无数据"></u-empty>
		</view>
	</view>
</template>

<script>
import { post } from '../../../util/request';

export default {
	data() {
		return {
			state: {
				list: []
			}
		};
	},
	mounted() {
		this.getList();
	},
	methods: {
		getList() {
			let param = {
				accounts: [uni.getStorageSync('account')]
			};
			post('/elder/data/find/accounts', param).then(res => {
				this.state.list = res.data;
			});
		}
	}
};
</script>

<style lang="scss" scoped>
.my-empty {
	width: 100%;
	height: 100%;
	margin-top: 50%;
}
</style>
