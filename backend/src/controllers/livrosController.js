const listarLivros = (req, res) => {
    const livros = [
        { id: 1, titulo: "Dom Casmurro" },
        { id: 2, titulo: "1984" }
    ];

    res.json(livros);
};

 module.exports = {
    listarLivros
};

const criarLivro = (req, res) => {
    const criar = [
        
    ]
}