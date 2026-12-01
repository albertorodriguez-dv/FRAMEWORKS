-- CreateTable
CREATE TABLE `cultivos` (
    `id_cultivo` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(50) NOT NULL,
    `temperatura_min` DECIMAL(4, 1) NOT NULL,
    `temperatura_max` DECIMAL(4, 1) NOT NULL,
    `humedad_suelo_min` DECIMAL(4, 1) NOT NULL,
    `humedad_suelo_max` DECIMAL(4, 1) NOT NULL,

    UNIQUE INDEX `uq_cultivos_nombre`(`nombre`),
    PRIMARY KEY (`id_cultivo`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `estados_bomba` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `estado` ENUM('ON', 'OFF') NOT NULL,
    `fecha` DATE NOT NULL,
    `hora` TIME(0) NOT NULL,

    INDEX `ix_bomba_momento`(`fecha`, `hora`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `estados_valvula` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `codigo_zona` VARCHAR(10) NOT NULL,
    `estado` ENUM('ABIERTA', 'CERRADA') NOT NULL,
    `fecha` DATE NOT NULL,
    `hora` TIME(0) NOT NULL,
    `motivo` ENUM('AUTOMATICO', 'MANUAL') NOT NULL DEFAULT 'AUTOMATICO',
    `id_usuario` INTEGER NULL,

    INDEX `fk_valvula_usuario`(`id_usuario`),
    INDEX `ix_valvula_zona_momento`(`codigo_zona`, `fecha`, `hora`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `lecturas` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `codigo_zona` VARCHAR(10) NOT NULL,
    `fecha` DATE NOT NULL,
    `hora` TIME(0) NOT NULL,
    `temperatura_c` DECIMAL(4, 1) NULL,
    `humedad_suelo` DECIMAL(4, 1) NULL,
    `litros` DECIMAL(6, 2) NOT NULL DEFAULT 0.00,

    UNIQUE INDEX `uq_lecturas_zona_momento`(`codigo_zona`, `fecha`, `hora`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `roles` (
    `id_rol` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(20) NOT NULL,
    `descripcion` VARCHAR(150) NOT NULL,

    UNIQUE INDEX `uq_roles_nombre`(`nombre`),
    PRIMARY KEY (`id_rol`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `umbrales_riego` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `codigo_zona` VARCHAR(10) NOT NULL,
    `humedad_seca` DECIMAL(4, 1) NOT NULL,
    `humedad_objetivo` DECIMAL(4, 1) NOT NULL,
    `fecha_hora` DATETIME(0) NOT NULL,
    `id_usuario` INTEGER NULL,

    INDEX `fk_umbrales_usuario`(`id_usuario`),
    INDEX `ix_umbrales_zona`(`codigo_zona`, `id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `usuarios` (
    `id_usuario` INTEGER NOT NULL AUTO_INCREMENT,
    `email` VARCHAR(100) NOT NULL,
    `nombre` VARCHAR(80) NOT NULL,
    `password` VARCHAR(100) NOT NULL,
    `id_rol` INTEGER NOT NULL,
    `creado_el` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `uq_usuarios_email`(`email`),
    INDEX `fk_usuarios_rol`(`id_rol`),
    PRIMARY KEY (`id_usuario`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `zonas` (
    `codigo_zona` VARCHAR(10) NOT NULL,
    `nombre` VARCHAR(60) NOT NULL,
    `id_cultivo` INTEGER NOT NULL,
    `superficie_m2` DECIMAL(6, 1) NOT NULL,
    `caudal_l_min` DECIMAL(5, 2) NOT NULL,

    INDEX `fk_zonas_cultivo`(`id_cultivo`),
    PRIMARY KEY (`codigo_zona`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `estados_valvula` ADD CONSTRAINT `fk_valvula_usuario` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios`(`id_usuario`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `estados_valvula` ADD CONSTRAINT `fk_valvula_zona` FOREIGN KEY (`codigo_zona`) REFERENCES `zonas`(`codigo_zona`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `lecturas` ADD CONSTRAINT `fk_lecturas_zona` FOREIGN KEY (`codigo_zona`) REFERENCES `zonas`(`codigo_zona`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `umbrales_riego` ADD CONSTRAINT `fk_umbrales_usuario` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios`(`id_usuario`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `umbrales_riego` ADD CONSTRAINT `fk_umbrales_zona` FOREIGN KEY (`codigo_zona`) REFERENCES `zonas`(`codigo_zona`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `usuarios` ADD CONSTRAINT `fk_usuarios_rol` FOREIGN KEY (`id_rol`) REFERENCES `roles`(`id_rol`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `zonas` ADD CONSTRAINT `fk_zonas_cultivo` FOREIGN KEY (`id_cultivo`) REFERENCES `cultivos`(`id_cultivo`) ON DELETE RESTRICT ON UPDATE RESTRICT;