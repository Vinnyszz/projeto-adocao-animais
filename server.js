const express = require("express");
const session = require("express-session");
const nodemailer = require("nodemailer");
const dotenv = require("dotenv");
const routeIndex = require("./routes/index");

dotenv.config();

const app = express();

// Configurações
app.set("view engine", "ejs");
app.set("views", __dirname + "/views");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session middleware
app.use(
  session({
    secret: "conectpet-secret-key",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false },
  })
);

// Middleware para sessão nas views
app.use((req, res, next) => {
  res.locals.usuario = req.session.usuario || null;
  next();
});

// Rotas principais
app.use("/", routeIndex);

// Rota da página de contato
app.get("/contato", (req, res) => {
  res.render("contato", { mensagemStatus: null });
});

// Rota para envio do e-mail
app.post("/enviar-email", async (req, res) => {
  const { nome, email, assunto, mensagem } = req.body;

  try {
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    let mailOptions = {
      from: email,
      to: process.env.EMAIL_USER, // vai enviar para você mesmo
      subject: `Contato do site: ${assunto}`,
      text: `
        Nome: ${nome}
        Email: ${email}
        Assunto: ${assunto}
        Mensagem: ${mensagem}
      `,
    };

    await transporter.sendMail(mailOptions);

    res.render("contato", {
      mensagemStatus: "✅ Mensagem enviada com sucesso!",
    });
  } catch (error) {
    console.error(error);
    res.render("contato", {
      mensagemStatus: "❌ Erro ao enviar a mensagem. Tente novamente.",
    });
  }
});

// Middleware de erros
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render("error", { message: "Algo deu errado!" });
});

// 404 handler
app.use((req, res) => {
  res.status(404).render("error", { message: "Página não encontrada" });
});

// Trecho para conseguir rodar localmente
// if (process.env.NODE_ENV !== "production") {
//   const port = process.env.PORT || 3000;
//   app.listen(port, () => {
//     console.log(`🚀 Servidor rodando em http://localhost:${port}`);
//   });
// }

// Exporta para a Vercel
module.exports = app;
