//Criando Banco de dados
CREATE DATABASE LIVROS

//Criando tabela de LIVROS
CREATE TABLE livros (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR (255) NOT NULL,
    autor VARCHAR (255) NOT NULL,
    data_lancamento DATE NOT NULL,
    estado VARCHAR (20) NOT NULL,
    quantidade INT NOT NULL,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

