/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

CREATE TABLE `roles` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(50) NOT NULL,
  `permissionEdit` tinyint(1) NOT NULL DEFAULT 0,
  `createdAt` datetime NOT NULL DEFAULT current_timestamp(),
  `updatedAt` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `roleId` int(11) NOT NULL,
  `createdAt` datetime NOT NULL DEFAULT current_timestamp(),
  `updatedAt` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  KEY `roleId` (`roleId`),
  CONSTRAINT `users_ibfk_1` FOREIGN KEY (`roleId`) REFERENCES `roles` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `roles` (`id`, `name`, `permissionEdit`, `createdAt`, `updatedAt`) VALUES
(1, 'planificador', 0, '2025-04-28 15:51:17', '2025-04-28 15:51:17'),
(2, 'direccion', 0, '2025-04-28 16:11:44', '2025-04-28 16:11:44'),
(3, 'gestion', 0, '2025-04-28 16:11:59', '2025-04-28 16:11:59'),
(4, 'administrador', 1, '2025-04-28 16:12:09', '2025-04-28 16:12:09'),
(5, 'procura', 0, '2025-04-28 16:15:15', '2025-04-28 16:15:15');
INSERT INTO `users` (`id`, `email`, `password`, `roleId`, `createdAt`, `updatedAt`) VALUES
(1, 'manuelviera-oriente@business.com', '$2b$10$T2.HeTHM7OWjnMq/ckKDv.nO4MXoLa7/Ne1b74bpFCihVBabGGJGO', 1, '2025-04-28 16:10:26', '2025-04-28 16:10:26'),
(2, 'Luisvasquez-occidente@business.com', '$2b$10$omIP1q3ur4IG1bSjwP.lYegxzDH6VOZeCRflwzWA3.aIYjiWFUm4O', 1, '2025-04-28 16:12:34', '2025-04-28 16:12:34'),
(3, 'direccion@business.com', '$2b$10$qzVk6599Mqu4IF2/Wwo9kODaNqQJaTMO/LWH0EIh2/lfo6r10Iuym', 2, '2025-04-28 16:12:50', '2025-04-28 16:12:50'),
(4, 'luis.lamas@business.com', '$2b$10$RcSuDDIjhZwMyFF0ZFz2KuiYUUOjizYc0Dw/pdqv9I5zP8HSAbx2q', 2, '2025-04-28 16:13:20', '2025-04-28 16:13:20'),
(5, 'orencio.marante@business.com', '$2b$10$TRdxK4pbWU6hwsTXKXJ79eBImtTHuPjQKOBzrJr8Qg7ECpFDRIuU.', 2, '2025-04-28 16:13:30', '2025-04-28 16:13:30'),
(6, 'mauricioesteves-gestion@business.com', '$2b$10$gifz1RsGrQtHAgxZz5vnpOOdjgfsYwMfeIVbH8HHAPk1b2r6zj5QS', 3, '2025-04-28 16:13:39', '2025-04-28 16:13:39'),
(7, 'israelnunez-gestion@business.com', '$2b$10$wTDZ2IwIR4pwzNIprXUCHu3KeKDqut9zSA8Ejxx03xuU0McIjDFYy', 3, '2025-04-28 16:13:54', '2025-04-28 16:13:54'),
(8, 'jesusgarcia-administrador@business.com', '$2b$10$7i9qKNY8Kbb4TPo3meKC5.Ki0QsyjYHt/4CQyrgd9y1bRIrcLKWxu', 4, '2025-04-28 16:14:04', '2025-04-28 16:14:04'),
(9, 'procura@business.com', '$2b$10$jJcr1ANw5rXGjpDO0Kf6NuB4JJ7rwypJgyjUsj9HXUI6eRDszuFYO', 5, '2025-04-28 16:15:28', '2025-04-28 16:15:28');


/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;