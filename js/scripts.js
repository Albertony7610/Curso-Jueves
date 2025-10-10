document.addEventListener("DOMContentLoaded", () => {
  const editable = document.getElementById("editable");

  editable.addEventListener("input", () => {
    console.log("Texto editado:", editable.innerText);
  });
});