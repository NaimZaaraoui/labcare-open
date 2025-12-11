/*
  Warnings:

  - You are about to drop the column `dateAnalyse` on the `analyses` table. All the data in the column will be lost.
  - You are about to drop the column `statut` on the `analyses` table. All the data in the column will be lost.
  - You are about to drop the column `technicien` on the `analyses` table. All the data in the column will be lost.
  - You are about to drop the column `adresse` on the `patients` table. All the data in the column will be lost.
  - You are about to drop the column `dateNaissance` on the `patients` table. All the data in the column will be lost.
  - You are about to drop the column `nom` on the `patients` table. All the data in the column will be lost.
  - You are about to drop the column `numeroDossier` on the `patients` table. All the data in the column will be lost.
  - You are about to drop the column `prenom` on the `patients` table. All the data in the column will be lost.
  - You are about to drop the column `sexe` on the `patients` table. All the data in the column will be lost.
  - You are about to drop the column `telephone` on the `patients` table. All the data in the column will be lost.
  - You are about to drop the column `nom` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `prenom` on the `users` table. All the data in the column will be lost.
  - You are about to alter the column `role` on the `users` table. The data in that column could be lost. The data in that column will be cast from `Enum(EnumId(3))` to `Enum(EnumId(0))`.
  - You are about to drop the `consommables` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `controle_qualite` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `mouvements_stock` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `reactifs` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `resultats` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[orderNumber]` on the table `analyses` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[fileNumber]` on the table `patients` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `orderNumber` to the `analyses` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `analyses` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fileNumber` to the `patients` table without a default value. This is not possible if the table is not empty.
  - Added the required column `firstName` to the `patients` table without a default value. This is not possible if the table is not empty.
  - Added the required column `gender` to the `patients` table without a default value. This is not possible if the table is not empty.
  - Added the required column `lastName` to the `patients` table without a default value. This is not possible if the table is not empty.
  - Added the required column `firstName` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `lastName` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `mouvements_stock` DROP FOREIGN KEY `mouvements_stock_consommable_fkey`;

-- DropForeignKey
ALTER TABLE `mouvements_stock` DROP FOREIGN KEY `mouvements_stock_reactif_fkey`;

-- DropForeignKey
ALTER TABLE `resultats` DROP FOREIGN KEY `resultats_analyseId_fkey`;

-- DropIndex
DROP INDEX `analyses_dateAnalyse_idx` ON `analyses`;

-- DropIndex
DROP INDEX `patients_nom_idx` ON `patients`;

-- DropIndex
DROP INDEX `patients_numeroDossier_idx` ON `patients`;

-- DropIndex
DROP INDEX `patients_numeroDossier_key` ON `patients`;

-- AlterTable
ALTER TABLE `analyses` DROP COLUMN `dateAnalyse`,
    DROP COLUMN `statut`,
    DROP COLUMN `technicien`,
    ADD COLUMN `collectionDate` DATETIME(3) NULL,
    ADD COLUMN `isUrgent` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `orderNumber` VARCHAR(191) NOT NULL,
    ADD COLUMN `performedDate` DATETIME(3) NULL,
    ADD COLUMN `prescribingDoctor` VARCHAR(191) NULL,
    ADD COLUMN `receivedDate` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `referringDept` VARCHAR(191) NULL,
    ADD COLUMN `status` ENUM('PENDING', 'IN_PROGRESS', 'COMPLETED', 'VALIDATED', 'DELIVERED', 'CANCELLED') NOT NULL DEFAULT 'PENDING',
    ADD COLUMN `technicianId` INTEGER NULL,
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL,
    ADD COLUMN `validatedDate` DATETIME(3) NULL;

-- AlterTable
ALTER TABLE `patients` DROP COLUMN `adresse`,
    DROP COLUMN `dateNaissance`,
    DROP COLUMN `nom`,
    DROP COLUMN `numeroDossier`,
    DROP COLUMN `prenom`,
    DROP COLUMN `sexe`,
    DROP COLUMN `telephone`,
    ADD COLUMN `address` TEXT NULL,
    ADD COLUMN `birthDate` DATETIME(3) NULL,
    ADD COLUMN `city` VARCHAR(191) NULL,
    ADD COLUMN `email` VARCHAR(191) NULL,
    ADD COLUMN `emergencyPhone` VARCHAR(191) NULL,
    ADD COLUMN `fileNumber` VARCHAR(191) NOT NULL,
    ADD COLUMN `firstName` VARCHAR(191) NOT NULL,
    ADD COLUMN `gender` ENUM('MALE', 'FEMALE') NOT NULL,
    ADD COLUMN `isActive` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `lastName` VARCHAR(191) NOT NULL,
    ADD COLUMN `notes` TEXT NULL,
    ADD COLUMN `phone` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `users` DROP COLUMN `nom`,
    DROP COLUMN `prenom`,
    ADD COLUMN `firstName` VARCHAR(191) NOT NULL,
    ADD COLUMN `isActive` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `lastLogin` DATETIME(3) NULL,
    ADD COLUMN `lastName` VARCHAR(191) NOT NULL,
    ADD COLUMN `phone` VARCHAR(191) NULL,
    MODIFY `role` ENUM('ADMIN', 'LAB_MANAGER', 'VALIDATOR', 'TECHNICIAN', 'RECEPTIONIST') NOT NULL DEFAULT 'TECHNICIAN';

-- DropTable
DROP TABLE `consommables`;

-- DropTable
DROP TABLE `controle_qualite`;

-- DropTable
DROP TABLE `mouvements_stock`;

-- DropTable
DROP TABLE `reactifs`;

-- DropTable
DROP TABLE `resultats`;

-- CreateTable
CREATE TABLE `test_catalog` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `code` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `nameAr` VARCHAR(191) NULL,
    `nameFr` VARCHAR(191) NULL,
    `category` ENUM('HEMATOLOGY', 'BIOCHEMISTRY', 'IMMUNOLOGY', 'MICROBIOLOGY', 'SEROLOGY', 'HORMONES', 'PARASITOLOGY', 'OTHER') NOT NULL,
    `unit` VARCHAR(191) NULL,
    `minMale` DECIMAL(10, 3) NULL,
    `maxMale` DECIMAL(10, 3) NULL,
    `minFemale` DECIMAL(10, 3) NULL,
    `maxFemale` DECIMAL(10, 3) NULL,
    `minChild` DECIMAL(10, 3) NULL,
    `maxChild` DECIMAL(10, 3) NULL,
    `price` DECIMAL(10, 2) NULL,
    `method` VARCHAR(191) NULL,
    `device` VARCHAR(191) NULL,
    `turnaroundTime` INTEGER NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `requiresQC` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `test_catalog_code_key`(`code`),
    INDEX `test_catalog_code_idx`(`code`),
    INDEX `test_catalog_category_idx`(`category`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `results` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `analysisId` INTEGER NOT NULL,
    `testId` INTEGER NOT NULL,
    `value` VARCHAR(191) NULL,
    `numericValue` DECIMAL(10, 3) NULL,
    `unit` VARCHAR(191) NULL,
    `referenceMin` DECIMAL(10, 3) NULL,
    `referenceMax` DECIMAL(10, 3) NULL,
    `interpretation` ENUM('NORMAL', 'LOW', 'HIGH', 'CRITICAL_LOW', 'CRITICAL_HIGH', 'INDETERMINATE') NOT NULL DEFAULT 'NORMAL',
    `technicianId` INTEGER NULL,
    `validatorId` INTEGER NULL,
    `enteredAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `validatedAt` DATETIME(3) NULL,
    `comment` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `results_analysisId_idx`(`analysisId`),
    INDEX `results_testId_idx`(`testId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `control_lots` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `lotNumber` VARCHAR(191) NOT NULL,
    `testId` INTEGER NOT NULL,
    `level` ENUM('LEVEL_1', 'LEVEL_2', 'LEVEL_3') NOT NULL,
    `targetValue` DECIMAL(10, 3) NOT NULL,
    `standardDev` DECIMAL(10, 3) NOT NULL,
    `openedDate` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `expiryDate` DATETIME(3) NOT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `control_lots_lotNumber_key`(`lotNumber`),
    INDEX `control_lots_lotNumber_idx`(`lotNumber`),
    INDEX `control_lots_testId_idx`(`testId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `quality_controls` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `controlLotId` INTEGER NOT NULL,
    `testId` INTEGER NOT NULL,
    `userId` INTEGER NOT NULL,
    `qcDate` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `measuredValue` DECIMAL(10, 3) NOT NULL,
    `zScore` DECIMAL(10, 3) NULL,
    `bias` DECIMAL(10, 3) NULL,
    `cv` DECIMAL(10, 3) NULL,
    `status` ENUM('ACCEPTED', 'WARNING', 'REJECTED', 'INVESTIGATING') NOT NULL DEFAULT 'ACCEPTED',
    `violatedRule` VARCHAR(191) NULL,
    `actionTaken` TEXT NULL,
    `comment` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `quality_controls_qcDate_idx`(`qcDate`),
    INDEX `quality_controls_testId_idx`(`testId`),
    INDEX `quality_controls_controlLotId_idx`(`controlLotId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `reagents` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `code` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `reference` VARCHAR(191) NULL,
    `supplier` VARCHAR(191) NULL,
    `lotNumber` VARCHAR(191) NULL,
    `expiryDate` DATETIME(3) NULL,
    `currentStock` INTEGER NOT NULL DEFAULT 0,
    `minimumStock` INTEGER NOT NULL DEFAULT 0,
    `maximumStock` INTEGER NULL,
    `unit` ENUM('PIECE', 'BOX', 'BOTTLE', 'LITER', 'ML', 'KG', 'GRAM', 'TEST') NOT NULL,
    `unitPrice` DECIMAL(10, 2) NULL,
    `location` VARCHAR(191) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `reagents_code_key`(`code`),
    INDEX `reagents_code_idx`(`code`),
    INDEX `reagents_expiryDate_idx`(`expiryDate`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `consumables` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `code` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `category` ENUM('TUBES', 'NEEDLES', 'GLOVES', 'DISINFECTANT', 'STATIONERY', 'OTHER') NOT NULL,
    `currentStock` INTEGER NOT NULL DEFAULT 0,
    `minimumStock` INTEGER NOT NULL DEFAULT 0,
    `unit` ENUM('PIECE', 'BOX', 'BOTTLE', 'LITER', 'ML', 'KG', 'GRAM', 'TEST') NOT NULL,
    `unitPrice` DECIMAL(10, 2) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `consumables_code_key`(`code`),
    INDEX `consumables_code_idx`(`code`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `stock_movements` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `itemType` ENUM('REAGENT', 'CONSUMABLE') NOT NULL,
    `reagentId` INTEGER NULL,
    `consumableId` INTEGER NULL,
    `movementType` ENUM('RECEIPT', 'USAGE', 'ADJUSTMENT', 'EXPIRED', 'LOST') NOT NULL,
    `quantity` INTEGER NOT NULL,
    `stockAfter` INTEGER NOT NULL,
    `movementDate` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `userId` INTEGER NULL,
    `reason` VARCHAR(191) NULL,
    `invoiceNumber` VARCHAR(191) NULL,
    `comment` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `stock_movements_movementDate_idx`(`movementDate`),
    INDEX `stock_movements_itemType_idx`(`itemType`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `audit_logs` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NULL,
    `action` VARCHAR(191) NOT NULL,
    `entity` VARCHAR(191) NOT NULL,
    `entityId` INTEGER NULL,
    `oldValue` JSON NULL,
    `newValue` JSON NULL,
    `ipAddress` VARCHAR(191) NULL,
    `userAgent` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `audit_logs_userId_idx`(`userId`),
    INDEX `audit_logs_entity_entityId_idx`(`entity`, `entityId`),
    INDEX `audit_logs_createdAt_idx`(`createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `settings` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `key` VARCHAR(191) NOT NULL,
    `value` TEXT NOT NULL,
    `category` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `settings_key_key`(`key`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE UNIQUE INDEX `analyses_orderNumber_key` ON `analyses`(`orderNumber`);

-- CreateIndex
CREATE INDEX `analyses_orderNumber_idx` ON `analyses`(`orderNumber`);

-- CreateIndex
CREATE INDEX `analyses_receivedDate_idx` ON `analyses`(`receivedDate`);

-- CreateIndex
CREATE INDEX `analyses_status_idx` ON `analyses`(`status`);

-- CreateIndex
CREATE UNIQUE INDEX `patients_fileNumber_key` ON `patients`(`fileNumber`);

-- CreateIndex
CREATE INDEX `patients_lastName_firstName_idx` ON `patients`(`lastName`, `firstName`);

-- CreateIndex
CREATE INDEX `patients_fileNumber_idx` ON `patients`(`fileNumber`);

-- CreateIndex
CREATE INDEX `users_email_idx` ON `users`(`email`);

-- AddForeignKey
ALTER TABLE `analyses` ADD CONSTRAINT `analyses_technicianId_fkey` FOREIGN KEY (`technicianId`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `results` ADD CONSTRAINT `results_analysisId_fkey` FOREIGN KEY (`analysisId`) REFERENCES `analyses`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `results` ADD CONSTRAINT `results_testId_fkey` FOREIGN KEY (`testId`) REFERENCES `test_catalog`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `results` ADD CONSTRAINT `results_technicianId_fkey` FOREIGN KEY (`technicianId`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `results` ADD CONSTRAINT `results_validatorId_fkey` FOREIGN KEY (`validatorId`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `control_lots` ADD CONSTRAINT `control_lots_testId_fkey` FOREIGN KEY (`testId`) REFERENCES `test_catalog`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `quality_controls` ADD CONSTRAINT `quality_controls_controlLotId_fkey` FOREIGN KEY (`controlLotId`) REFERENCES `control_lots`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `quality_controls` ADD CONSTRAINT `quality_controls_testId_fkey` FOREIGN KEY (`testId`) REFERENCES `test_catalog`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `quality_controls` ADD CONSTRAINT `quality_controls_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `stock_movements` ADD CONSTRAINT `stock_movements_reagentId_fkey` FOREIGN KEY (`reagentId`) REFERENCES `reagents`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `stock_movements` ADD CONSTRAINT `stock_movements_consumableId_fkey` FOREIGN KEY (`consumableId`) REFERENCES `consumables`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `stock_movements` ADD CONSTRAINT `stock_movements_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `audit_logs` ADD CONSTRAINT `audit_logs_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
