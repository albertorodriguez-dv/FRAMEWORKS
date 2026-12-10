-- CreateTable
CREATE TABLE `roles` (
    `id` INTEGER NOT NULL,
    `nombre` VARCHAR(50) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `estancias` (
    `codigo_estancia` VARCHAR(8) NOT NULL,
    `metros` INTEGER NULL,
    `n_radiadores` INTEGER NULL,

    PRIMARY KEY (`codigo_estancia`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `usuarios` (
    `email` VARCHAR(100) NOT NULL,
    `nombre` VARCHAR(50) NULL,
    `apellidos` VARCHAR(50) NULL,
    `password` VARCHAR(255) NOT NULL,
    `id_rol` INTEGER NOT NULL,

    INDEX `fk_usuarios_rol`(`id_rol`),
    PRIMARY KEY (`email`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `temperatura_programada` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `temperatura_confort` DECIMAL(4, 1) NULL,
    `fecha` DATE NULL,
    `horas` TINYINT NULL,
    `minutos` TINYINT NULL,
    `segundos` TINYINT NULL,
    `codigo_estancia` VARCHAR(8) NOT NULL,

    INDEX `fk_tempprog_estancia`(`codigo_estancia`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `lecturas` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `temperatura_aula` DECIMAL(4, 1) NULL,
    `humedad_aula` DECIMAL(4, 1) NULL,
    `fecha` DATE NULL,
    `horas` TINYINT NULL,
    `minutos` TINYINT NULL,
    `segundos` TINYINT NULL,
    `codigo_estancia` VARCHAR(8) NOT NULL,

    INDEX `fk_lecturas_estancia`(`codigo_estancia`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `estados_radiadores` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `estado_radiadores` VARCHAR(3) NOT NULL,
    `fecha` DATE NULL,
    `horas` TINYINT NULL,
    `minutos` TINYINT NULL,
    `segundos` TINYINT NULL,
    `codigo_estancia` VARCHAR(8) NOT NULL,

    INDEX `fk_estrad_estancia`(`codigo_estancia`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `estados_caldera` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `estado_caldera` VARCHAR(3) NOT NULL,
    `fecha` DATE NULL,
    `horas` TINYINT NULL,
    `minutos` TINYINT NULL,
    `segundos` TINYINT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `usuarios` ADD CONSTRAINT `fk_usuarios_rol` FOREIGN KEY (`id_rol`) REFERENCES `roles`(`id`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `temperatura_programada` ADD CONSTRAINT `fk_tempprog_estancia` FOREIGN KEY (`codigo_estancia`) REFERENCES `estancias`(`codigo_estancia`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `lecturas` ADD CONSTRAINT `fk_lecturas_estancia` FOREIGN KEY (`codigo_estancia`) REFERENCES `estancias`(`codigo_estancia`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `estados_radiadores` ADD CONSTRAINT `fk_estrad_estancia` FOREIGN KEY (`codigo_estancia`) REFERENCES `estancias`(`codigo_estancia`) ON DELETE RESTRICT ON UPDATE RESTRICT;
