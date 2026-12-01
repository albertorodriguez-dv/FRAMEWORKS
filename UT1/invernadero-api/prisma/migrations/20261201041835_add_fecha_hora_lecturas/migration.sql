-- AlterTable
ALTER TABLE `lecturas` ADD COLUMN `fecha_hora` DATETIME(3) NULL;

UPDATE `lecturas`
SET `fecha_hora` = TIMESTAMP(`fecha`, `hora`);