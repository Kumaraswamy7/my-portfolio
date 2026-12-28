CREATE TABLE `portfolio_content` (
	`id` int AUTO_INCREMENT NOT NULL,
	`docKey` varchar(64) NOT NULL,
	`data` text NOT NULL,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `portfolio_content_id` PRIMARY KEY(`id`),
	CONSTRAINT `portfolio_content_docKey_unique` UNIQUE(`docKey`)
);
