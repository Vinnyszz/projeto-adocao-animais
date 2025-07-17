import { dados } from './db.js';

const modalOverlay = document.querySelector('.modal-overlay');
const modalImage = document.querySelector('.modal-img');
const modalName = document.querySelector('.modal-nome');
const modalLocation = document.querySelector('.modal-local');
const closeModal = document.querySelector('.close-modal');
const modalDescricao = document.querySelector('.modal-descricao');
const modalIdade = document.querySelector('.modal-idade span');
const modalPorte = document.querySelector('.modal-porte span');


const cards = document.querySelectorAll('.card-pet');

for (let card of cards) {
  card.addEventListener('click', function () {
    const petId = Number(card.getAttribute('data-id'));
    const pet = dados.find(p => p.id === petId);

    if (pet) {
      modalOverlay.classList.add('active');

      modalImage.src = pet.img;
      modalImage.alt = `Imagem de ${pet.nome}`;
      modalName.textContent = pet.nome;
      modalLocation.textContent = pet.local;
      modalDescricao.textContent = pet.descricao;
      modalIdade.textContent = pet.idade;
      modalPorte.textContent = pet.porte;
    }
  });
}

closeModal.addEventListener('click', function () {
  modalOverlay.classList.remove('active');
});




// import { dados} from './db.js';

// const modalOverlay = document.querySelector('.modal-overlay');
// const modalImage = document.querySelector('.modal-img');

// const modalName = document.querySelector('.modal-nome');
// const modalLocation = document.querySelector('.modal-local');

// // const closeModal = document.querySelector('close-modal');

// const cards = document.querySelectorAll('.card-pet');

// for (let card of cards) {
//   card.addEventListener('click', function() {
//     modalOverlay.classList.add('active');

//     const image = card.querySelector('img').src;
//     const name = card.querySelector('h3').textContent;
//     const location = card.querySelector('span').textContent;

//     modalImage.src = image;
//     modalName.textContent = name;
//     modalLocation.textContent = location;

//   })                             
// }

// document.querySelector('.close-modal').addEventListener('click', function() {
//   modalOverlay.classList.remove('active');
// });

