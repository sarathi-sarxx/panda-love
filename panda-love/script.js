function handleNoClick() {
  const yesBtn = document.getElementById("yes-btn");

  let size = window.getComputedStyle(yesBtn).fontSize;
  let newSize = parseFloat(size) * 1.4;

  yesBtn.style.fontSize = newSize + "px";
}

function handleYesClick() {
  document.body.innerHTML = `
    <div style="text-align:center; margin-top:40vh;">
      <h1 style="color:#0984e3;">Apo seri 😆💙</h1>
    </div>
  `;
}
