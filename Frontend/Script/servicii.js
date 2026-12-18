const SERVICII_INFO = {
    BODYBUILDING: {
        img: "/Resurse/bodyuilding-img.jpeg",
        link: "/Pagini NIVEL 3/bodybuilding.html",
        desc: "Antrenamente intense pentru dezvoltarea masei musculare și definire, sub supravegherea experților."
    },
    FITNESS: {
        img: "/Resurse/IMG_9272.jpg",
        link: "/Pagini NIVEL 3/fitness.html",
        desc: "Menținere și tonifiere generală. Exerciții cardio și de forță pentru un stil de viață sănătos."
    },
    CROSSFIT: {
        img: "/Resurse/crossfit-img.jpg",
        link: "/Pagini NIVEL 3/crossfit.html",
        desc: "Antrenamente funcționale la intensitate ridicată. Îmbunătățește forța, rezistența și agilitatea."
    },
    AEROBIC: {
        img: "/Resurse/aerobic.jpeg",
        link: "/Pagini NIVEL 3/aerobic.html",
        desc: "Clase dinamice pe muzică, excelente pentru arderea caloriilor și îmbunătățirea sistemului cardiovascular."
    },
    PILATES: {
        img: "/Resurse/pilates.jpeg",
        link: "/Pagini NIVEL 3/pilates.html",
        desc: "Exerciții pentru flexibilitate, postură și întărirea mușchilor profunzi. Ideal pentru relaxare activă."
    },
    BOXING: {
        img: "/Resurse/box-img.jpeg",
        link: "/Pagini NIVEL 3/boxing.html",
        desc: "Tehnici de lovire, eschive și condiție fizică extremă. Disciplină și autocontrol."
    }
};

// Ordinea cardurilor pe pagină
const ORDINE = Object.keys(SERVICII_INFO);

function normalizeaza(text) {
    return text
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, "");
}

function el(tag, className, text) {
    const e = document.createElement(tag);
    if (className) e.className = className;
    if (text !== undefined) e.textContent = text;
    return e;
}

// "08:00:00" -> "08:00"
function ora(t) {
    return t ? t.slice(0, 5) : "";
}

function pozitie(grup) {
    const i = ORDINE.indexOf(normalizeaza(grup.denumire));
    return i === -1 ? 99 : i;
}

async function incarcaServicii() {
    const grid = document.getElementById("services-grid");
    grid.textContent = "Se încarcă serviciile...";

    try {
        const res = await fetch(`${API_URL}/clase`);
        if (!res.ok) throw new Error("Răspuns invalid de la server");
        const program = await res.json();

        // grupăm rândurile pe clasă
        const grupuri = new Map();
        program.forEach((r) => {
            if (!grupuri.has(r.id_clasa)) {
                grupuri.set(r.id_clasa, { denumire: r.denumire, randuri: [] });
            }
            grupuri.get(r.id_clasa).randuri.push(r);
        });

        const lista = [...grupuri.values()].sort((a, b) => pozitie(a) - pozitie(b));

        grid.textContent = "";

        lista.forEach((g) => {
            const info = SERVICII_INFO[normalizeaza(g.denumire)] || {};

            const card = el("div", "service-schedule-card");

            const img = el("div", "service-img-top");
            if (info.img) img.style.backgroundImage = `url("${info.img}")`;
            img.appendChild(el("div", "service-badge", g.denumire));

            const details = el("div", "service-details");
            details.appendChild(el("p", "service-desc", info.desc || ""));

            const table = el("div", "schedule-table");
            const header = el("div", "schedule-header");
            ["Ziua", "Ora", "Antrenor"].forEach((t) => header.appendChild(el("span", null, t)));
            table.appendChild(header);

            g.randuri.forEach((r) => {
                const row = el("div", "schedule-row");
                row.appendChild(el("span", "day", r.ziua_sapt));

                const interval = r.ora_sfarsit
                    ? `${ora(r.ora_clasa)} - ${ora(r.ora_sfarsit)}`
                    : ora(r.ora_clasa);
                row.appendChild(el("span", "time", interval));

                row.appendChild(el("span", "trainer-link", `${r.first_name} ${r.last_name}`));
                table.appendChild(row);
            });

            details.appendChild(table);
            card.append(img, details);

            if (info.link) {
                const a = document.createElement("a");
                a.href = encodeURI(info.link);
                a.appendChild(card);
                grid.appendChild(a);
            } else {
                grid.appendChild(card);
            }
        });
    } catch (err) {
        console.error(err);
        grid.textContent = "Nu am putut încărca serviciile. Încearcă din nou mai târziu.";
    }
}

incarcaServicii();