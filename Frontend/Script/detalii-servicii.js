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

async function incarcaOrar() {
    const lista = document.getElementById("orar-clasa");
    const titlu = document.querySelector(".service-hero h1");
    if (!lista || !titlu) return;

    const clasa = normalizeaza(titlu.textContent);

    lista.textContent = "";
    lista.appendChild(el("li", null, "Se încarcă programul..."));

    try {
        const res = await fetch(`${API_URL}/clase`);
        if (!res.ok) throw new Error("Răspuns invalid de la server");
        const toate = await res.json();

        const randuri = toate.filter((r) => normalizeaza(r.denumire) === clasa);

        lista.textContent = "";

        if (randuri.length === 0) {
            lista.appendChild(el("li", null, "Programul va fi anunțat în curând."));
            return;
        }

        randuri.forEach((r) => {
            const li = el("li");

            const stanga = el("div", "schedule-left");
            stanga.appendChild(el("span", "day", r.ziua_sapt));

            const interval = r.ora_sfarsit
                ? `${ora(r.ora_clasa)} - ${ora(r.ora_sfarsit)}`
                : ora(r.ora_clasa);
            stanga.appendChild(el("span", "time", interval));

            li.append(stanga, el("span", "schedule-trainer", `${r.first_name} ${r.last_name}`));
            lista.appendChild(li);
        });
    } catch (err) {
        console.error(err);
        lista.textContent = "";
        lista.appendChild(el("li", null, "Nu am putut încărca programul."));
    }
}

incarcaOrar();