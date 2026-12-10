UPDATE `lecturas` SET `fecha_hora` = TIMESTAMP(`fecha`, MAKETIME(`horas`, `minutos`, `segundos`));
