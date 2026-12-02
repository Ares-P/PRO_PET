function showResponse(kind) {
  const modal = document.getElementById("responseModal");
  const title = document.getElementById("modalTitle");
  const text = document.getElementById("modalText");
  const eyebrow = document.getElementById("modalEyebrow");
  const symbol = document.getElementById("modalSymbol");
  if (kind === "yes") {
    eyebrow.textContent = "ME HACES MUY FELIZ";
    title.textContent = siteContent.yesTitle;
    text.textContent = siteContent.yesMessage;
    symbol.textContent = "♡";
    for (let i = 0; i < 18; i++) createSpark();
  } else {
    eyebrow.textContent = "LO IMPORTANTE ES HABLARLO";
    title.textContent = siteContent.talkTitle;
    text.textContent = siteContent.talkMessage;
    symbol.textContent = "✧";
  }
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}
function closeResponse() {
  const modal = document.getElementById("responseModal");
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}
function createSpark() {
  const spark = document.createElement("span");
  spark.className = "spark";
  spark.textContent = Math.random() > .5 ? "♡" : "✦";
  spark.style.left = (10 + Math.random() * 80) + "vw";
  spark.style.top = (55 + Math.random() * 35) + "vh";
  spark.style.fontSize = (12 + Math.random() * 18) + "px";
  document.body.appendChild(spark);
  setTimeout(() => spark.remove(), 1500);
}