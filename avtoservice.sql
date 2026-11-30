-- MySQL dump 10.13  Distrib 8.0.31, for macos12 (x86_64)
--
-- Host: localhost    Database: avtoservice
-- ------------------------------------------------------
-- Server version	8.3.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `cars`
--

DROP TABLE IF EXISTS `cars`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cars` (
  `id_car` int NOT NULL AUTO_INCREMENT,
  `id_user` int NOT NULL,
  `brand` varchar(50) NOT NULL,
  `model` varchar(50) NOT NULL,
  `year` int NOT NULL,
  `VIN` varchar(17) DEFAULT NULL,
  PRIMARY KEY (`id_car`),
  UNIQUE KEY `VIN` (`VIN`),
  KEY `id_user` (`id_user`),
  CONSTRAINT `cars_ibfk_1` FOREIGN KEY (`id_user`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cars`
--

LOCK TABLES `cars` WRITE;
/*!40000 ALTER TABLE `cars` DISABLE KEYS */;
INSERT INTO `cars` VALUES (2,7,'Nissan','Patrol',2010,'222'),(4,12,'Volkswagen','Passat B5',2001,'2001b5'),(5,12,'Opel','Zafira',2008,'2008a3'),(6,11,'Volkswagen','Transporter T4',2001,'2001t4'),(7,12,'Renault','Logan',2012,'2012rl'),(8,12,'Skoda','Octavia',2016,'2016skoct'),(9,15,'Daewoo','Lanos',2006,'2005lanos'),(10,8,'Mazda','MX-5',2015,'2015mx5'),(11,13,'Toyota','Sprinter AE86',1986,'1986ae'),(12,8,'Toyota','Camry',2014,'2122234'),(14,8,'BMW','535',2012,'2222'),(15,19,'Toyota','Camry',2012,'12222222'),(16,21,'Audi','A8',2020,'12333');
/*!40000 ALTER TABLE `cars` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cart`
--

DROP TABLE IF EXISTS `cart`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cart` (
  `id_cart` int NOT NULL AUTO_INCREMENT,
  `id_service` int DEFAULT NULL,
  `count` int DEFAULT NULL,
  `total_price` double DEFAULT NULL,
  PRIMARY KEY (`id_cart`),
  KEY `id_service_idx` (`id_service`),
  CONSTRAINT `id_service` FOREIGN KEY (`id_service`) REFERENCES `services` (`id_service`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cart`
--

LOCK TABLES `cart` WRITE;
/*!40000 ALTER TABLE `cart` DISABLE KEYS */;
/*!40000 ALTER TABLE `cart` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `employees`
--

DROP TABLE IF EXISTS `employees`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `employees` (
  `id_employee` int NOT NULL AUTO_INCREMENT,
  `name` varchar(45) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `surname` varchar(45) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `position` varchar(45) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `image` varchar(90) DEFAULT NULL,
  PRIMARY KEY (`id_employee`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `employees`
--

LOCK TABLES `employees` WRITE;
/*!40000 ALTER TABLE `employees` DISABLE KEYS */;
INSERT INTO `employees` VALUES (2,'Валерій','Стоханов','Главний майстер','photo_1713338227715.png'),(3,'Кирило','Мефодій','Майстер діагност','photo_1713338227715.png'),(4,'Олександр','Банич','Майстер','photo_1713338227715.png');
/*!40000 ALTER TABLE `employees` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `goods`
--

DROP TABLE IF EXISTS `goods`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `goods` (
  `id_good` int NOT NULL AUTO_INCREMENT,
  `title` varchar(45) NOT NULL,
  `price` varchar(45) NOT NULL,
  PRIMARY KEY (`id_good`),
  UNIQUE KEY `id_good_UNIQUE` (`id_good`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `goods`
--

LOCK TABLES `goods` WRITE;
/*!40000 ALTER TABLE `goods` DISABLE KEYS */;
INSERT INTO `goods` VALUES (2,'Омивач скла літній Shell 5л','234'),(3,'Щітки склоочисника Bosch 530/400 мм','350');
/*!40000 ALTER TABLE `goods` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `order_items`
--

DROP TABLE IF EXISTS `order_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `order_items` (
  `id_order_item` int NOT NULL AUTO_INCREMENT,
  `id_order` int NOT NULL,
  `id_service` int DEFAULT NULL,
  `count` int NOT NULL,
  PRIMARY KEY (`id_order_item`) USING BTREE,
  KEY `id_order` (`id_order`),
  KEY `id_service` (`id_service`),
  CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`id_order`) REFERENCES `orders` (`id_order`) ON DELETE CASCADE,
  CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`id_service`) REFERENCES `services` (`id_service`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=139 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order_items`
--

LOCK TABLES `order_items` WRITE;
/*!40000 ALTER TABLE `order_items` DISABLE KEYS */;
INSERT INTO `order_items` VALUES (3,1,7,3),(5,1,23,1),(6,2,21,1),(8,2,12,3),(9,3,7,1),(10,3,24,2),(11,4,8,2),(12,4,21,3),(13,5,27,2),(14,5,20,2),(15,5,14,2),(16,6,25,1),(17,6,10,2),(18,6,25,3),(19,7,23,1),(20,7,15,3),(21,8,12,2),(22,8,9,1),(23,8,25,3),(24,9,25,3),(25,9,21,1),(26,9,16,3),(27,10,21,2),(28,10,28,3),(29,10,9,1),(30,11,13,3),(31,11,24,3),(32,12,19,3),(33,12,11,1),(34,12,25,1),(35,13,28,2),(36,13,19,1),(37,13,24,1),(38,14,5,3),(39,14,17,1),(40,14,16,1),(41,15,28,3),(42,15,19,2),(43,16,26,2),(44,16,16,1),(45,16,8,3),(46,17,15,3),(47,17,21,3),(48,17,9,3),(49,18,21,2),(50,18,23,3),(51,18,12,2),(52,19,22,2),(53,19,24,3),(54,20,7,1),(55,20,10,3),(56,20,27,1),(57,21,19,3),(58,21,8,3),(59,21,12,2),(60,22,15,1),(61,22,5,2),(62,22,15,3),(63,23,22,2),(64,23,17,2),(65,24,19,1),(66,24,9,2),(67,24,18,2),(68,25,9,3),(69,25,22,2),(70,25,6,1),(71,26,22,3),(72,26,16,3),(73,26,7,2),(74,27,9,1),(75,27,22,2),(76,27,21,1),(77,28,25,3),(78,28,13,3),(79,29,8,3),(80,29,23,2),(81,29,16,2),(82,30,13,2),(83,30,11,1),(84,30,18,1),(85,31,13,2),(86,31,25,3),(87,31,23,3),(88,32,12,3),(89,32,18,1),(90,32,24,2),(91,33,12,3),(92,33,24,1),(93,33,18,1),(94,34,26,3),(95,34,6,2),(96,35,20,2),(97,35,15,1),(98,35,22,2),(99,36,11,1),(100,36,28,2),(101,36,16,3),(102,37,17,1),(103,37,17,2),(104,37,28,2),(105,38,28,3),(106,38,20,3),(107,38,5,2),(108,39,23,1),(109,39,11,3),(110,40,9,1),(111,41,5,1),(112,41,6,1),(113,41,7,1),(114,41,8,1),(115,41,9,1),(116,42,5,2),(117,43,5,6),(118,43,10,1),(119,44,28,1),(120,44,15,1),(121,45,9,1),(122,45,10,1),(123,46,11,1),(124,46,13,1),(125,47,7,2),(126,48,5,3),(127,49,5,1),(128,50,5,1),(129,50,6,1),(130,51,6,1),(131,51,5,1),(132,52,6,1),(133,53,5,1),(134,53,7,1),(135,56,5,1),(136,56,6,1),(137,60,5,1),(138,60,6,1);
/*!40000 ALTER TABLE `order_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `order_items_goods`
--

DROP TABLE IF EXISTS `order_items_goods`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `order_items_goods` (
  `id_order_items_good` int NOT NULL AUTO_INCREMENT,
  `id_order` int NOT NULL,
  `id_good` int DEFAULT NULL,
  `count` int NOT NULL,
  PRIMARY KEY (`id_order_items_good`),
  KEY `fk_order_items_goods_order` (`id_order`),
  KEY `fk_order_items_goods_good` (`id_good`),
  CONSTRAINT `fk_order_items_goods_good` FOREIGN KEY (`id_good`) REFERENCES `goods` (`id_good`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_order_items_goods_order` FOREIGN KEY (`id_order`) REFERENCES `orders` (`id_order`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order_items_goods`
--

LOCK TABLES `order_items_goods` WRITE;
/*!40000 ALTER TABLE `order_items_goods` DISABLE KEYS */;
INSERT INTO `order_items_goods` VALUES (3,54,2,1),(6,55,3,1),(8,57,3,2),(9,58,2,1),(12,59,3,1),(13,60,3,1),(14,60,2,1);
/*!40000 ALTER TABLE `order_items_goods` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `orders` (
  `id_order` int NOT NULL AUTO_INCREMENT,
  `id_user` int DEFAULT NULL,
  `id_employee` int DEFAULT NULL,
  `id_car` int DEFAULT NULL,
  `status` int NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `edited_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `finished_at` datetime DEFAULT NULL,
  `discount` varchar(45) DEFAULT NULL,
  `paid` int DEFAULT '0',
  PRIMARY KEY (`id_order`) USING BTREE,
  KEY `order_ibfk_1` (`id_user`) USING BTREE,
  KEY `order_ibfk_2` (`id_employee`),
  KEY `order_ibfk_3` (`id_car`),
  CONSTRAINT `order_ibfk_1` FOREIGN KEY (`id_user`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  CONSTRAINT `order_ibfk_2` FOREIGN KEY (`id_employee`) REFERENCES `employees` (`id_employee`) ON DELETE SET NULL,
  CONSTRAINT `order_ibfk_3` FOREIGN KEY (`id_car`) REFERENCES `cars` (`id_car`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=61 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `orders`
--

LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
INSERT INTO `orders` VALUES (1,8,3,12,2,'2023-10-17 19:44:18','2024-05-02 15:22:33','2024-04-29 14:03:46','0',1),(2,13,2,4,2,'2024-01-26 13:48:07','2024-04-29 13:59:56','2024-04-18 16:43:44','672',1),(3,12,2,5,0,'2024-04-01 20:04:34','2024-04-29 14:00:01',NULL,'0',1),(4,8,3,12,2,'2023-12-27 09:20:13','2024-04-29 12:20:35','2024-04-04 21:41:06','0',0),(5,8,4,12,2,'2023-11-20 14:25:29','2024-04-29 12:20:35','2024-04-04 21:40:58','333',0),(6,13,2,4,2,'2023-11-08 15:11:48','2024-04-29 12:20:35','2023-11-17 17:40:48','0',0),(7,11,2,6,1,'2024-03-29 05:00:13','2024-04-29 12:20:35',NULL,'0',0),(8,11,2,6,2,'2023-11-16 21:29:48','2024-04-29 12:20:35','2023-11-27 05:02:48','0',0),(9,8,3,12,2,'2023-10-10 04:57:03','2024-04-29 12:20:35','2024-04-04 21:40:02','0',0),(10,12,2,5,2,'2023-10-21 11:35:21','2024-04-29 12:20:35','2024-04-04 21:40:04','0',0),(11,13,4,4,2,'2024-03-18 15:10:50','2024-04-29 12:20:35','2024-03-24 21:44:50','0',0),(12,8,3,12,2,'2023-12-22 14:27:47','2024-04-29 12:20:35','2024-01-02 22:14:47','0',0),(13,7,3,2,2,'2023-12-03 22:21:05','2024-04-29 12:20:35','2024-04-04 21:40:59','0',0),(14,8,2,12,2,'2023-12-27 11:12:24','2024-04-29 12:20:35','2023-12-31 14:56:24','0',0),(15,8,2,12,2,'2024-01-13 10:44:58','2024-04-29 12:20:35','2024-04-04 21:42:26','0',0),(16,13,3,4,2,'2023-12-05 08:33:58','2024-04-29 12:20:35','2023-12-13 11:54:58','0',0),(17,8,3,12,2,'2024-02-13 00:45:25','2024-04-29 12:20:35','2024-02-19 09:41:25','0',0),(18,13,4,4,1,'2024-03-02 19:42:30','2024-04-29 12:20:35',NULL,'0',0),(19,13,2,4,2,'2024-02-21 22:21:14','2024-04-29 12:20:35','2024-04-04 21:42:38','0',0),(20,8,3,12,2,'2023-12-21 15:08:27','2024-04-29 12:20:35','2023-12-27 22:09:27','0',0),(21,8,4,12,2,'2024-02-07 12:11:08','2024-04-29 12:20:35','2024-02-21 14:10:08','0',0),(22,8,4,12,2,'2024-03-16 04:01:13','2024-04-29 12:20:35','2024-03-27 10:18:13','0',0),(23,8,2,12,2,'2023-10-01 17:06:43','2024-04-29 12:20:35','2023-10-08 21:19:43','0',0),(24,13,2,4,2,'2024-03-09 21:57:38','2024-04-29 12:20:35','2024-03-20 02:50:38','0',0),(25,11,3,6,2,'2024-02-02 14:15:44','2024-04-29 12:20:35','2024-02-05 15:34:44','0',0),(26,11,4,6,2,'2023-11-15 12:35:25','2024-04-29 12:20:35','2023-11-24 15:46:25','0',0),(27,7,3,2,2,'2023-12-26 22:46:40','2024-04-29 12:20:35','2024-04-04 21:41:04','0',0),(28,11,4,6,0,'2024-03-29 01:35:59','2024-04-29 12:20:35',NULL,'0',0),(29,12,2,5,1,'2024-03-05 19:36:23','2024-04-29 12:20:35',NULL,'0',0),(30,13,4,4,2,'2023-12-07 13:58:15','2024-04-29 12:20:35','2023-12-17 19:58:15','0',0),(31,11,4,6,2,'2024-02-19 22:27:44','2024-04-29 12:20:35','2024-02-26 04:47:44','0',0),(32,13,2,4,2,'2023-11-13 11:49:14','2024-04-29 12:20:35','2024-04-04 21:40:08','0',0),(33,8,4,12,2,'2023-11-17 00:16:14','2024-04-29 12:20:35','2023-11-27 04:18:14','0',0),(34,12,2,5,2,'2023-11-11 22:37:30','2024-04-29 12:20:35','2023-11-15 04:25:30','0',0),(35,12,4,5,2,'2023-12-15 14:40:41','2024-04-29 12:20:35','2023-12-20 17:03:41','0',0),(36,8,4,12,2,'2023-12-15 21:23:25','2024-04-29 12:20:35','2023-12-18 06:07:25','0',0),(37,11,4,6,2,'2023-11-15 03:56:21','2024-04-29 12:20:35','2024-04-04 21:40:54','0',0),(38,7,4,2,2,'2024-03-13 06:02:15','2024-04-29 12:20:35','2024-03-21 09:07:15','0',0),(39,8,3,12,2,'2023-10-10 04:29:24','2024-04-29 12:20:35','2023-10-13 06:52:24','0',0),(40,13,3,4,2,'2024-01-08 21:40:38','2024-04-29 12:20:35','2024-01-17 06:09:38','0',0),(41,8,2,12,2,'2024-04-04 23:34:14','2024-04-29 12:20:35','2024-04-09 16:25:20','0',0),(42,8,NULL,12,0,'2024-04-15 11:12:37','2024-05-02 15:35:52',NULL,'0',0),(43,8,NULL,12,0,'2024-04-18 19:32:50','2024-04-29 12:20:35',NULL,'0',0),(44,13,NULL,5,0,'2024-04-25 09:41:01','2024-04-29 12:20:35',NULL,'0',0),(45,13,NULL,7,0,'2024-04-25 10:18:07','2024-04-29 12:20:35',NULL,'0',0),(46,13,NULL,10,0,'2024-04-25 10:36:35','2024-04-29 12:20:35',NULL,'0',0),(47,13,NULL,10,0,'2024-04-25 10:41:26','2024-04-29 12:20:35',NULL,'0',0),(48,8,NULL,12,0,'2024-04-25 11:29:07','2024-04-29 12:20:35',NULL,'0',0),(49,8,NULL,12,0,'2024-04-25 11:31:31','2024-04-29 12:20:35',NULL,'0',0),(50,19,NULL,15,0,'2024-04-26 16:05:26','2024-04-29 12:27:11',NULL,'0',0),(51,19,3,15,2,'2024-04-29 12:23:06','2024-04-29 13:02:55',NULL,'0',1),(52,19,NULL,15,0,'2024-04-29 12:29:03','2024-04-29 12:29:03',NULL,'0',0),(53,19,NULL,15,0,'2024-05-02 11:39:05','2024-05-02 11:39:05',NULL,'0',0),(54,21,NULL,NULL,0,'2024-05-02 14:17:52','2024-05-02 14:17:52',NULL,'0',0),(55,21,2,NULL,0,'2024-05-02 14:19:03','2024-05-02 15:37:56',NULL,'0',0),(56,21,2,16,0,'2024-05-02 14:24:36','2024-05-02 15:38:57',NULL,'0',0),(57,21,NULL,NULL,0,'2024-05-02 23:04:01','2024-05-02 23:04:01',NULL,'0',0),(58,21,NULL,NULL,0,'2024-05-02 23:04:10','2024-05-02 23:04:10',NULL,'0',0),(59,21,NULL,NULL,0,'2024-05-02 23:04:16','2024-05-03 18:17:42',NULL,'0.567',0),(60,21,NULL,16,0,'2024-05-02 23:10:01','2024-05-02 23:10:01',NULL,'0',0);
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `services`
--

DROP TABLE IF EXISTS `services`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `services` (
  `id_service` int NOT NULL AUTO_INCREMENT,
  `title` varchar(45) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `price` float DEFAULT NULL,
  `time` int DEFAULT NULL,
  PRIMARY KEY (`id_service`),
  UNIQUE KEY `id_service_UNIQUE` (`id_service`)
) ENGINE=InnoDB AUTO_INCREMENT=29 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `services`
--

LOCK TABLES `services` WRITE;
/*!40000 ALTER TABLE `services` DISABLE KEYS */;
INSERT INTO `services` VALUES (5,'55 liters 123',555,1),(6,'Заміна силового агрегату на 2JZ',2500,8),(7,'Заміна мастила',150,10),(8,'Техогляд',100,26),(9,'oil change',5668,8),(10,'tire rotation',9436,4),(11,'brake inspection',9934,8),(12,'engine tune-up',5461,40),(13,'transmission flush',2098,10),(14,'wheel alignment',250,13),(15,'air filter replacement',6152,1),(16,'coolant flush',6074,14),(17,'spark plug replacement',175,3),(18,'battery replacement',7249,2),(19,'windshield wiper replacement',2532,1),(20,'cabin air filter replacement',1443,2),(21,'fuel system cleaning',940,15),(22,'tire balancing',7862,5),(23,'headlight restoration',6556,11),(24,'exhaust system repair',8220,13),(25,'power steering fluid flush',7132,32),(26,'radiator flush',6481,7),(27,'wheel bearing replacement',4891,21),(28,'suspension system inspection',1092,24);
/*!40000 ALTER TABLE `services` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(45) DEFAULT NULL,
  `surname` varchar(45) DEFAULT NULL,
  `email` varchar(45) DEFAULT NULL,
  `phone` varchar(45) DEFAULT NULL,
  `password` varchar(90) DEFAULT NULL,
  `role` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `id_UNIQUE` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (7,'Dima','Lakusta','d.lakusta1703@gmail.com','0664765776','$2b$10$rKwEcNbBPD0BF0ESMDKi7..rnMcWOFhFXro49Gxfql.bvvzmdR0by','admin'),(8,'Nazar','Lakusta','magazinchik111@gmail.com','+38 (095) 843-01-98','$2b$10$Wf9sxyvt72VkWkbuQfodeOsoa3c1JYaoUpST27TcCHoo/3dPIW9DS','user'),(11,'1222222','Fillaa','112121212121@gmail.com','0987656840','$2b$10$hFX4oKNlU.lDzyona.rRqOn.1KIV4Ll/C4IOeEKcQzv2lUAfl07nG','user'),(12,'dima','Oganiuk','magazinchik111@gmail.com','0991234567','$2b$10$zqx5vx8G2J2Cf/j46lyAZeth2xbAL7BeXu3kS0/o9C9jiaB4AQCbO','user'),(13,'Magelan','Lodfs','magelan@email.com','0663149649','$2b$10$VeptWJM7oyddLZMCD9LrF.nNaSQbEmfLS0LkisCzn.maqtA6dHyLa','user'),(15,'12','12','121@gmail.com','0986381034','$2b$10$Gt3eT29ZsnZ2/pBQLo3NS.YRjT/.oYhUcHjyUfvdO0uHco3s3eEZW','user'),(17,'1111','1111','11111@gmail.com','+38 (111) 111-11-11','$2b$10$/qFDnSAvDRsG8aa83.fscOVM1B674Xhlp5I2KQXSb3T023UnN6h5m','user'),(19,'12','12','12@gmail.com','+38 (121) 122-22-22','$2b$10$kZc7BePxhP7.LqHIL.IpS.gDNoZZevwnC/2Z5aQpQqyh7kw9Tsnci','user'),(21,'33','33','33@gmail.com','+38 (383) 806-64-76','$2b$10$tPkRsYft1Zd87yUtsgu.jemnAC58uQ0fUrN6hkUzqvCCZVE5g.CXi','user');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2024-05-04 21:18:50
