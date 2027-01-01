const dialog = document.querySelector("#card-dialog");
const title = document.querySelector("#dialog-title");
const content = document.querySelector("#dialog-content");
let opener;

document.querySelectorAll(".card-trigger").forEach((button) => {
    button.addEventListener("click", () => {
        const panel = document.getElementById(`panel-${button.dataset.panel}`);
        if (!panel || dialog.open) return;

        opener = button;
        title.textContent = panel.dataset.title;
        content.replaceChildren(panel.content.cloneNode(true));
        dialog.showModal();
    });
});

document.querySelector("#dialog-close").addEventListener("click", () => {
    dialog.close();
});

dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
        dialog.close();
    }
});

dialog.addEventListener("close", () => {
    opener?.focus();
    opener = null;
});
