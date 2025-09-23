const express = require("express");
const session = require("express-session");
const nodemailer = require("nodemailer");
const dotenv = require("dotenv");
const routeIndex = require("../routes/index");

dotenv.config();

const app = express();

// Configurações
app.set("view engine", "ejs");
app.set("views", __dirname + "/../views");

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session middleware
app.use(
  session({
    secret: "conectpet-secret-key",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: process.env.NODE_ENV === "production" },
  })
);

// Middleware para sessão nas views
app.use((req, res, next) => {
  res.locals.usuario = req.session.usuario || null;
  next();
});

// Rotas principais
app.use("/", routeIndex);

// Contato
app.get("/contato", (req, res) => {
  res.render("contato", { mensagemStatus: null });
});

// Envio de email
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
      to: process.env.EMAIL_USER,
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
    console.error("Erro no envio de e-mail:", error);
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

// 404
app.use((req, res) => {
  res.status(404).render("error", { message: "Página não encontrada" });
});

// Exporta o app para Vercel
module.exports = app;
