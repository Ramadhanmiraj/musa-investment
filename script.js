function toggleMenu() {
      const menu = document.getElementById('mobileNav');
      menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
    }


  function toggleSubBranches() {
    const subList = document.getElementById("sub-branches");
    if (subList.style.display === "none") {
      subList.style.display = "block";
    } else {
      subList.style.display = "none";
    }
  }


 const cards = document.querySelectorAll('.testimonial-card');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let currentIndex = 0;

function showCard(index) {
  cards.forEach((card, i) => {
    card.classList.remove('active');
    if (i === index) card.classList.add('active');
  });
}

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + cards.length) % cards.length;
  showCard(currentIndex);
});

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % cards.length;
  showCard(currentIndex);
});

// Show first card on load
showCard(currentIndex);


function sendMessage() {
    const inputBox = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");
    const userText = inputBox.value.trim();

    if (userText === "") return;

    const userMessage = document.createElement("div");
    userMessage.className = "user-msg";
    userMessage.textContent = userText;
    chatBox.appendChild(userMessage);

    const botResponse = document.createElement("div");
    botResponse.className = "bot-msg";
    botResponse.textContent = getBotResponse(userText);
    chatBox.appendChild(botResponse);

    inputBox.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
}

document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll('.hero-slide');
  let current = 0;
  const interval = 3500; // 3.5 seconds per slide

  function showSlide(idx) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === idx);
    });
  }

  function nextSlide() {
    current = (current + 1) % slides.length;
    showSlide(current);
  }

  setInterval(nextSlide, interval);
  showSlide(current);
});
