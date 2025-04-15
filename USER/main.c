#include "main.h"

#define MAX_BRIGHTNESS 255

#define USERNAME   "mqtt_stm32&k15zeWeY7Cm" //用户名
#define PASSWORD   "159312292301a6a3cf78052388b8228fb75f13c284b0c2224d4158be43ae25ca" //密码
#define CLIENTID   "k15zeWeY7Cm.mqtt_stm32|securemode=2\\,signmethod=hmacsha256\\,timestamp=1740668532378|" //设备名称
#define PRODUCTID  "k15zeWeY7Cm" //产品ID
#define DOMAINNAME "iot-06z00johgiehfhl.mqtt.iothub.aliyuncs.com" //域名
#define DEVICENAME "mqtt_stm32"


float tem; //温度
u8 fall_status;
u8 num = 0;
		
uint32_t aun_ir_buffer[500]; 	 //IR LED   红外光数据，用于计算血氧
int32_t n_ir_buffer_length;    //数据长度
uint32_t aun_red_buffer[500];  //Red LED	红光数据，用于计算心率曲线以及计算心率
int32_t n_sp02; //SPO2值
int8_t ch_spo2_valid;   //用于显示SP02计算是否有效的指示符
int32_t n_heart_rate;   //心率值
int8_t  ch_hr_valid;    //用于显示心率计算是否有效的指示符
	
uint8_t Temp;

uint32_t un_min, un_max, un_prev_data;  
int i;
int32_t n_brightness;
float f_temp;
u8 temp[6];
u8 str[100];
u8 dis_hr=0,dis_spo2=0;
short gyro[3];
short acce[3]; 

int main(void)
{

	DS18B20.Init(); 
	MAX30102_Init();
	BEEP_Init();
	USART1_Init(115200);
	printf("\n串口初始化\r\n");
	MPU6050_Init();
	
	printf("AT+RST\r\n");//复位
//	DELAYClass.DelayMs(10000);
//	printf("ATE0\r\n");//关闭回显
	DELAYClass.DelayMs(10000);
	printf("AT+CWMODE=1\r\n");//设置双模式
	DELAYClass.DelayMs(10000);
	printf("AT+CWJAP=\"YOUNG\",\"tupingke2003\"\r\n");//设置WIFI密码和账号
	DELAYClass.DelayMs(30000);
	printf("AT+MQTTUSERCFG=0,1,\"%s\",\"%s\",\"%s\",0,0,\"\"\r\n",CLIENTID,USERNAME,PASSWORD);//设置MQTT的username和password
	DELAYClass.DelayMs(10000);
	printf("AT+MQTTCLIENTID=0,\"%s\"\r\n",CLIENTID);//配置 MQTT 客户端 ID
	DELAYClass.DelayMs(10000);
	printf("AT+MQTTCONN=0,\"%s\",1883,1\r\n",DOMAINNAME);//设置域名
	DELAYClass.DelayMs(10000);
//	printf("AT+MQTTSUB=0,\"/sys/%s/%s/thing/service/propert/set\",0\r\n",PRODUCTID,DEVICENAME);//订阅MQTT主题
	printf("AT+MQTTSUB=0,\"/sys/%s/%s/user/get\",0\r\n",PRODUCTID,DEVICENAME);

//	BEEP_On();
//	DELAYClass.DelayMs(10000);
//	BEEP_Off();
//	
	un_min=0x3FFFF;
	un_max=0;
	
	n_ir_buffer_length=500; 
	for(i=0;i<n_ir_buffer_length;i++)
	{
			while(MAX30102_INT==1);   
			
			max30102_FIFO_ReadBytes(REG_FIFO_DATA,temp);
			aun_red_buffer[i] =  (long)((long)((long)temp[0]&0x03)<<16) | (long)temp[1]<<8 | (long)temp[2];    // 将值合并得到实际数字
			aun_ir_buffer[i] = (long)((long)((long)temp[3] & 0x03)<<16) |(long)temp[4]<<8 | (long)temp[5];   	 // 将值合并得到实际数字
					
			if(un_min>aun_red_buffer[i])
					un_min=aun_red_buffer[i]; 
			if(un_max<aun_red_buffer[i])
					un_max=aun_red_buffer[i]; 
	}
	un_prev_data=aun_red_buffer[i];
	
	maxim_heart_rate_and_oxygen_saturation(aun_ir_buffer, n_ir_buffer_length, aun_red_buffer, &n_sp02, &ch_spo2_valid, &n_heart_rate, &ch_hr_valid); 
	
	
	while(1) 
	{
		tem = DS18B20.GetTemp_SkipRom();
		MPU6050ReadGyro(gyro);
		MPU6050ReadAcc(acce); 
	  fall_status = checkFall(gyro, acce);
		     if (fall_status == 1) {
            num = 0;
            BEEP_On();
//					 printf("AT+MQTTPUB=0,\"/sys/%s/%s/thing/event/property/post\",\"{\\\"params\\\":{\\\"fall_statu\\\":%d\\}\\,\\\"version\\\":\\\"1.0.0\\\"}\",0,0\r\n",PRODUCTID,DEVICENAME,fall_status);
					 printf("AT+MQTTPUB=0,\"/k15zeWeY7Cm/mqtt_stm32/user/ESP828266DUAN\",\"{\\\"tem\\\":%.2f\\,\\\"heart\\\":%d\\,\\\"spo2\\\":%d\\,\\\"fall_statu\\\":%d}\",1,0\r\n", tem, dis_hr, dis_spo2, fall_status);

//					printf("AT+MQTTPUB=0,\"/k15zeWeY7Cm/mqtt_stm32/user/ESP828266DUAN\",\"{\\\"params\\\":{\\\"tem\\\":%.2f,\\\"heart\\\":%d,\\\"spo2\\\":%d,\\\"fall_statu\\\":%d},\\\"version\\\":\\\"1.0.0\\\"}\",0,0\r\n", tem, dis_hr, dis_spo2, fall_status);



        } else {
            if (num < 10) {
                num++;
            }
        }
        if (num >= 10) {
            BEEP_Off();
        }
		
			for(i=100;i<500;i++)
			{
					aun_red_buffer[i-100]=aun_red_buffer[i];
					aun_ir_buffer[i-100]=aun_ir_buffer[i];
					
					if(un_min>aun_red_buffer[i])	
					un_min=aun_red_buffer[i];
					if(un_max<aun_red_buffer[i])	
					un_max=aun_red_buffer[i];
			}
			
			for(i=400;i<500;i++)
			{
					un_prev_data=aun_red_buffer[i-1];
					while(MAX30102_INT==1);
					max30102_FIFO_ReadBytes(REG_FIFO_DATA,temp);	
					aun_red_buffer[i] =  (long)((long)((long)temp[0]&0x03)<<16) | (long)temp[1]<<8 | (long)temp[2];    //将值合并得到实际数字，数组400-500为新读取数据
					aun_ir_buffer[i] = (long)((long)((long)temp[3] & 0x03)<<16) |(long)temp[4]<<8 | (long)temp[5];   	//将值合并得到实际数字，数组400-500为新读取数据
					if(aun_red_buffer[i]>un_prev_data)	
					{
							f_temp=aun_red_buffer[i]-un_prev_data;
							f_temp/=(un_max-un_min);
							f_temp*=MAX_BRIGHTNESS;		
							n_brightness-=(int)f_temp;
							if(n_brightness<0)
									n_brightness=0;
					}
					else
					{
							f_temp=un_prev_data-aun_red_buffer[i];
							f_temp/=(un_max-un_min);
							f_temp*=MAX_BRIGHTNESS;			
							n_brightness+=(int)f_temp;
							if(n_brightness>MAX_BRIGHTNESS)
									n_brightness=MAX_BRIGHTNESS;
					}

			if(ch_hr_valid == 1 && n_heart_rate < 130 && n_heart_rate > 40)//**/ ch_hr_valid == 1 && ch_spo2_valid ==1 && n_heart_rate<120 && n_sp02<101
			{
				dis_hr = n_heart_rate;
				dis_spo2 = n_sp02;
			}
			else
			{
				dis_hr = 0;
				dis_spo2 = 0;
			}
		}
		maxim_heart_rate_and_oxygen_saturation(aun_ir_buffer, n_ir_buffer_length, aun_red_buffer, &n_sp02, &ch_spo2_valid, &n_heart_rate, &ch_hr_valid);

//		printf("\r温度:%.2f \n 心率= %d BPM 血氧= %d \r\n",tem,dis_hr,dis_spo2);
//		printf("摔倒状态：%d \r\n", fall_status);
//		printf("AT+MQTTPUB=0,\"/sys/%s/%s/thing/event/property/post\",\"{\\\"params\\\":{\\\"tem\\\":%.2f\\,\\\"heart\\\":%d\\,\\\"spo2\\\":%d\\}\\,\\\"version\\\":\\\"1.0.0\\\"}\",0,0\r\n",PRODUCTID,DEVICENAME,tem,dis_hr,dis_spo2);
		printf("AT+MQTTPUB=0,\"/k15zeWeY7Cm/mqtt_stm32/user/ESP828266DUAN\",\"{\\\"tem\\\":%.2f\\,\\\"heart\\\":%d\\,\\\"spo2\\\":%d\\,\\\"fall_statu\\\":%d}\",1,0\r\n", tem, dis_hr, dis_spo2, fall_status);

//		printf("AT+MQTTPUB=0,\"/k15zeWeY7Cm/mqtt_stm32/user/ESP828266DUAN\",\"{\\\"params\\\":{\\\"tem\\\":%.2f,\\\"heart\\\":%d,\\\"spo2\\\":%d,\\\"fall_statu\\\":%d},\\\"version\\\":\\\"1.0.0\\\"}\",1,0\r\n", tem, dis_hr, dis_spo2, fall_status);



	}
}
