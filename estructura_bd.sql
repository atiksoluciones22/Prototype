-- Script de estructura de base de datos para Portal VIPs Ho-Tech
-- Creado: 2025-03-28

-- Configuración inicial
SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- -----------------------------------------------------
-- Tabla `empresas`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `empresas` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `nombre` VARCHAR(100) NOT NULL,
  `rif` VARCHAR(20) NOT NULL,
  `direccion` TEXT NULL,
  `telefono` VARCHAR(20) NULL,
  `email` VARCHAR(100) NULL,
  `logo` VARCHAR(255) NULL,
  `activo` TINYINT(1) NOT NULL DEFAULT 1,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `rif_UNIQUE` (`rif` ASC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `sucursales`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `sucursales` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `empresa_id` INT NOT NULL,
  `nombre` VARCHAR(100) NOT NULL,
  `ubicacion` VARCHAR(100) NOT NULL,
  `direccion` TEXT NULL,
  `telefono` VARCHAR(20) NULL,
  `email` VARCHAR(100) NULL,
  `activo` TINYINT(1) NOT NULL DEFAULT 1,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `fk_sucursales_empresas_idx` (`empresa_id` ASC),
  CONSTRAINT `fk_sucursales_empresas`
    FOREIGN KEY (`empresa_id`)
    REFERENCES `empresas` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `departamentos`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `departamentos` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `nombre` VARCHAR(100) NOT NULL,
  `descripcion` TEXT NULL,
  `activo` TINYINT(1) NOT NULL DEFAULT 1,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `roles`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `roles` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `nombre` VARCHAR(50) NOT NULL,
  `descripcion` TEXT NULL,
  `permisos` JSON NULL,
  `activo` TINYINT(1) NOT NULL DEFAULT 1,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `nombre_UNIQUE` (`nombre` ASC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `empleados`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `empleados` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `codigo` VARCHAR(20) NOT NULL,
  `nombre` VARCHAR(100) NOT NULL,
  `apellido` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `telefono` VARCHAR(20) NULL,
  `departamento_id` INT NOT NULL,
  `sucursal_id` INT NOT NULL,
  `puesto` VARCHAR(100) NULL,
  `fecha_ingreso` DATE NULL,
  `fecha_nacimiento` DATE NULL,
  `genero` ENUM('M', 'F', 'O') NULL,
  `direccion` TEXT NULL,
  `foto` VARCHAR(255) NULL,
  `activo` TINYINT(1) NOT NULL DEFAULT 1,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `codigo_UNIQUE` (`codigo` ASC),
  UNIQUE INDEX `email_UNIQUE` (`email` ASC),
  INDEX `fk_empleados_departamentos_idx` (`departamento_id` ASC),
  INDEX `fk_empleados_sucursales_idx` (`sucursal_id` ASC),
  CONSTRAINT `fk_empleados_departamentos`
    FOREIGN KEY (`departamento_id`)
    REFERENCES `departamentos` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_empleados_sucursales`
    FOREIGN KEY (`sucursal_id`)
    REFERENCES `sucursales` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `usuarios`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `usuarios` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `empleado_id` INT NULL,
  `username` VARCHAR(50) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `rol_id` INT NOT NULL,
  `ultimo_login` TIMESTAMP NULL,
  `activo` TINYINT(1) NOT NULL DEFAULT 1,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `username_UNIQUE` (`username` ASC),
  UNIQUE INDEX `email_UNIQUE` (`email` ASC),
  INDEX `fk_usuarios_empleados_idx` (`empleado_id` ASC),
  INDEX `fk_usuarios_roles_idx` (`rol_id` ASC),
  CONSTRAINT `fk_usuarios_empleados`
    FOREIGN KEY (`empleado_id`)
    REFERENCES `empleados` (`id`)
    ON DELETE SET NULL
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_usuarios_roles`
    FOREIGN KEY (`rol_id`)
    REFERENCES `roles` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `tipos_solicitud`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `tipos_solicitud` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `nombre` VARCHAR(100) NOT NULL,
  `descripcion` TEXT NULL,
  `icono` VARCHAR(50) NULL,
  `color` VARCHAR(20) NULL,
  `requiere_aprobacion` TINYINT(1) NOT NULL DEFAULT 1,
  `niveles_aprobacion` INT NOT NULL DEFAULT 1,
  `dias_maximo` INT NULL,
  `activo` TINYINT(1) NOT NULL DEFAULT 1,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `solicitudes`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `solicitudes` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `codigo` VARCHAR(20) NOT NULL,
  `tipo_solicitud_id` INT NOT NULL,
  `empleado_id` INT NOT NULL,
  `fecha_solicitud` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_inicio` DATE NULL,
  `fecha_fin` DATE NULL,
  `dias_solicitados` INT NULL,
  `motivo` VARCHAR(255) NOT NULL,
  `comentarios` TEXT NULL,
  `estado` ENUM('Pendiente', 'En Proceso', 'Aprobada', 'Rechazada', 'Cancelada') NOT NULL DEFAULT 'Pendiente',
  `prioridad` ENUM('Baja', 'Media', 'Alta') NOT NULL DEFAULT 'Media',
  `nivel_actual` INT NOT NULL DEFAULT 1,
  `dias_aprobados` INT NULL,
  `fecha_aprobacion` TIMESTAMP NULL,
  `fecha_rechazo` TIMESTAMP NULL,
  `motivo_rechazo` TEXT NULL,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `codigo_UNIQUE` (`codigo` ASC),
  INDEX `fk_solicitudes_tipos_solicitud_idx` (`tipo_solicitud_id` ASC),
  INDEX `fk_solicitudes_empleados_idx` (`empleado_id` ASC),
  INDEX `estado_idx` (`estado` ASC),
  CONSTRAINT `fk_solicitudes_tipos_solicitud`
    FOREIGN KEY (`tipo_solicitud_id`)
    REFERENCES `tipos_solicitud` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_solicitudes_empleados`
    FOREIGN KEY (`empleado_id`)
    REFERENCES `empleados` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `documentos_solicitud`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `documentos_solicitud` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `solicitud_id` INT NOT NULL,
  `nombre` VARCHAR(255) NOT NULL,
  `ruta` VARCHAR(255) NOT NULL,
  `tipo` VARCHAR(100) NULL,
  `tamano` INT NULL,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `fk_documentos_solicitud_idx` (`solicitud_id` ASC),
  CONSTRAINT `fk_documentos_solicitud`
    FOREIGN KEY (`solicitud_id`)
    REFERENCES `solicitudes` (`id`)
    ON DELETE CASCADE
    ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `comentarios_solicitud`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `comentarios_solicitud` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `solicitud_id` INT NOT NULL,
  `usuario_id` INT NOT NULL,
  `comentario` TEXT NOT NULL,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `fk_comentarios_solicitud_idx` (`solicitud_id` ASC),
  INDEX `fk_comentarios_usuarios_idx` (`usuario_id` ASC),
  CONSTRAINT `fk_comentarios_solicitud`
    FOREIGN KEY (`solicitud_id`)
    REFERENCES `solicitudes` (`id`)
    ON DELETE CASCADE
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_comentarios_usuarios`
    FOREIGN KEY (`usuario_id`)
    REFERENCES `usuarios` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `aprobadores_solicitud`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `aprobadores_solicitud` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `tipo_solicitud_id` INT NOT NULL,
  `nivel` INT NOT NULL,
  `rol_id` INT NULL,
  `usuario_id` INT NULL,
  `activo` TINYINT(1) NOT NULL DEFAULT 1,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `fk_aprobadores_tipos_solicitud_idx` (`tipo_solicitud_id` ASC),
  INDEX `fk_aprobadores_roles_idx` (`rol_id` ASC),
  INDEX `fk_aprobadores_usuarios_idx` (`usuario_id` ASC),
  CONSTRAINT `fk_aprobadores_tipos_solicitud`
    FOREIGN KEY (`tipo_solicitud_id`)
    REFERENCES `tipos_solicitud` (`id`)
    ON DELETE CASCADE
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_aprobadores_roles`
    FOREIGN KEY (`rol_id`)
    REFERENCES `roles` (`id`)
    ON DELETE SET NULL
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_aprobadores_usuarios`
    FOREIGN KEY (`usuario_id`)
    REFERENCES `usuarios` (`id`)
    ON DELETE SET NULL
    ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `historial_solicitud`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `historial_solicitud` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `solicitud_id` INT NOT NULL,
  `usuario_id` INT NULL,
  `nivel` INT NOT NULL,
  `accion` ENUM('Creación', 'Aprobación', 'Rechazo', 'Modificación', 'Cancelación') NOT NULL,
  `comentario` TEXT NULL,
  `estado_anterior` ENUM('Pendiente', 'En Proceso', 'Aprobada', 'Rechazada', 'Cancelada') NULL,
  `estado_nuevo` ENUM('Pendiente', 'En Proceso', 'Aprobada', 'Rechazada', 'Cancelada') NULL,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `fk_historial_solicitud_idx` (`solicitud_id` ASC),
  INDEX `fk_historial_usuarios_idx` (`usuario_id` ASC),
  CONSTRAINT `fk_historial_solicitud`
    FOREIGN KEY (`solicitud_id`)
    REFERENCES `solicitudes` (`id`)
    ON DELETE CASCADE
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_historial_usuarios`
    FOREIGN KEY (`usuario_id`)
    REFERENCES `usuarios` (`id`)
    ON DELETE SET NULL
    ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `vacantes`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `vacantes` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `codigo` VARCHAR(20) NOT NULL,
  `titulo` VARCHAR(100) NOT NULL,
  `departamento_id` INT NOT NULL,
  `sucursal_id` INT NOT NULL,
  `descripcion` TEXT NOT NULL,
  `requisitos` TEXT NULL,
  `responsabilidades` TEXT NULL,
  `salario_min` DECIMAL(10,2) NULL,
  `salario_max` DECIMAL(10,2) NULL,
  `tipo_contrato` ENUM('Tiempo completo', 'Tiempo parcial', 'Temporal', 'Por proyecto') NOT NULL,
  `fecha_publicacion` DATE NOT NULL,
  `fecha_cierre` DATE NULL,
  `estado` ENUM('Borrador', 'Abierta', 'En Pausa', 'Cerrada') NOT NULL DEFAULT 'Borrador',
  `activo` TINYINT(1) NOT NULL DEFAULT 1,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `codigo_UNIQUE` (`codigo` ASC),
  INDEX `fk_vacantes_departamentos_idx` (`departamento_id` ASC),
  INDEX `fk_vacantes_sucursales_idx` (`sucursal_id` ASC),
  CONSTRAINT `fk_vacantes_departamentos`
    FOREIGN KEY (`departamento_id`)
    REFERENCES `departamentos` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_vacantes_sucursales`
    FOREIGN KEY (`sucursal_id`)
    REFERENCES `sucursales` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `candidatos`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `candidatos` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `codigo` VARCHAR(20) NOT NULL,
  `nombre` VARCHAR(100) NOT NULL,
  `apellido` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `telefono` VARCHAR(20) NULL,
  `direccion` TEXT NULL,
  `fecha_nacimiento` DATE NULL,
  `genero` ENUM('M', 'F', 'O') NULL,
  `cv_ruta` VARCHAR(255) NULL,
  `foto` VARCHAR(255) NULL,
  `fuente` VARCHAR(100) NULL,
  `estado` ENUM('Nuevo', 'En Proceso', 'Entrevistado', 'Seleccionado', 'Rechazado', 'Contratado') NOT NULL DEFAULT 'Nuevo',
  `notas` TEXT NULL,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `codigo_UNIQUE` (`codigo` ASC),
  UNIQUE INDEX `email_UNIQUE` (`email` ASC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `postulaciones`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `postulaciones` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `vacante_id` INT NOT NULL,
  `candidato_id` INT NOT NULL,
  `fecha_postulacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `estado` ENUM('Recibida', 'En Revisión', 'Preseleccionado', 'Entrevista', 'Pruebas', 'Seleccionado', 'Rechazado') NOT NULL DEFAULT 'Recibida',
  `comentarios` TEXT NULL,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `vacante_candidato_UNIQUE` (`vacante_id` ASC, `candidato_id` ASC),
  INDEX `fk_postulaciones_vacantes_idx` (`vacante_id` ASC),
  INDEX `fk_postulaciones_candidatos_idx` (`candidato_id` ASC),
  CONSTRAINT `fk_postulaciones_vacantes`
    FOREIGN KEY (`vacante_id`)
    REFERENCES `vacantes` (`id`)
    ON DELETE CASCADE
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_postulaciones_candidatos`
    FOREIGN KEY (`candidato_id`)
    REFERENCES `candidatos` (`id`)
    ON DELETE CASCADE
    ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `entrevistas`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `entrevistas` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `postulacion_id` INT NOT NULL,
  `entrevistador_id` INT NOT NULL,
  `fecha` DATETIME NOT NULL,
  `duracion` INT NULL COMMENT 'Duración en minutos',
  `tipo` ENUM('Presencial', 'Telefónica', 'Virtual') NOT NULL,
  `ubicacion` VARCHAR(255) NULL,
  `enlace` VARCHAR(255) NULL,
  `estado` ENUM('Programada', 'Completada', 'Cancelada', 'Reprogramada') NOT NULL DEFAULT 'Programada',
  `resultado` ENUM('Pendiente', 'Aprobado', 'Rechazado') NOT NULL DEFAULT 'Pendiente',
  `comentarios` TEXT NULL,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `fk_entrevistas_postulaciones_idx` (`postulacion_id` ASC),
  INDEX `fk_entrevistas_usuarios_idx` (`entrevistador_id` ASC),
  CONSTRAINT `fk_entrevistas_postulaciones`
    FOREIGN KEY (`postulacion_id`)
    REFERENCES `postulaciones` (`id`)
    ON DELETE CASCADE
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_entrevistas_usuarios`
    FOREIGN KEY (`entrevistador_id`)
    REFERENCES `usuarios` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `pruebas`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `pruebas` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `nombre` VARCHAR(100) NOT NULL,
  `descripcion` TEXT NULL,
  `tipo` ENUM('Técnica', 'Psicométrica', 'Conocimiento', 'Habilidades', 'Personalidad') NOT NULL,
  `duracion` INT NULL COMMENT 'Duración en minutos',
  `puntaje_maximo` INT NULL,
  `puntaje_aprobacion` INT NULL,
  `activo` TINYINT(1) NOT NULL DEFAULT 1,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `pruebas_candidato`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `pruebas_candidato` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `postulacion_id` INT NOT NULL,
  `prueba_id` INT NOT NULL,
  `fecha` DATETIME NOT NULL,
  `estado` ENUM('Programada', 'En Proceso', 'Completada', 'Cancelada') NOT NULL DEFAULT 'Programada',
  `puntaje` INT NULL,
  `resultado` ENUM('Pendiente', 'Aprobado', 'Reprobado') NOT NULL DEFAULT 'Pendiente',
  `comentarios` TEXT NULL,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `fk_pruebas_candidato_postulaciones_idx` (`postulacion_id` ASC),
  INDEX `fk_pruebas_candidato_pruebas_idx` (`prueba_id` ASC),
  CONSTRAINT `fk_pruebas_candidato_postulaciones`
    FOREIGN KEY (`postulacion_id`)
    REFERENCES `postulaciones` (`id`)
    ON DELETE CASCADE
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_pruebas_candidato_pruebas`
    FOREIGN KEY (`prueba_id`)
    REFERENCES `pruebas` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `tipos_evaluacion`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `tipos_evaluacion` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `nombre` VARCHAR(100) NOT NULL,
  `descripcion` TEXT NULL,
  `tipo` ENUM('360', 'Competencia', 'Objetivos') NOT NULL,
  `activo` TINYINT(1) NOT NULL DEFAULT 1,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `evaluaciones`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `evaluaciones` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `codigo` VARCHAR(20) NOT NULL,
  `tipo_evaluacion_id` INT NOT NULL,
  `nombre` VARCHAR(100) NOT NULL,
  `descripcion` TEXT NULL,
  `fecha_inicio` DATE NOT NULL,
  `fecha_fin` DATE NOT NULL,
  `estado` ENUM('Pendiente', 'Activa', 'Finalizada', 'Cancelada') NOT NULL DEFAULT 'Pendiente',
  `creador_id` INT NOT NULL,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `codigo_UNIQUE` (`codigo` ASC),
  INDEX `fk_evaluaciones_tipos_evaluacion_idx` (`tipo_evaluacion_id` ASC),
  INDEX `fk_evaluaciones_usuarios_idx` (`creador_id` ASC),
  CONSTRAINT `fk_evaluaciones_tipos_evaluacion`
    FOREIGN KEY (`tipo_evaluacion_id`)
    REFERENCES `tipos_evaluacion` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_evaluaciones_usuarios`
    FOREIGN KEY (`creador_id`)
    REFERENCES `usuarios` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `evaluaciones_empleado`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `evaluaciones_empleado` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `evaluacion_id` INT NOT NULL,
  `empleado_id` INT NOT NULL,
  `evaluador_id` INT NULL,
  `estado` ENUM('Pendiente', 'En Proceso', 'Completada') NOT NULL DEFAULT 'Pendiente',
  `puntaje` DECIMAL(5,2) NULL,
  `resultado` TEXT NULL,
  `fecha_completado` TIMESTAMP NULL,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `fk_evaluaciones_empleado_evaluaciones_idx` (`evaluacion_id` ASC),
  INDEX `fk_evaluaciones_empleado_empleados_idx` (`empleado_id` ASC),
  INDEX `fk_evaluaciones_empleado_evaluador_idx` (`evaluador_id` ASC),
  CONSTRAINT `fk_evaluaciones_empleado_evaluaciones`
    FOREIGN KEY (`evaluacion_id`)
    REFERENCES `evaluaciones` (`id`)
    ON DELETE CASCADE
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_evaluaciones_empleado_empleados`
    FOREIGN KEY (`empleado_id`)
    REFERENCES `empleados` (`id`)
    ON DELETE CASCADE
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_evaluaciones_empleado_evaluador`
    FOREIGN KEY (`evaluador_id`)
    REFERENCES `empleados` (`id`)
    ON DELETE SET NULL
    ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `competencias`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `competencias` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `nombre` VARCHAR(100) NOT NULL,
  `descripcion` TEXT NULL,
  `categoria` VARCHAR(50) NULL,
  `activo` TINYINT(1) NOT NULL DEFAULT 1,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `evaluacion_competencias`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `evaluacion_competencias` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `evaluacion_empleado_id` INT NOT NULL,
  `competencia_id` INT NOT NULL,
  `puntaje` INT NULL,
  `comentario` TEXT NULL,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `fk_evaluacion_competencias_evaluacion_empleado_idx` (`evaluacion_empleado_id` ASC),
  INDEX `fk_evaluacion_competencias_competencias_idx` (`competencia_id` ASC),
  CONSTRAINT `fk_evaluacion_competencias_evaluacion_empleado`
    FOREIGN KEY (`evaluacion_empleado_id`)
    REFERENCES `evaluaciones_empleado` (`id`)
    ON DELETE CASCADE
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_evaluacion_competencias_competencias`
    FOREIGN KEY (`competencia_id`)
    REFERENCES `competencias` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `objetivos`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `objetivos` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `evaluacion_empleado_id` INT NOT NULL,
  `descripcion` TEXT NOT NULL,
  `peso` DECIMAL(5,2) NOT NULL DEFAULT 1.00,
  `meta` TEXT NOT NULL,
  `indicador` VARCHAR(100) NULL,
  `fecha_inicio` DATE NULL,
  `fecha_fin` DATE NULL,
  `estado` ENUM('Pendiente', 'En Proceso', 'Completado', 'Cancelado') NOT NULL DEFAULT 'Pendiente',
  `puntaje` DECIMAL(5,2) NULL,
  `comentario` TEXT NULL,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `fk_objetivos_evaluacion_empleado_idx` (`evaluacion_empleado_id` ASC),
  CONSTRAINT `fk_objetivos_evaluacion_empleado`
    FOREIGN KEY (`evaluacion_empleado_id`)
    REFERENCES `evaluaciones_empleado` (`id`)
    ON DELETE CASCADE
    ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `dias_disponibles`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `dias_disponibles` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `empleado_id` INT NOT NULL,
  `tipo_solicitud_id` INT NOT NULL,
  `ano` INT NOT NULL,
  `dias_totales` INT NOT NULL,
  `dias_usados` INT NOT NULL DEFAULT 0,
  `dias_pendientes` INT NOT NULL DEFAULT 0,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `empleado_tipo_ano_UNIQUE` (`empleado_id` ASC, `tipo_solicitud_id` ASC, `ano` ASC),
  INDEX `fk_dias_disponibles_empleados_idx` (`empleado_id` ASC),
  INDEX `fk_dias_disponibles_tipos_solicitud_idx` (`tipo_solicitud_id` ASC),
  CONSTRAINT `fk_dias_disponibles_empleados`
    FOREIGN KEY (`empleado_id`)
    REFERENCES `empleados` (`id`)
    ON DELETE CASCADE
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_dias_disponibles_tipos_solicitud`
    FOREIGN KEY (`tipo_solicitud_id`)
    REFERENCES `tipos_solicitud` (`id`)
    ON DELETE CASCADE
    ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `configuracion`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `configuracion` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `clave` VARCHAR(100) NOT NULL,
  `valor` TEXT NOT NULL,
  `descripcion` TEXT NULL,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `clave_UNIQUE` (`clave` ASC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `notificaciones`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `notificaciones` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `usuario_id` INT NOT NULL,
  `titulo` VARCHAR(100) NOT NULL,
  `mensaje` TEXT NOT NULL,
  `tipo` VARCHAR(50) NULL,
  `referencia_id` INT NULL,
  `referencia_tipo` VARCHAR(50) NULL,
  `leido` TINYINT(1) NOT NULL DEFAULT 0,
  `fecha_leido` TIMESTAMP NULL,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `fk_notificaciones_usuarios_idx` (`usuario_id` ASC),
  CONSTRAINT `fk_notificaciones_usuarios`
    FOREIGN KEY (`usuario_id`)
    REFERENCES `usuarios` (`id`)
    ON DELETE CASCADE
    ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Tabla `logs`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `logs` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `usuario_id` INT NULL,
  `accion` VARCHAR(100) NOT NULL,
  `tabla` VARCHAR(100) NULL,
  `registro_id` INT NULL,
  `datos_antiguos` JSON NULL,
  `datos_nuevos` JSON NULL,
  `ip` VARCHAR(45) NULL,
  `user_agent` TEXT NULL,
  `fecha_creacion` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `fk_logs_usuarios_idx` (`usuario_id` ASC),
  CONSTRAINT `fk_logs_usuarios`
    FOREIGN KEY (`usuario_id`)
    REFERENCES `usuarios` (`id`)
    ON DELETE SET NULL
    ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Restaurar configuración
SET FOREIGN_KEY_CHECKS = 1;
