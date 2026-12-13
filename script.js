// BILLEDKARUSSEL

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

// Skifter billede og aktiv prik
function visBillede(nummer) {
    index = (nummer + billeder.length) % billeder.length;

    hero.style.setProperty(
        "--hero-billede",
        `url("${billeder[index]}")`
    );

    prikker.forEach((prik, i) => {
        prik.classList.toggle("aktiv", i === index);

        if (i === index) {
            prik.setAttribute("aria-current", "true");
        } else {
            prik.removeAttribute("aria-current");
        }
    });
}

// Venstre og højre pil
document.getElementById("forrige-billede").onclick =
    () => visBillede(index - 1);

document.getElementById("naeste-billede").onclick =
    () => visBillede(index + 1);

// Klik på prikkerne
prikker.forEach((prik, i) => {
    prik.onclick = () => visBillede(i);
});

// Start med første billede
visBillede(0);

// Automatisk skift hvert 4. sekund
setInterval(() => {
    visBillede(index + 1);
}, 4000);

// FIND OS HER-KNAPPEN
document.getElementById("find-os-knap").onclick = () => {
    document.getElementById("kontakt").scrollIntoView({
        behavior: "smooth"
    });
};

// KONTAKTFORMULAR
const formular = document.getElementById("kontakt-formular");
const statusTekst = document.getElementById("formular-status");
const sendKnap = formular.querySelector(".send-knap");

formular.addEventListener("submit", async function (event) {
    event.preventDefault();

    statusTekst.textContent = "Sender din besked...";
    sendKnap.disabled = true;

    try {
        const svar = await fetch("send.php", {
            method: "POST",
            body: new FormData(formular)
        });

        const resultat = await svar.json();

        statusTekst.textContent = resultat.message;

        if (resultat.ok) {
            formular.reset();
        }

    } catch (fejl) {
        statusTekst.textContent =
            "Der opstod en fejl. Prøv igen senere.";

    } finally {
        sendKnap.disabled = false;
    }
});