<template>
	<view class="my-info">
		<view class="my-search">
			<u-search placeholder="请选择日期" v-model="state.date" @focus="state.show = true"
				:show-action="false"></u-search>
		</view>
		<u-table v-if="state.searchList.length" class="my-table">
			<u-tr>
				<u-th style="width: 20%;">日期</u-th>
				<u-th style="width: 20%;">心率</u-th>
				<u-th style="width: 20%;">血氧</u-th>
				<u-th style="width: 20%;">体温</u-th>
				<u-th style="width: 20%;">状态</u-th>
			</u-tr>
			<u-tr v-for="(item, index) in state.searchList" :key="index">
				<u-td style="width: 20%;">{{ item.date || '' }}</u-td>
				<u-td style="width: 20%;">{{ item.heart || '' }}</u-td>
				<u-td style="width: 20%;">{{ item.spo2 || '' }}(%)</u-td>
				<u-td style="width: 20%;">{{ item.tem || '' }}(℃)</u-td>
				<u-td style="width: 20%;">{{ Number(item.fallStatus) ? '摔倒' : '正常' }}</u-td>
			</u-tr>
		</u-table>
		<view class="my-empty">
			<u-empty v-if="state.searchList.length == 0" mode="list" text="暂无数据"></u-empty>
		</view>
		<u-calendar v-model="state.show" mode="date" @change="e => search(e)"></u-calendar>
	</view>
</template>

<script>
import { post } from '../../../util/request';
import { timestampToTime } from '../../../util/dateUtil';

export default {
	data() {
		return {
			state: {
				list: [],
				searchList: [],
				show: false,
				date: new Date()
					.toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\//g, '-')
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
				this.state.list = res.data.map(item => {
					return {
						...item,
						selectData: timestampToTime(Number(item.date)).split(' ')[0],
						date: timestampToTime(Number(item.date)).split(' ')[1]
					}
				});
				this.state.searchList = this.state.list.filter(item => item.selectData == this.state.date);
			});
		},
		search(e) {
			this.state.date = e.result;
			this.state.searchList = this.state.list.filter(item => item.selectData == e.result);
		}
	}
};
</script>

<style lang="scss" scoped>
.my-info {
	width: 100%;
	height: 100%;
	display: flex;
	flex-direction: column;
	align-items: center;

	.my-empty {
		width: 100%;
		height: 100%;
		margin-top: 50%;
	}

	.my-table {
		width: 100%;
		height: 100%;
	}

	.my-search {
		width: 60%;
		height: 80rpx;
		margin-top: 30rpx;
		margin-bottom: 30rpx;
	}
}
</style>
