// // controllers/ongsController.js
// const {PrismaClient} = require ('@prisma/client')
// const prisma = new PrismaClient()

// module.exports = {
//     async list (req, res) {
//         const ong = await prisma.ong.findMany()
//         res.render('ongs', {ongs})
//     },
//     async show (req, res) {
//         const {id} = req.params
//         const ong = await prisma.ong.findUnique({
//             where: {id: Number(id)},
//             include: {pets: true}
//         })
//         if (!ong) return res.status(404).send("ONG não encontrada")
//         res.render('ongs/show', {ong})
//     }
// }
