export function timestampToTime(timestamp, format = 'yyyy-MM-dd HH:mm:ss') {
    const date = new Date(timestamp);

    const year = date.getFullYear(); // 年
    const month = date.getMonth() + 1; // 月（getMonth() 返回的是从0开始的月份）
    const day = date.getDate(); // 日
    const hours = date.getHours(); // 小时
    const minutes = date.getMinutes(); // 分钟
    const seconds = date.getSeconds(); // 秒

    // 格式化函数，用于补零
    function padZero(value) {
        return value < 10 ? `0${value}` : value;
    }

    // 替换格式字符串中的占位符
    return format
        .replace('yyyy', year)
        .replace('MM', padZero(month))
        .replace('dd', padZero(day))
        .replace('HH', padZero(hours))
        .replace('mm', padZero(minutes))
        .replace('ss', padZero(seconds));
}