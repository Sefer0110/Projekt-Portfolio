
// Actions-objekt med sidans funktioner
const actions = {
    'toggle-info'(button) {
        // DATA: läs information från knappen
        const infoName = button.dataset.info;

        // TARGET: hitta texten
        const info = document.querySelector(
            '[data-js-target="' + infoName + '"]'
        );
        if (!info) return;

        // Visa eller dölj texten när knappen klickas
        info.hidden = !info.hidden;
        button.setAttribute("aria-expanded", String(!info.hidden));
          }
};

// Gemensam klicklyssnare på hela sidan
document.addEventListener('click', (event) => {

    const button = event.target.closest('[data-js-action]');

    if (!button) return;

    const actionName = button.dataset.jsAction;

    actions[actionName](button);
});
