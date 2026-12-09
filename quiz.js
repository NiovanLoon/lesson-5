let NameInput = document.getElementById("NameInput");
let StartButton = document.getElementById("StartButton");
let StartMessage = document.getElementById("StartMessage");

StartButton.addEventListener("click", function () => {})
let name = NameInput.value;
StartMessage.textContent = "Welcome " + name + "!";
