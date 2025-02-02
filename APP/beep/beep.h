#ifndef __BEEP_H
#define __BEEP_H	 
#include "main.h"

// 定义蜂鸣器端口和引脚
#define BEEP_PIN        GPIO_Pin_1
#define BEEP_PORT       GPIOA
#define BEEP_GPIO_CLK   RCC_APB2Periph_GPIOA

void BEEP_Init(void);   // 初始化蜂鸣器
void BEEP_On(void);     // 打开蜂鸣器
void BEEP_Off(void);    // 关闭蜂鸣器

#endif

