#include "main.h"

// 初始化蜂鸣器
void BEEP_Init(void) {
    GPIO_InitTypeDef GPIO_InitStructure;

    // 使能 GPIOA 时钟
    RCC_APB2PeriphClockCmd(BEEP_GPIO_CLK, ENABLE);

    // 配置蜂鸣器引脚为推挽输出
    GPIO_InitStructure.GPIO_Pin = BEEP_PIN;
    GPIO_InitStructure.GPIO_Mode = GPIO_Mode_Out_PP;
    GPIO_InitStructure.GPIO_Speed = GPIO_Speed_50MHz;
    GPIO_Init(BEEP_PORT, &GPIO_InitStructure);

    // 默认关闭蜂鸣器
    BEEP_Off();  // 关闭蜂鸣器
}


// 打开蜂鸣器
void BEEP_On(void) {
    GPIO_SetBits(BEEP_PORT, BEEP_PIN);
}

// 关闭蜂鸣器
void BEEP_Off(void) {
    GPIO_ResetBits(BEEP_PORT, BEEP_PIN);  // 设置引脚为低电平，蜂鸣器关闭
}

