// controllers/homeController.js
module.exports = {
    index(req, res) {
        res.render('index')
    },
    
    contato(req, res) {
        res.render('contato')
    },

    animais(req, res) {
        res.render('animais'); // pode ser alterado para listar pets do DB
    },

    results(req, res) {
        res.render('results');
  }
}
