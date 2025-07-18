import { dados } from './db.js';

// Seletores do modal de pet
const modalOverlay = document.querySelector('.modal-overlay');
const modalImage = document.querySelector('.modal-img');
const modalName = document.querySelector('.modal-nome');
const modalLocation = document.querySelector('.modal-local');
const modalDescricao = document.querySelector('.modal-descricao');
const modalIdade = document.querySelector('.modal-idade span');
const modalPorte = document.querySelector('.modal-porte span');
const closeModalPet = document.querySelector('.close-modal');

// Seletor do modal de formulário
const modalForm = document.getElementById('modal');
const btnAbrirModal = document.getElementById('btnAbrirModal');
const closeModalForm = document.querySelector('.close-modal-formulario');

// === Abrir modal do PET ===
document.querySelectorAll('.card-pet').forEach(card => {
  card.addEventListener('click', () => {
    const pet = dados.find(p => p.id === Number(card.dataset.id));
    if (!pet) return;

    // Fecha o modal do formulário se estiver aberto
    modalForm.classList.remove('active');

    // Abre o modal do pet com os dados
    modalOverlay.classList.add('active');
    modalImage.src = pet.img;
    modalImage.alt = `Imagem de ${pet.nome}`;
    modalName.textContent = pet.nome;
    modalLocation.textContent = pet.local;
    modalDescricao.textContent = pet.descricao;
    modalIdade.textContent = pet.idade;
    modalPorte.textContent = pet.porte;
  });
});

// === Fechar modal do PET ===
closeModalPet.addEventListener('click', () => {
  modalOverlay.classList.remove('active');
});

// === Abrir modal do FORMULÁRIO ===
btnAbrirModal.addEventListener('click', e => {
  e.preventDefault();

  // Fecha o modal do pet se estiver aberto
  modalOverlay.classList.remove('active');

  // Abre o modal do formulário
  modalForm.classList.add('active');
});

// === Fechar modal do FORMULÁRIO ===
closeModalForm.addEventListener('click', () => {
  modalForm.classList.remove('active');
});

// === Clicar fora do conteúdo do modal de formulário ===
window.addEventListener('click', e => {
  if (e.target === modalForm) {
    modalForm.classList.remove('active');
  }
});
