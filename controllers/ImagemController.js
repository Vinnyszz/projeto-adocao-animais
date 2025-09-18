// // controllers/ImagemController.js
// const { PrismaClient } = require('@prisma/client');
// const prisma = new PrismaClient();

// module.exports = {
//   async create(req, res) {
//     const { url, pets_id } = req.body;
//     const imagem = await prisma.imagem.create({
//       data: { url, pets_id: Number(pets_id) }
//     });
//     res.json(imagem);
//   },

//   async list(req, res) {
//     const imagens = await prisma.imagem.findMany();
//     res.json(imagens);
//   }
// };