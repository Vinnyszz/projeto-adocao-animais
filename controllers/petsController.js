const fs = require('fs');
const path = require('path');

// Caminho para o JSON
const petsFilePath = path.join(__dirname, '../data/pets.json');

// Função para carregar os pets do JSON
function carregarPets() {
  const jsonData = fs.readFileSync(petsFilePath, 'utf-8');
  return JSON.parse(jsonData);
}

// Listar todos os pets para a página /animais
exports.listarPets = async (req, res) => {
  try {
    const dados = carregarPets();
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
    const pets = carregarPets();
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
    const pets = carregarPets();
    const petsHome = pets.slice(0, 3);
    res.render("index", { petsHome });
  } catch (error) {
    console.error(error);
    res.status(500).render('error', { message: 'Erro ao carregar a página inicial' });
  }
}

// Buscar pets por termo /results?termo=...
exports.searchPets = async (req, res) => {
  try {
    const pets = carregarPets();
    const termo = req.query.termo?.toLowerCase() || '';

    const results = pets.filter(pet => 
      pet.nome.toLowerCase().includes(termo) ||
      pet.descricao.toLowerCase().includes(termo) ||
      pet.local.toLowerCase().includes(termo) ||
      (pet.estado && pet.estado.toLowerCase().includes(termo))
    );

    res.render("results", { results, termo });
  } catch (error) {
    console.error(error);
    res.status(500).render('error', { message: 'Erro ao buscar pets' });
  }
}

// 🔹 Buscar pets pela navbar /buscar?q=...
exports.buscarPets = async (req, res) => {
  try {
    const pets = carregarPets();
    const termo = req.query.q?.toLowerCase() || '';

    const resultado = pets.filter(pet => 
      pet.nome.toLowerCase().includes(termo) ||
      pet.especie.toLowerCase().includes(termo) ||
      pet.local.toLowerCase().includes(termo) ||
      (pet.estado && pet.estado.toLowerCase().includes(termo)) ||
      pet.descricao.toLowerCase().includes(termo)
    );

    res.render("results", { results: resultado, termo });
  } catch (error) {
    console.error(error);
    res.status(500).render('error', { message: 'Erro ao buscar pets pela navbar' });
  }
}

// Controller para listar ONGs na página ongs.ejs
exports.listarOngs = async (req, res) => {
  try {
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
