#include "stm32f10x.h"  // 这是 STM32F103 的标准外设库头文件

/*******************************************************************************
* 函 数 名         : LED_Init
* 函数功能         : LED 初始化函数
* 输    入         : 无
* 输    出         : 无
*******************************************************************************/
void LED_Init(void)
{
    GPIO_InitTypeDef GPIO_InitStructure;

    // 使能 GPIOA 时钟（假设 LED 连接在 GPIOA）
    RCC_APB2PeriphClockCmd(RCC_APB2Periph_GPIOA, ENABLE);
    
    // 配置 GPIOA 的 5 号引脚（假设 LED 连接在 PA5）
    GPIO_InitStructure.GPIO_Pin = GPIO_Pin_5;
    GPIO_InitStructure.GPIO_Mode = GPIO_Mode_Out_PP;  // 推挽输出模式
    GPIO_InitStructure.GPIO_Speed = GPIO_Speed_50MHz; // 速度设置为 50MHz
    GPIO_Init(GPIOA, &GPIO_InitStructure);
    
    // 初始状态，将 LED 引脚设置为高电平（假设高电平熄灭 LED）
    GPIO_SetBits(GPIOA, GPIO_Pin_5);
}
