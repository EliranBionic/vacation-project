CREATE DATABASE  IF NOT EXISTS `vacation-project` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `vacation-project`;
-- MySQL dump 10.13  Distrib 8.0.41, for Win64 (x86_64)
--
-- Host: localhost    Database: vacation-project
-- ------------------------------------------------------
-- Server version	9.2.0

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
-- Table structure for table `likes`
--

DROP TABLE IF EXISTS `likes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `likes` (
  `userId` int NOT NULL,
  `vacationId` int NOT NULL,
  KEY `usedId_idx` (`userId`),
  KEY `vacationId_idx` (`vacationId`),
  CONSTRAINT `usedId` FOREIGN KEY (`userId`) REFERENCES `users` (`id`),
  CONSTRAINT `vacationId` FOREIGN KEY (`vacationId`) REFERENCES `vacations` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `likes`
--

LOCK TABLES `likes` WRITE;
/*!40000 ALTER TABLE `likes` DISABLE KEYS */;
INSERT INTO `likes` VALUES (12,27),(12,28),(12,24),(13,27),(13,20),(13,23),(12,19),(12,26),(12,22),(12,25),(12,21),(12,29),(12,23);
/*!40000 ALTER TABLE `likes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `roles`
--

DROP TABLE IF EXISTS `roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `roles` (
  `id` int NOT NULL AUTO_INCREMENT,
  `role` varchar(20) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `roles`
--

LOCK TABLES `roles` WRITE;
/*!40000 ALTER TABLE `roles` DISABLE KEYS */;
INSERT INTO `roles` VALUES (1,'Admin'),(2,'User');
/*!40000 ALTER TABLE `roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `firstName` varchar(50) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL,
  `lastName` varchar(50) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(256) NOT NULL,
  `roleId` int NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email_UNIQUE` (`email`),
  KEY `roleId_idx` (`roleId`),
  CONSTRAINT `roleId` FOREIGN KEY (`roleId`) REFERENCES `roles` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=38 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (11,'Eliran','Benita','eliranbanita@gmail.com','df1386b4e8174ceb71a2e95d3189d0c521493d8fbcf268f2562672f62c2f498dbb4e604a09ee8546ab0da6b338c02611a977234dd53854562ae59ab72a365b97',1),(12,'Bart','Simpson','bart2@gmail.com','df1386b4e8174ceb71a2e95d3189d0c521493d8fbcf268f2562672f62c2f498dbb4e604a09ee8546ab0da6b338c02611a977234dd53854562ae59ab72a365b97',2),(13,'rotem','vishne','rotemvishne@gmail.com','df1386b4e8174ceb71a2e95d3189d0c521493d8fbcf268f2562672f62c2f498dbb4e604a09ee8546ab0da6b338c02611a977234dd53854562ae59ab72a365b97',2),(14,'ronen','cohen','ronencohen@gmail.com','df1386b4e8174ceb71a2e95d3189d0c521493d8fbcf268f2562672f62c2f498dbb4e604a09ee8546ab0da6b338c02611a977234dd53854562ae59ab72a365b97',1),(30,'shalom','asayg','shalom@gmail.com','df1386b4e8174ceb71a2e95d3189d0c521493d8fbcf268f2562672f62c2f498dbb4e604a09ee8546ab0da6b338c02611a977234dd53854562ae59ab72a365b97',2),(37,'tester','testy','test@gmail.com','df1386b4e8174ceb71a2e95d3189d0c521493d8fbcf268f2562672f62c2f498dbb4e604a09ee8546ab0da6b338c02611a977234dd53854562ae59ab72a365b97',2);
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `vacations`
--

DROP TABLE IF EXISTS `vacations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `vacations` (
  `id` int NOT NULL AUTO_INCREMENT,
  `destination` varchar(100) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL,
  `description` varchar(1000) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL,
  `fromDate` date NOT NULL,
  `toDate` date NOT NULL,
  `price` decimal(6,2) NOT NULL,
  `imageName` varchar(50) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=36 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `vacations`
--

LOCK TABLES `vacations` WRITE;
/*!40000 ALTER TABLE `vacations` DISABLE KEYS */;
INSERT INTO `vacations` VALUES (19,'Tokyo, Japan','Immerse yourself in the vibrant culture of Tokyo. Visit ancient temples, experience cutting-edge technology, enjoy world-class sushi, and witness the beautiful cherry blossoms.','2025-04-10','2025-04-17',1899.99,'3a1b83d8-15eb-4c00-b8d9-81bbf81b6bc4.webp'),(20,'Paris, France','Fall in love with the City of Light. Visit the Eiffel Tower, Louvre Museum, enjoy café culture, and stroll along the Seine River in this romantic European capital.','2025-06-20','2025-06-27',1599.99,'26de85ed-4a8b-496a-a648-4403e3e4e5e9.avif'),(21,'Iceland Northen Lights','Chase the Aurora Borealis in Iceland. Explore ice caves, geysers, waterfalls, and the Blue Lagoon while hunting for the magical Northern Lights.','2025-11-10','2025-11-17',1649.99,'4ab09357-2634-42db-a5a6-b2dc1afd87fa.webp'),(22,'New York City, USA','Experience the energy of the Big Apple. Visit Times Square, Central Park, Broadway shows, world-class museums, and enjoy the diverse culinary scene.','2025-10-15','2025-10-20',1399.99,'363a53d9-008c-4e95-b479-4d34d4c0fab2.webp'),(23,'Dubai, UAE','Experience luxury in Dubai. Visit the Burj Khalifa, enjoy desert safaris, shop in world-class malls, and relax on pristine beaches in this modern oasis.','2025-01-15','2025-01-22',1799.99,'8f76f970-1006-4843-aa2b-f2f942b97fb4.avif'),(24,'Santorini, Greece','Experience the breathtaking sunsets and white-washed buildings of Santorini. Enjoy wine tasting, volcanic beaches, and traditional Greek cuisine in this romantic island paradise.','2025-07-15','2025-07-22',1299.99,'752c1636-9c52-4e97-bedd-e36c8fd4aa65.avif'),(25,'Safari in Kenya','Witness the Great Migration in the Masai Mara. See the Big Five, experience Maasai culture, and enjoy luxury safari lodges in the heart of Africa.','2025-08-20','2025-08-29',2199.99,'6cc2dee2-5354-4d03-9f23-83ac09e87105.jpg'),(26,'Tuscany, Italy','Discover the rolling hills of Tuscany with its world-renowned wineries, Renaissance art, charming medieval towns, and authentic Italian cuisine. Visit Florence, Siena, and the Chianti region.','2025-05-10','2025-05-17',1549.99,'2453d856-a3dd-47f0-8f59-c5788ae037f3.webp'),(27,'Thailand Islands','Explore the stunning islands of Thailand. Enjoy pristine beaches in Phuket and Phi Phi, visit ancient temples in Bangkok, experience vibrant street food, and relax with traditional Thai massages.','2025-03-05','2025-03-14',1349.99,'bc2186d7-6b8a-4fa6-acff-b48bd5712eb0.webp'),(28,'Bali, Indonesia','Discover the tropical paradise of Bali with its stunning rice terraces, ancient temples, pristine beaches, and rich cultural heritage. Perfect for relaxation and adventure.','2025-08-05','2025-08-15',1149.99,'6996a798-693a-4d87-9db2-02c0e8425fe6.jpg'),(29,'Machu Picchu, Peru ','Embark on an unforgettable journey to the ancient Incan citadel. Hike the legendary Inca Trail and discover one of the New Seven Wonders of the World.','2025-09-12','2025-09-19',1749.99,'8f7092b6-f95d-4630-a8f1-dc6b12f203c9.jpg'),(30,'Costa Rica Adventure','Discover the biodiversity of Costa Rica. Zip-line through cloud forests, see exotic wildlife, relax on both Pacific and Caribbean beaches.','2025-02-10','2025-02-17',1449.99,'23ae3e7c-25eb-46d2-b0b9-d037365884f5.jpg');
/*!40000 ALTER TABLE `vacations` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-07-19 20:21:12
