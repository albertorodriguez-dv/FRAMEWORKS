-- CreateTable
CREATE TABLE `estancias` (
    `codigo` VARCHAR(10) NOT NULL,
    `n_radiadores` INTEGER NOT NULL,
    `temperatura_confort` DECIMAL(4, 1) NOT NULL,

    PRIMARY KEY (`codigo`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
