
// Billedkarrusel

const billeder = [
    "billeder/velkommenbaggrund.png",
    "billeder/buketter.png",
    "billeder/planter.png",
    "billeder/dekoration.png",
    "billeder/butik.png"
];

const hero = document.querySelector(".hero");
const prikker = document.querySelectorAll(".prik");

let index = 0;
let billedskift = 0;
let indlaeser = false;

function visBillede(nummer) {

    index = (nummer + billeder.length) % billeder.length;

    const skift = ++billedskift;
    indlaeser = true;

    const billede = new Image();
    billede.src = billeder[index];

    billede.decode().then(() => {

        if (skift !== billedskift) return;

        hero.style.setProperty("--hero-billede", `url("${billede.src}")`);

        prikker.forEach((prik, i) => {

            prik.classList.toggle("aktiv", i === index);

            if (i === index) {
                prik.setAttribute("aria-current", "true");
            } else {
                prik.removeAttribute("aria-current");
            }

        });

    }).catch(() => {
        // Beholder det nuværende billede
    }).finally(() => {

        if (skift === billedskift) {
            indlaeser = false;
        }

    });

}

// Pile

document.getElementById("forrige-billede").onclick = () => {
    visBillede(index - 1);
};

document.getElementById("naeste-billede").onclick = () => {
    visBillede(index + 1);
};

// Prikker

prikker.forEach((prik, i) => {
    prik.onclick = () => visBillede(i);
});

// Automatisk billedskift

window.addEventListener("load", () => {

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

        setInterval(() => {

            if (!document.hidden && !indlaeser) {
                visBillede(index + 1);
            }

        }, 4000);

    }

});

// Kontaktformular

const formular = document.getElementById("kontakt-formular");
const statusTekst = document.getElementById("formular-status");
const sendKnap = formular.querySelector(".send-knap");

formular.addEventListener("submit", async (event) => {

    event.preventDefault();

    sendKnap.disabled = true;
    statusTekst.textContent = "Sender din besked...";

    try {

        const svar = await fetch(formular.action, {
            method: "POST",
            body: new FormData(formular)
        });

        const resultat = await svar.json();

        statusTekst.textContent = resultat.message;

        if (svar.ok && resultat.ok) {
            formular.reset();
        }

    } catch (fejl) {

        statusTekst.textContent = "Der opstod en fejl. Prøv igen senere.";

    } finally {

        sendKnap.disabled = false;

    }

});
