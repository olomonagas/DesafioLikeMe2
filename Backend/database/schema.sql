CREATE DATABASE likeme;

CREATE TABLE posts (
    id SERIAL,
    titulo VARCHAR(25),
    img TEXT,
    descripcion VARCHAR(255),
    likes INT DEFAULT 0);