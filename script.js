document.addEventListener("DOMContentLoaded", () => {
	const themeButton = [...document.querySelectorAll("button")].find((button) =>
		button.textContent.trim().toLowerCase().includes("Cambiar Tema")
	);

	if (!themeButton) return;

	themeButton.addEventListener("click", () => {
		const darkMode = document.body.classList.toggle("dark-theme");
		document.body.style.backgroundColor = darkMode ? "#111" : "";
		document.body.style.color = darkMode ? "white" : "";
		themeButton.style.color = "black";
	});
});

