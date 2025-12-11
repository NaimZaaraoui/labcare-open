-- CreateTable
CREATE TABLE `users` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `email` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `nom` VARCHAR(191) NOT NULL,
    `prenom` VARCHAR(191) NOT NULL,
    `role` ENUM('ADMIN', 'TECHNICIEN') NOT NULL DEFAULT 'TECHNICIEN',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `users_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `patients` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `numeroDossier` VARCHAR(191) NOT NULL,
    `nom` VARCHAR(191) NOT NULL,
    `prenom` VARCHAR(191) NULL,
    `dateNaissance` DATETIME(3) NULL,
    `age` INTEGER NULL,
    `sexe` ENUM('M', 'F') NOT NULL,
    `telephone` VARCHAR(191) NULL,
    `adresse` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `patients_numeroDossier_key`(`numeroDossier`),
    INDEX `patients_nom_idx`(`nom`),
    INDEX `patients_numeroDossier_idx`(`numeroDossier`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `analyses` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `patientId` INTEGER NOT NULL,
    `dateAnalyse` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `technicien` VARCHAR(191) NULL,
    `statut` ENUM('EN_ATTENTE', 'EN_COURS', 'TERMINE') NOT NULL DEFAULT 'EN_ATTENTE',
    `notes` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `analyses_patientId_idx`(`patientId`),
    INDEX `analyses_dateAnalyse_idx`(`dateAnalyse`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `resultats` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `analyseId` INTEGER NOT NULL,
    `testName` VARCHAR(191) NOT NULL,
    `valeur` VARCHAR(191) NULL,
    `unite` VARCHAR(191) NULL,
    `valeurMin` DECIMAL(10, 2) NULL,
    `valeurMax` DECIMAL(10, 2) NULL,
    `statutValidation` ENUM('NORMAL', 'ANORMAL', 'CRITIQUE') NOT NULL DEFAULT 'NORMAL',
    `commentaire` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `resultats_testName_idx`(`testName`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `reactifs` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nom` VARCHAR(191) NOT NULL,
    `reference` VARCHAR(191) NULL,
    `fournisseur` VARCHAR(191) NULL,
    `stockActuel` INTEGER NOT NULL DEFAULT 0,
    `unite` VARCHAR(191) NOT NULL,
    `seuilAlerte` INTEGER NOT NULL,
    `datePeremption` DATETIME(3) NULL,
    `prixUnitaire` DECIMAL(10, 2) NULL,
    `numeroLot` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `reactifs_nom_idx`(`nom`),
    INDEX `reactifs_datePeremption_idx`(`datePeremption`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `consommables` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nom` VARCHAR(191) NOT NULL,
    `categorie` VARCHAR(191) NULL,
    `stockActuel` INTEGER NOT NULL DEFAULT 0,
    `unite` VARCHAR(191) NOT NULL,
    `seuilAlerte` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mouvements_stock` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `typeItem` ENUM('REACTIF', 'CONSOMMABLE') NOT NULL,
    `itemId` INTEGER NOT NULL,
    `typeMouvement` ENUM('ENTREE', 'SORTIE') NOT NULL,
    `quantite` INTEGER NOT NULL,
    `dateMouvement` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `utilisateur` VARCHAR(191) NULL,
    `commentaire` TEXT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `controle_qualite` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `dateCQ` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `testName` VARCHAR(191) NOT NULL,
    `valeurMesuree` DECIMAL(10, 3) NOT NULL,
    `valeurCible` DECIMAL(10, 3) NOT NULL,
    `ecartType` DECIMAL(10, 3) NOT NULL,
    `zScore` DECIMAL(10, 3) NULL,
    `statut` ENUM('ACCEPTE', 'REJETE', 'ALERTE') NOT NULL DEFAULT 'ACCEPTE',
    `numeroLotControle` VARCHAR(191) NULL,
    `commentaire` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `controle_qualite_dateCQ_idx`(`dateCQ`),
    INDEX `controle_qualite_testName_idx`(`testName`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `analyses` ADD CONSTRAINT `analyses_patientId_fkey` FOREIGN KEY (`patientId`) REFERENCES `patients`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `resultats` ADD CONSTRAINT `resultats_analyseId_fkey` FOREIGN KEY (`analyseId`) REFERENCES `analyses`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mouvements_stock` ADD CONSTRAINT `mouvements_stock_reactif_fkey` FOREIGN KEY (`itemId`) REFERENCES `reactifs`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mouvements_stock` ADD CONSTRAINT `mouvements_stock_consommable_fkey` FOREIGN KEY (`itemId`) REFERENCES `consommables`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
