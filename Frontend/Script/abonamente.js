const DESCRIERI = {
    "STANDARD": "Acces la toate clasele disponibile",
    "HAPPY-HOUR": "Acces de la ora 10:00-16:00 la toate clasele disponibile",
    "STUDENT": "Acces pentru studenți la toate clasele disponibile",
    "1 ZI": "Acces la o clasă disponibilă la alegere",
    "1 SAPTAMANA": "Acces timp de 7 zile la toate clasele disponibile",
    "HALF-FITNESS": "Acces timp de 180 de zile la toate clasele disponibile",
    "FULL-FITNESS": "Acces timp de 1 an la toate clasele disponibile",
    "PREMIUM": "Acces timp de 1 an și 6 luni la toate clasele disponibile"
};

async function incarcaAbonamente() {
    const grid = document.getElementById("subs-grid");
    grid.textContent = "Se încarcă abonamentele...";

    try {
        const res = await fetch(`${API_URL}/tipuri-abonament`);
        if (!res.ok) throw new Error("Răspuns invalid de la server");
        const abonamente = await res.json();

        grid.textContent = "";

        abonamente.forEach((ab) => {
            const card = document.createElement("div");
            card.className = "sub-card";

            const top = document.createElement("div");
            top.className = "card-top";

            const titlu = document.createElement("h3");
            titlu.textContent = ab.denumire.toUpperCase();
            top.appendChild(titlu);

            if (ab.interval_orar) {
                const ore = document.createElement("p");
                ore.className = "sub-time";
                ore.textContent = ab.interval_orar;
                top.appendChild(ore);
            }

            const durata = document.createElement("p");
            durata.className = "duration";
            durata.innerHTML = "&nbsp;";
            if (ab.valabilitate_zile > 1) {
                durata.textContent = `${ab.valabilitate_zile} zile`;
            }
            top.appendChild(durata);

            const pret = document.createElement("div");
            pret.className = "price-btn-static";
            pret.textContent = `${Number(ab.price)} RON`;

            const desc = document.createElement("p");
            desc.className = "card-desc";
            desc.textContent = DESCRIERI[ab.denumire.toUpperCase()] || "";

            card.append(top, pret, desc);
            grid.appendChild(card);
        });
    } catch (err) {
        console.error(err);
        grid.textContent = "Nu am putut încărca abonamentele. Încearcă din nou mai târziu.";
    }
}

incarcaAbonamente();