// const bcrypt = require('bcryptjs');
// const { PrismaClient } = require('@prisma/client');
// const prisma = new PrismaClient();

// module.exports = {
//   showLogin(req, res) {
//     res.render('login', { error: null });
//   },

//   showRegister(req, res) {
//     res.render('register', { error: null });
//   },

//   showForgotPassword(req, res) {
//     res.render('forgot-password', { error: null, success: null });
//   },

//   async login(req, res) {
//     try {
//       const { email, senha } = req.body;
      
//       // Usuário mockado para demonstração (substitua pelo banco de dados)
//       const usuariosMock = [
//         { id: 1, email: 'admin@conectpet.com', senha: bcrypt.hashSync('admin123', 10) }
//       ];
      
//       const usuario = usuariosMock.find(u => u.email === email);

//       if (!usuario || !bcrypt.compareSync(senha, usuario.senha)) {
//         return res.render('login', { 
//           error: 'Email ou senha incorretos' 
//         });
//       }

//       req.session.usuario = usuario;
//       res.redirect('/');
//     } catch (error) {
//       res.render('login', { 
//         error: 'Erro ao fazer login' 
//       });
//     }
//   },

//   async register(req, res) {
//     try {
//       const { email, senha } = req.body;
      
//       // Verificar se usuário já existe (em uma implementação real)
//       // Por enquanto, apenas redireciona para a página inicial
      
//       req.session.usuario = { email };
//       res.redirect('/');
//     } catch (error) {
//       res.render('register', { 
//         error: 'Erro ao criar conta' 
//       });
//     }
//   },

//   async resetPassword(req, res) {
//     try {
//       const { email, novaSenha } = req.body;
      
//       // Em uma implementação real, você buscaria no banco de dados
//       // Por enquanto, apenas mostra mensagem de sucesso
      
//       res.render('forgot-password', { 
//         error: null,
//         success: 'Senha redefinida com sucesso' 
//       });
//     } catch (error) {
//       res.render('forgot-password', { 
//         error: 'Erro ao redefinir senha',
//         success: null
//       });
//     }
//   },

//   logout(req, res) {
//     req.session.destroy();
//     res.redirect('/');
//   }
// };