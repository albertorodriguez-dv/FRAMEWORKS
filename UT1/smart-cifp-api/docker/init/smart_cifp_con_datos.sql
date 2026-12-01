-- =====================================================================
-- Smart Building CIFP Nº 1 Cuenca - Base de datos IoT (con datos de prueba)
-- Versión corregida: nombres alineados con el diagrama entidad-relación V2,
-- claves ajenas reales, restricciones CHECK correctas, tipos y sintaxis MySQL/MariaDB.
-- Motor InnoDB (necesario para claves ajenas y CHECK). Codificación utf8mb4.
-- =====================================================================

CREATE DATABASE IF NOT EXISTS BBDDIoT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE BBDDIoT;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS temperatura_programada;
DROP TABLE IF EXISTS lecturas;
DROP TABLE IF EXISTS estados_radiadores;
DROP TABLE IF EXISTS estados_caldera;
DROP TABLE IF EXISTS usuarios;
DROP TABLE IF EXISTS estancias;
DROP TABLE IF EXISTS roles;
SET FOREIGN_KEY_CHECKS = 1;

-- ---------- Entidades independientes ----------

CREATE TABLE roles (
    id      INT PRIMARY KEY,
    nombre  VARCHAR(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE estancias (
    codigo_estancia  VARCHAR(8) PRIMARY KEY,
    metros           INT,
    n_radiadores     INT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- NOTA: la contraseña se almacena aquí en texto plano solo para las pruebas.
-- El hash (bcrypt) y la ampliación de este campo se realizan como migración en el back-end.
CREATE TABLE usuarios (
    email      VARCHAR(100) PRIMARY KEY,
    nombre     VARCHAR(50),
    apellidos  VARCHAR(50),
    password   VARCHAR(255) NOT NULL,
    id_rol     INT NOT NULL,
    CONSTRAINT fk_usuarios_rol FOREIGN KEY (id_rol) REFERENCES roles(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ---------- Entidades dependientes de estancias ----------

CREATE TABLE temperatura_programada (
    id                   INT AUTO_INCREMENT PRIMARY KEY,
    temperatura_confort  DECIMAL(4,1),
    fecha                DATE,
    horas                TINYINT,
    minutos              TINYINT,
    segundos             TINYINT,
    codigo_estancia      VARCHAR(8) NOT NULL,
    CONSTRAINT fk_tempprog_estancia FOREIGN KEY (codigo_estancia) REFERENCES estancias(codigo_estancia)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE lecturas (
    id                INT AUTO_INCREMENT PRIMARY KEY,
    temperatura_aula  DECIMAL(4,1),
    humedad_aula      DECIMAL(4,1),
    fecha             DATE,
    horas             TINYINT,
    minutos           TINYINT,
    segundos          TINYINT,
    codigo_estancia   VARCHAR(8) NOT NULL,
    CONSTRAINT fk_lecturas_estancia FOREIGN KEY (codigo_estancia) REFERENCES estancias(codigo_estancia)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE estados_radiadores (
    id                 INT AUTO_INCREMENT PRIMARY KEY,
    estado_radiadores  VARCHAR(3) NOT NULL,
    fecha              DATE,
    horas              TINYINT,
    minutos            TINYINT,
    segundos           TINYINT,
    codigo_estancia    VARCHAR(8) NOT NULL,
    CONSTRAINT chk_estado_radiadores CHECK (estado_radiadores IN ('ON','OFF')),
    CONSTRAINT fk_estrad_estancia FOREIGN KEY (codigo_estancia) REFERENCES estancias(codigo_estancia)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Estado global de la caldera: sin relación con estancias (según el diagrama).
CREATE TABLE estados_caldera (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    estado_caldera  VARCHAR(3) NOT NULL,
    fecha           DATE,
    horas           TINYINT,
    minutos         TINYINT,
    segundos        TINYINT,
    CONSTRAINT chk_estado_caldera CHECK (estado_caldera IN ('ON','OFF'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =====================================================================
-- DATOS DE PRUEBA
-- =====================================================================

-- Roles
INSERT INTO roles (id, nombre) VALUES (1, 'SUPERADMIN');
INSERT INTO roles (id, nombre) VALUES (2, 'ADMIN');
INSERT INTO roles (id, nombre) VALUES (3, 'REGISTRADO');

-- Usuarios (contraseñas en texto plano solo para pruebas)
INSERT INTO usuarios (email, nombre, apellidos, password, id_rol) VALUES ('super@gmail.com', 'super', 'man', 'superadmin', 1);
INSERT INTO usuarios (email, nombre, apellidos, password, id_rol) VALUES ('admin@gmail.com', 'nomadmin', 'apeadmin', 'admin', 2);
INSERT INTO usuarios (email, nombre, apellidos, password, id_rol) VALUES ('user@gmail.com', 'nomuser', 'apeuser', 'user', 3);

-- Estancias
INSERT INTO estancias (codigo_estancia, metros, n_radiadores) VALUES ('A27', 30, 2);
INSERT INTO estancias (codigo_estancia, metros, n_radiadores) VALUES ('A26', 45, 3);
INSERT INTO estancias (codigo_estancia, metros, n_radiadores) VALUES ('A25', 40, 3);
INSERT INTO estancias (codigo_estancia, metros, n_radiadores) VALUES ('A24', 40, 3);
INSERT INTO estancias (codigo_estancia, metros, n_radiadores) VALUES ('A23', 35, 3);

-- Estados de las válvulas de los radiadores por estancia
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-02', 'ON', 7, 30,00, 'A27');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-02', 'OFF', 9,00,00, 'A27');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-02', 'ON', 11,20,00, 'A27');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-02', 'OFF', 13, 45,00, 'A27');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-02', 'ON', 15, 30,00, 'A27');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-02', 'OFF', 18, 10,00, 'A27');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-02', 'ON', 20, 00,00, 'A27');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-02', 'OFF', 21, 00,00, 'A27');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-03', 'ON', 7, 40,00, 'A27');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-03', 'OFF', 8, 30,00, 'A27');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-03', 'ON', 10, 50,00, 'A27');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-03', 'OFF', 13, 20,00, 'A27');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-02', 'ON', 8, 30,00, 'A26');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-02', 'OFF', 9,30,00, 'A26');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-02', 'ON', 10,20,00, 'A26');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-02', 'OFF', 12, 15,00, 'A26');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-02', 'ON', 16, 30,00, 'A26');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-02', 'OFF', 18, 50,00, 'A26');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-02', 'ON', 19, 00,00, 'A26');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-02', 'OFF', 20, 30,00, 'A26');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-03', 'ON', 7, 30,00, 'A26');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-03', 'OFF', 9, 30,00, 'A26');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-03', 'ON', 12, 50,00, 'A26');
INSERT INTO estados_radiadores (fecha, estado_radiadores, horas, minutos, segundos, codigo_estancia) VALUES ('2024-12-03', 'OFF', 12, 30,00, 'A26');

-- Lecturas de temperatura y humedad por estancia
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,30,'2024-12-02', 7, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,30,'2024-12-02', 8,00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,30,'2024-12-02', 8,30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,30,'2024-12-02', 9, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,30,'2024-12-02', 9, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,40,'2024-12-02', 10, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,50,'2024-12-02', 10, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,60,'2024-12-02', 11, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,40,'2024-12-02', 11, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,40,'2024-12-02', 12, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,40,'2024-12-02', 12, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,40,'2024-12-02', 13, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,30,'2024-12-02', 13, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,30,'2024-12-02', 14,00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,30,'2024-12-02', 14,30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,30,'2024-12-02', 15, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,30,'2024-12-02', 15, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,30,'2024-12-02', 16, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,40,'2024-12-02', 16, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,45,'2024-12-02', 17, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,40,'2024-12-02', 17, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,40,'2024-12-02', 18, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,50,'2024-12-02', 18, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,50,'2024-12-02', 19, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,50,'2024-12-02', 19, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,40,'2024-12-02', 20,00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,40,'2024-12-02', 20,30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,40,'2024-12-02', 21, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,40,'2024-12-02', 21, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,30,'2024-12-03', 7, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,30,'2024-12-03', 8,00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,40,'2024-12-03', 8,30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,50,'2024-12-03', 9, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,50,'2024-12-03', 9, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,50,'2024-12-03', 10, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,70,'2024-12-03', 10, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,60,'2024-12-03', 11, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (22,50,'2024-12-03', 11, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,40,'2024-12-03', 12, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,30,'2024-12-03', 12, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,40,'2024-12-03', 13, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,40,'2024-12-03', 13, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,45,'2024-12-03', 14,00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,45,'2024-12-03', 14,30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,40,'2024-12-03', 15, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,30,'2024-12-03', 15, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,25,'2024-12-03', 16, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,40,'2024-12-03', 16, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,45,'2024-12-03', 17, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,50,'2024-12-03', 17, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,60,'2024-12-03', 18, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,50,'2024-12-03', 18, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,40,'2024-12-03', 19, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,50,'2024-12-03', 19, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,50,'2024-12-03', 20,00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,40,'2024-12-03', 20,30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,40,'2024-12-03', 21, 00,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,40,'2024-12-03', 21, 30,00, 'A27');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,20,'2024-12-02', 7, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,30,'2024-12-02', 8,00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,40,'2024-12-02', 8,30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,50,'2024-12-02', 9, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,50,'2024-12-02', 9, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,50,'2024-12-02', 10, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,60,'2024-12-02', 10, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,65,'2024-12-02', 11, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (23,50,'2024-12-02', 11, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,40,'2024-12-02', 12, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,30,'2024-12-02', 12, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,40,'2024-12-02', 13, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,40,'2024-12-02', 13, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,45,'2024-12-02', 14,00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,40,'2024-12-02', 14,30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,40,'2024-12-02', 15, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,30,'2024-12-02', 15, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,30,'2024-12-02', 16, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,40,'2024-12-02', 16, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,45,'2024-12-02', 17, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,50,'2024-12-02', 17, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,60,'2024-12-02', 18, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,50,'2024-12-02', 18, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,40,'2024-12-02', 19, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,50,'2024-12-02', 19, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,50,'2024-12-02', 20,00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,40,'2024-12-02', 20,30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,40,'2024-12-02', 21, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,40,'2024-12-02', 21, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,20,'2024-12-03', 7, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,30,'2024-12-03', 8,00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,45,'2024-12-03', 8,30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,50,'2024-12-03', 9, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,50,'2024-12-03', 9, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,50,'2024-12-03', 10, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,60,'2024-12-03', 10, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,65,'2024-12-03', 11, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (22,50,'2024-12-03', 11, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,40,'2024-12-03', 12, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,30,'2024-12-03', 12, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,40,'2024-12-03', 13, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,40,'2024-12-03', 13, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,45,'2024-12-03', 14,00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,40,'2024-12-03', 14,30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,30,'2024-12-03', 15, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,20,'2024-12-03', 15, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,30,'2024-12-03', 16, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,40,'2024-12-03', 16, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,45,'2024-12-03', 17, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (22,50,'2024-12-03', 17, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,60,'2024-12-03', 18, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,70,'2024-12-03', 18, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,40,'2024-12-03', 19, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,50,'2024-12-03', 19, 30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,50,'2024-12-03', 20,00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,60,'2024-12-03', 20,30,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,60,'2024-12-03', 21, 00,00, 'A26');
INSERT INTO lecturas (temperatura_aula, humedad_aula, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,40,'2024-12-03', 21, 30,00, 'A26');

-- Temperatura de confort programada por estancia
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,'2024-12-02', 7, 30,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,'2024-12-02', 8,00,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,'2024-12-02', 10, 30,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,'2024-12-02', 11, 30,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,'2024-12-02', 12, 00,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,'2024-12-02', 14,30,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,'2024-12-02', 16, 00,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,'2024-12-02', 17, 30,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,'2024-12-02', 19, 00,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,'2024-12-02', 20,00,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,'2024-12-03', 7, 30,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,'2024-12-03', 8,00,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,'2024-12-03', 9, 00,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,'2024-12-03', 9, 30,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,'2024-12-03', 10, 00,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,'2024-12-03', 11, 00,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (22,'2024-12-03', 11, 30,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,'2024-12-03', 12, 00,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,'2024-12-03', 12, 30,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,'2024-12-03', 14,00,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,'2024-12-03', 14,30,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,'2024-12-03', 16, 00,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,'2024-12-03', 17, 00,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,'2024-12-03', 18, 00,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,'2024-12-03', 20,00,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,'2024-12-03', 21, 30,00, 'A27');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,'2024-12-02', 7, 30,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,'2024-12-02', 8,00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,'2024-12-02', 8,30,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,'2024-12-02', 9, 00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,'2024-12-02', 9, 30,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,'2024-12-02', 10, 00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,'2024-12-02', 11, 00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (23,'2024-12-02', 11, 30,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,'2024-12-02', 12, 00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,'2024-12-02', 12, 30,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,'2024-12-02', 14,00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,'2024-12-02', 14,30,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,'2024-12-02', 15, 30,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,'2024-12-02', 16, 00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,'2024-12-02', 17, 00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,'2024-12-02', 18, 00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,'2024-12-02', 20,00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,'2024-12-02', 20,30,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,'2024-12-02', 21, 00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,'2024-12-02', 21, 30,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,'2024-12-03', 7, 30,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,'2024-12-03', 8,00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,'2024-12-03', 8,30,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,'2024-12-03', 9, 00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,'2024-12-03', 9, 30,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,'2024-12-03', 10, 00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,'2024-12-03', 10, 30,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,'2024-12-03', 11, 00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (22,'2024-12-03', 11, 30,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,'2024-12-03', 12, 00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (19,'2024-12-03', 12, 30,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,'2024-12-03', 14,00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,'2024-12-03', 14,30,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,'2024-12-03', 16, 00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,'2024-12-03', 17, 00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (22,'2024-12-03', 17, 30,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (18,'2024-12-03', 18, 00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,'2024-12-03', 20,00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (21,'2024-12-03', 20,30,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (20,'2024-12-03', 21, 00,00, 'A26');
INSERT INTO temperatura_programada (temperatura_confort, fecha, horas, minutos, segundos, codigo_estancia) VALUES (17,'2024-12-03', 21, 30,00, 'A26');

-- Estados de la caldera (global)
INSERT INTO estados_caldera (fecha, estado_caldera, horas, minutos, segundos) VALUES ('2024-12-02', 'ON', 7, 30,00);
INSERT INTO estados_caldera (fecha, estado_caldera, horas, minutos, segundos) VALUES ('2024-12-02', 'OFF', 14,00,00);
INSERT INTO estados_caldera (fecha, estado_caldera, horas, minutos, segundos) VALUES ('2024-12-02', 'ON', 15,00,00);
INSERT INTO estados_caldera (fecha, estado_caldera, horas, minutos, segundos) VALUES ('2024-12-02', 'OFF', 20, 30,00);
INSERT INTO estados_caldera (fecha, estado_caldera, horas, minutos, segundos) VALUES ('2024-12-03', 'ON', 7, 40,00);
INSERT INTO estados_caldera (fecha, estado_caldera, horas, minutos, segundos) VALUES ('2024-12-03', 'OFF', 13, 45,00);
INSERT INTO estados_caldera (fecha, estado_caldera, horas, minutos, segundos) VALUES ('2024-12-03', 'ON', 16, 00,00);
INSERT INTO estados_caldera (fecha, estado_caldera, horas, minutos, segundos) VALUES ('2024-12-03', 'OFF', 19, 50,00);

COMMIT;
