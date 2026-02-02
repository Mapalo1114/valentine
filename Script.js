let messages = [
  "Are you sure? 🥺",
  "My heart says try again 💔",
  "Even the stars say yes 🌟",
  "This button doesn’t believe in no 😌"
];

function yesClicked() {
  document.body.innerHTML = `
    <h1>YAY!! 💘</h1>
    <p>
      You just made me the happiest person ever 🥰  
      Thank you for being my Valentine.  
      I promise love, laughs, and unforgettable moments 💐
    </p>
    <p>❤️❤️❤️</p>
  `;
}

function moveNo() {
  const noBtn = document.getElementById("noBtn");
  const msg = document.getElementById("message");

  noBtn.style.position = "absolute";
  noBtn.style.left = Math.random() * 300 + "px";
  noBtn.style.top = Math.random() * 150 + "px";

  msg.innerText = messages[Math.floor(Math.random() * messages.length)];
}
