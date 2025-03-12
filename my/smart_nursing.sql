# Host: localhost  (Version 5.7.19-log)
# Date: 2025-03-12 21:18:36
# Generator: MySQL-Front 6.1  (Build 1.26)


#
# Structure for table "activities"
#

DROP TABLE IF EXISTS `activities`;
CREATE TABLE `activities` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `activity` varchar(255) NOT NULL COMMENT '活动',
  `date` datetime(6) DEFAULT NULL,
  `publisher` varchar(255) DEFAULT NULL COMMENT '发布者',
  `title` varchar(255) DEFAULT NULL COMMENT '活动标题',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8;

#
# Data for table "activities"
#

INSERT INTO `activities` VALUES (2,'nmixx nmixx nmixx nmixx 糯米香香',X'323032352D30332D32332031363A30303A30302E303030303030','管理员','NMIXX2222');

#
# Structure for table "data"
#

DROP TABLE IF EXISTS `data`;
CREATE TABLE `data` (
  `date` varchar(255) NOT NULL COMMENT '日期 时间戳',
  `elder_account` varchar(255) NOT NULL COMMENT '老人账号',
  `elder_name` varchar(255) NOT NULL COMMENT '老人名字',
  `max_heart` varchar(255) DEFAULT NULL COMMENT '最大心率',
  `max_spo2` varchar(255) DEFAULT NULL COMMENT '最大血氧',
  `max_tem` varchar(255) DEFAULT NULL COMMENT '最大温度',
  `fall_status` int(255) DEFAULT NULL COMMENT '是否摔倒次数',
  `min_heart` varchar(255) DEFAULT NULL COMMENT '最小心率',
  `min_tem` varchar(255) DEFAULT NULL COMMENT '最小温度',
  `min_spo2` varchar(255) DEFAULT NULL COMMENT '最小血氧',
  PRIMARY KEY (`date`),
  KEY `fg_elder_data` (`elder_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

#
# Data for table "data"
#

INSERT INTO `data` VALUES ('55555','test','test',NULL,NULL,NULL,NULL,NULL,NULL,NULL),('666666','6666ttt','tttt',NULL,NULL,NULL,NULL,NULL,NULL,NULL);

#
# Structure for table "elder_information"
#

DROP TABLE IF EXISTS `elder_information`;
CREATE TABLE `elder_information` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `account` varchar(255) NOT NULL COMMENT '账号',
  `name` varchar(255) NOT NULL COMMENT '名字',
  `age` int(11) NOT NULL COMMENT '年龄',
  `illness` varchar(255) DEFAULT NULL COMMENT '疾病/忌口',
  `nurse` varchar(255) DEFAULT NULL COMMENT '护工',
  `nurse_phone` bigint(11) DEFAULT NULL COMMENT '护工电话',
  `family_name` varchar(255) DEFAULT NULL COMMENT '监护人',
  `family_phone` bigint(11) NOT NULL COMMENT '监护人电话',
  `room` varchar(255) DEFAULT NULL COMMENT '房间',
  `enter_day` datetime(6) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL COMMENT '家庭地址',
  PRIMARY KEY (`id`) USING BTREE,
  KEY `address` (`address`),
  KEY `fg_elder_infor` (`nurse`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8 COMMENT='老人信息';

#
# Data for table "elder_information"
#

INSERT INTO `elder_information` VALUES (1,'acc123','张三',65,NULL,NULL,NULL,'张三家属',15566366998,NULL,X'323032352D30332D31302032323A32313A32362E303030303030','重庆市两江新区'),(2,'oldaccount321','李四',74,NULL,NULL,NULL,'李四家属',13366666666,NULL,NULL,NULL),(11,'test','测试账号',84,NULL,NULL,NULL,'测试账号家属',15588788996,'2002',NULL,NULL);

#
# Structure for table "elder_requirements"
#

DROP TABLE IF EXISTS `elder_requirements`;
CREATE TABLE `elder_requirements` (
  `id` int(11) NOT NULL AUTO_INCREMENT COMMENT 'id',
  `elder` varchar(255) NOT NULL COMMENT '老人姓名',
  `account` varchar(255) NOT NULL COMMENT '账号',
  `date` datetime(6) DEFAULT NULL,
  `requirement` varchar(255) NOT NULL COMMENT '要求内容',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8;

#
# Data for table "elder_requirements"
#

INSERT INTO `elder_requirements` VALUES (2,'张四','test1111',X'323032352D30332D30362030303A30303A30302E303030303030','要求测试2222');

#
# Structure for table "family"
#

DROP TABLE IF EXISTS `family`;
CREATE TABLE `family` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `account` varchar(255) NOT NULL DEFAULT '' COMMENT '账号',
  `password` varchar(255) NOT NULL DEFAULT '' COMMENT '密码',
  `member_name` varchar(255) DEFAULT '' COMMENT '名字',
  `associated_old` varchar(255) NOT NULL DEFAULT '' COMMENT '关联老人',
  `phone` bigint(11) NOT NULL COMMENT '电话',
  `address` varchar(255) DEFAULT NULL COMMENT '家庭地址',
  `elder_room` varchar(255) DEFAULT NULL COMMENT '老人房间',
  PRIMARY KEY (`id`) USING BTREE,
  KEY `address` (`address`)
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8 COMMENT='老人家属';

#
# Data for table "family"
#

INSERT INTO `family` VALUES (2,'acc123','123456','张三家属','张三',15566366998,'重庆市两江新区',NULL),(10,'oldaccount321','666666','李四家属','李四',13366666666,NULL,NULL),(19,'test','788996','测试账号家属','测试账号',15588788996,NULL,NULL);

#
# Structure for table "staffs"
#

DROP TABLE IF EXISTS `staffs`;
CREATE TABLE `staffs` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) DEFAULT NULL COMMENT '员工名',
  `account` varchar(255) NOT NULL COMMENT '员工账号',
  `job` varchar(255) DEFAULT NULL COMMENT '员工职位',
  `password` varchar(255) NOT NULL COMMENT '员工密码',
  `phone` bigint(11) NOT NULL COMMENT '员工电话',
  `enter_date` datetime(6) DEFAULT NULL,
  `authority` varchar(255) NOT NULL COMMENT '权限',
  `care_elder` varchar(255) DEFAULT NULL COMMENT '照顾的老人',
  `status` int(255) NOT NULL DEFAULT '0' COMMENT '登录状态',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8;

#
# Data for table "staffs"
#

INSERT INTO `staffs` VALUES (2,'管理员','account',NULL,'123456',14455866997,NULL,'admin',NULL,1),(3,'员工','staff',NULL,'123456',15877888888,NULL,'staff',NULL,0);

#
# Structure for table "system_code"
#

DROP TABLE IF EXISTS `system_code`;
CREATE TABLE `system_code` (
  `id` int(10) NOT NULL AUTO_INCREMENT,
  `account` varchar(255) NOT NULL COMMENT '老人账号',
  `client_id` varchar(255) NOT NULL COMMENT 'clientId',
  `username` varchar(255) NOT NULL COMMENT 'username',
  `passwd` varchar(255) NOT NULL COMMENT 'passwd',
  `url` varchar(255) NOT NULL COMMENT 'mqttHostUrl',
  `device_name` varchar(255) NOT NULL COMMENT 'DeviceName',
  `device_key` varchar(255) NOT NULL COMMENT 'DeviceSecret',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8;

#
# Data for table "system_code"
#

INSERT INTO `system_code` VALUES (1,'acc123','k15zeWeY7Cm.mqtt_test|securemode=2,signmethod=hmacsha256,timestamp=1740461367830|','mqtt_test&k15zeWeY7Cm','b9b9a9faea6b147f81198f29a1af4dc8838d8f9b8b72054c2f71d3c203733e9e','iot-06z00johgiehfhl.mqtt.iothub.aliyuncs.com','mqtt_test','6d860b84b3e6ca8979f605b1dbb6a34a'),(2,'oldaccount321','k15zeWeY7Cm.mqtt_stm32|securemode=2,signmethod=hmacsha256,timestamp=1740668532378|','mqtt_stm32&k15zeWeY7Cm','159312292301a6a3cf78052388b8228fb75f13c284b0c2224d4158be43ae25ca','iot-06z00johgiehfhl.mqtt.iothub.aliyuncs.com','mqtt_stm32','1387ef32bbff3ecfd654d43f135269e8'),(3,'test','testttt','eee','555555555','testurl','testtttName','kkkk');

#
# Trigger "family_tg"
#

DROP TRIGGER IF EXISTS `family_tg`;
CREATE TRIGGER `family_tg` AFTER UPDATE ON `family` FOR EACH ROW BEGIN
	UPDATE elder_information
	SET 
			family_phone = NEW.phone,
			address = NEW.address,
			family_name = NEW.member_name
			WHERE account = NEW.account;
END;

#
# Trigger "tg_elder_information"
#

DROP TRIGGER IF EXISTS `tg_elder_information`;
CREATE TRIGGER `tg_elder_information` AFTER INSERT ON `elder_information` FOR EACH ROW BEGIN
    INSERT INTO family (account, password, member_name, associated_old, phone, address, elder_room)
    VALUES (
        NEW.account, 
        RIGHT(NEW.family_phone, 6), 
        CONCAT(NEW.name, '家属'), 
        NEW.name, 
        NEW.family_phone, 
        NEW.address, 
				NEW.room
    );
END;

#
# Trigger "tg3"
#

DROP TRIGGER IF EXISTS `tg3`;
CREATE TRIGGER `tg3` AFTER DELETE ON `elder_information` FOR EACH ROW BEGIN
    DELETE FROM family
    WHERE account = OLD.account;
END;
