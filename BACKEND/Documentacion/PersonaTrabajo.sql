CREATE DATABASE IF NOT EXISTS demo_db_persona_trabajo
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_general_ci;

USE demo_db_persona_trabajo;

CREATE TABLE IF NOT EXISTS trabajo (
  id INT NOT NULL AUTO_INCREMENT,
  id_persona INT NOT NULL,
  empresa VARCHAR(150) NOT NULL,
  cargo VARCHAR(120) DEFAULT NULL,
  hora_entrada TIME NOT NULL,
  hora_salida TIME NOT NULL,
  estado TINYINT(1) NOT NULL DEFAULT 1,
  user_create INT NOT NULL,
  user_update INT DEFAULT NULL,
  date_created TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  date_update TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_trabajo_persona (id_persona),
  CONSTRAINT fk_trabajo_persona
    FOREIGN KEY (id_persona) REFERENCES persona(id)
    ON UPDATE CASCADE
    ON DELETE CASCADE,
  CONSTRAINT chk_trabajo_horas_validas
    CHECK (hora_salida > hora_entrada)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
