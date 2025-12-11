-- CreateTable
CREATE TABLE `users` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `email` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `firstName` VARCHAR(191) NOT NULL,
    `lastName` VARCHAR(191) NOT NULL,
    `role` ENUM('ADMIN', 'LAB_MANAGER', 'VALIDATOR', 'TECHNICIAN', 'RECEPTIONIST') NOT NULL DEFAULT 'TECHNICIAN',
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `phone` VARCHAR(191) NULL,
    `lastLogin` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `users_email_key`(`email`),
    INDEX `users_email_idx`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `patients` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `fileNumber` VARCHAR(191) NOT NULL,
    `firstName` VARCHAR(191) NOT NULL,
    `lastName` VARCHAR(191) NOT NULL,
    `birthDate` DATETIME(3) NULL,
    `age` INTEGER NULL,
    `gender` ENUM('MALE', 'FEMALE') NOT NULL,
    `phone` VARCHAR(191) NULL,
    `emergencyPhone` VARCHAR(191) NULL,
    `address` TEXT NULL,
    `city` VARCHAR(191) NULL,
    `email` VARCHAR(191) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `notes` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `patients_fileNumber_key`(`fileNumber`),
    INDEX `patients_lastName_firstName_idx`(`lastName`, `firstName`),
    INDEX `patients_fileNumber_idx`(`fileNumber`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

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
CREATE TABLE `analyses` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `orderNumber` VARCHAR(191) NOT NULL,
    `patientId` INTEGER NOT NULL,
    `technicianId` INTEGER NULL,
    `receivedDate` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `collectionDate` DATETIME(3) NULL,
    `performedDate` DATETIME(3) NULL,
    `validatedDate` DATETIME(3) NULL,
    `status` ENUM('PENDING', 'IN_PROGRESS', 'COMPLETED', 'VALIDATED', 'DELIVERED', 'CANCELLED') NOT NULL DEFAULT 'PENDING',
    `isUrgent` BOOLEAN NOT NULL DEFAULT false,
    `prescribingDoctor` VARCHAR(191) NULL,
    `referringDept` VARCHAR(191) NULL,
    `notes` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `analyses_orderNumber_key`(`orderNumber`),
    INDEX `analyses_orderNumber_idx`(`orderNumber`),
    INDEX `analyses_patientId_idx`(`patientId`),
    INDEX `analyses_receivedDate_idx`(`receivedDate`),
    INDEX `analyses_status_idx`(`status`),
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

-- AddForeignKey
ALTER TABLE `analyses` ADD CONSTRAINT `analyses_patientId_fkey` FOREIGN KEY (`patientId`) REFERENCES `patients`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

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
