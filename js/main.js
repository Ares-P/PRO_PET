document.getElementById("yesButton").addEventListener("click", () => showResponse("yes"));
document.getElementById("talkButton").addEventListener("click", () => showResponse("talk"));
document.getElementById("closeModal").addEventListener("click", closeResponse);
document.getElementById("modalOk").addEventListener("click", closeResponse);
document.getElementById("responseModal").addEventListener("click", (event) => {
  if (event.target.id === "responseModal") closeResponse();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeResponse();
});
document.getElementById("sparkButton").addEventListener("click", () => {
  for (let i = 0; i < 12; i++) setTimeout(createSpark, i * 65);
});