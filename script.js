function playMusic() {
  const surprise = document.getElementById("surprise");
  const song = document.getElementById("loveSong");
  const yesno = document.getElementById("yesno");

  if (surprise && song && yesno) {
    song.play();
    surprise.innerHTML = "💖 I have a question for you... 💖";
    yesno.style.display = "block"; // show YES/NO buttons
  }
}

// YES or NO clicked → happy message + heart explosion
function yesClicked() { showHappyMessage(); }
function noClicked() { showHappyMessage(); }

function showHappyMessage() {
  const surprise = document.getElementById("surprise");
  const yesno = document.getElementById("yesno");

  surprise.innerHTML = "🎉 Yay! You made me the happiest 💖💖💖";
  yesno.style.display = "none";

  // Heart explosion
  for (let i = 0; i < 50; i++) { // 50 hearts
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = Math.random() * 100 + "vh";
    heart.style.fontSize = Math.random() * 30 + 20 + "px";
    heart.style.position = "fixed";
    document.body.appendChild(heart);

    // Remove heart after 3 seconds
    setTimeout(() => heart.remove(), 3000);
  }
}

// Floating hearts effect (continues in background)
setInterval(() => {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 30 + 15 + "px"; // bigger hearts
  document.querySelector(".hearts").appendChild(heart);

  setTimeout(() => heart.remove(), 5000);
}, 300);