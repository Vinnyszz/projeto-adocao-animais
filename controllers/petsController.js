// controllers/petsController.js
const pets = require('../db'); // Importa os dados do arquivo db.js

// Listar todos os pets para a página /animais
exports.listarPets = async (req, res) => {
  try {
    // Usa os dados importados do db.js
    const dados = pets;

    res.render("animais", { dados });
  } catch (error) {
    console.error(error);
    res.status(500).render('error', { message: 'Erro ao listar pets' });
  }
}

// Página detalhes do pet /pet/:id
exports.petDetalhes = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const pet = pets.find(p => p.id === id);

    if (!pet) {
      return res.status(404).render('error', { message: 'Pet não encontrado' });
    }

    res.render("detalhesPet", { pet });
  } catch (error) {
    console.error(error);
    res.status(500).render('error', { message: 'Erro ao buscar pet' });
  }
}

// Página inicial /, mostra pets em destaque
exports.home = async (req, res) => {
  try {
    // Pega alguns pets em destaque (primeiros 3 do array)
    const petsHome = pets.slice(0, 3);

    res.render("index", { petsHome });
  } catch (error) {
    console.error(error);
    res.status(500).render('error', { message: 'Erro ao carregar a página inicial' });
  }
}

// Buscar pets por termo /search?termo=...
exports.searchPets = async (req, res) => {
  try {
    const termo = req.query.termo?.toLowerCase() || '';

    const results = pets.filter(pet => 
      pet.nome.toLowerCase().includes(termo) ||
      pet.descricao.toLowerCase().includes(termo) ||
      pet.local.toLowerCase().includes(termo) ||
      (pet.estado && pet.estado.toLowerCase().includes(termo))
      // Note: removi especie e raca pois não existem no seu db.js
      // Se precisar desses campos, você pode adicioná-los ao db.js
    );

    res.render("results", { results, termo });
  } catch (error) {
    console.error(error);
    res.status(500).render('error', { message: 'Erro ao buscar pets' });
  }
}

// Controller para listar ONGs na página ongs.ejs
exports.listarOngs = async (req, res) => {
  try {
    // Dados mockados de ONGs
    const ongs = [
      {
        id: 1,
        nome: 'ONG Late e Mia',
        cidade: 'Barra Mansa',
        uf: 'RJ'
      }
    ];

    res.render("ongs", { ongs });
  } catch (error) {
    console.error(error);
    res.status(500).render('error', { message: 'Erro ao carregar ONGs' });
  }
}