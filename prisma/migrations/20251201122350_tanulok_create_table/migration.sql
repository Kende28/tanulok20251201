-- CreateTable
CREATE TABLE `tanulok` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nev` VARCHAR(191) NOT NULL,
    `bukott` BOOLEAN NOT NULL DEFAULT false,
    `osztalypenz` INTEGER NOT NULL DEFAULT 0,
    `cim` LONGTEXT NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
