
// Burgermenu

const burger = document.getElementById("burger");
const navigation = document.getElementById("navigation");

burger.addEventListener("click", () => {

    const aaben = navigation.classList.toggle("aaben");

    burger.setAttribute("aria-expanded", aaben);
    burger.setAttribute("aria-label", aaben ? "Luk menu" : "Åbn menu");

});


// Billedkarrusel

const hero = document.querySelector(".hero");

if (hero) {

    const billeder = [
        "billeder/produkterkarrusel.png",
        "billeder/butik.png",
        "billeder/buketter.png",
        "billeder/planter.png",
        "billeder/dekoration.png"
    ];

    const prikker = document.querySelectorAll(".prik");

    let index = 0;
    let indlaeser = false;

    function visBillede(nummer) {

        if (indlaeser) return;

        const nytIndex = (nummer + billeder.length) % billeder.length;

        const billede = new Image();

        indlaeser = true;

        billede.onload = () => {

            index = nytIndex;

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

            indlaeser = false;

        };

        billede.onerror = () => {
            indlaeser = false;
        };

        billede.src = billeder[nytIndex];

    }

    document.getElementById("forrige-billede").onclick = () => {
        visBillede(index - 1);
    };

    document.getElementById("naeste-billede").onclick = () => {
        visBillede(index + 1);
    };

    prikker.forEach((prik, i) => {
        prik.onclick = () => visBillede(i);
    });

    window.addEventListener("load", () => {

        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

            setInterval(() => {

                if (!document.hidden) {
                    visBillede(index + 1);
                }

            }, 4000);

        }

    });

}


// Kontaktformular

const formular = document.getElementById("kontakt-formular");

if (formular) {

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

}
