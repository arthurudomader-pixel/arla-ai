
// ARLA AI — Sistema principal

console.log("✨ Arla AI carregada!");

function goTo(page) {
  window.location.href = page;
}

// Menu da Arla AI
function openChat() {
  goTo("chat.html");
}

function openGames() {
  goTo("games.html");
}

function openHome() {
  goTo("home.html");
}

// Mostrar mensagem de boas-vindas
function welcomeUser() {
  console.log("Bem-vindo ao universo Arla AI! 💙");
}

welcomeUser();
