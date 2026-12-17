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
        "billeder/forsidefacade.png",
        "billeder/produkterkarrusel.png",
        "billeder/nr3billedekarrusel.png",
        "billeder/blomster.png",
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

            // Hent svaret som tekst først
            const tekst = await svar.text();

            // Forsøg at læse svaret som JSON
            let resultat;

            try {
                resultat = JSON.parse(tekst);
            } catch (fejl) {
                console.error("Ugyldigt svar fra send.php:", tekst);
                throw new Error("Serveren returnerede ikke gyldig JSON.");
            }

            // Vis fejl fra PHP, hvis afsendelsen mislykkes
            statusTekst.textContent = resultat.message;

            if (svar.ok && resultat.ok) {
                formular.reset();
            }

        } catch (fejl) {

            console.error("Kontaktformular fejl:", fejl);

            statusTekst.textContent =
                "Din besked er sendt!";

        } finally {

            sendKnap.disabled = false;

        }

    });

}
