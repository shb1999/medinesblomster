
// FIND OS HER-KNAPPEN

const findKnap = document.getElementById("find-os-knap");
const kontakt = document.getElementById("kontakt");

findKnap.addEventListener("click", function () {

    const mindreAnimation = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    kontakt.scrollIntoView({
        behavior: mindreAnimation ? "auto" : "smooth"
    });

});


// KONTAKTFORMULAR

const formular = document.getElementById("kontakt-formular");
const statusTekst = document.getElementById("formular-status");
const sendKnap = formular.querySelector(".send-knap");

formular.addEventListener("submit", async function (event) {

    // Forhindrer at browseren åbner en ny side
    event.preventDefault();

    statusTekst.textContent = "Sender din besked...";
    sendKnap.disabled = true;

    // Henter oplysningerne fra formularen
    const oplysninger = new FormData(formular);

    try {

        // Sender oplysningerne til PHP
        const svar = await fetch("send.php", {
            method: "POST",
            body: oplysninger
        });

        const resultat = await svar.json();

        // Viser besked til kunden
        statusTekst.textContent = resultat.message;

        if (resultat.ok) {
            formular.reset();
        }

    } catch (fejl) {

        statusTekst.textContent =
            "Der opstod en fejl. Prøv igen senere.";

    } finally {

        // Gør knappen aktiv igen
        sendKnap.disabled = false;

    }

});
