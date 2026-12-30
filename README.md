# Maria Carmela Dell'Orco — Portfolio

Sito personale (portfolio) di Maria Carmela Dell'Orco, graphic & web designer a Bari.
Sito statico bilingue (IT/EN), HTML + CSS + JavaScript senza dipendenze né build.

**Online:** https://mcarmeladellorco.github.io/WebsiteMariaCarmelaDellOrco/

## Struttura

```
index.html     pagina unica (routing con hash: #home, #lavori, #chi-sono, #contatti, #progetto-<id>)
data.js        contenuto dei progetti
i18n.js        traduzioni inglesi
img/           immagini, loghi, icone degli strumenti
tiles/         immagini delle gallerie (webp, con varianti -sm per mobile) e video
fonts/         font self-hosted (woff2)
.nojekyll      disattiva Jekyll su GitHub Pages
```

## Sviluppo in locale

```bash
python3 -m http.server 8000
# apri http://localhost:8000
```

## Branch

- `develop`: nuovi sviluppi e modifiche.
- `main`: versione pubblicata, collegata a GitHub Pages.

Flusso: si lavora su `develop`, poi si fa il merge in `main` per pubblicare.

## Contenuti e diritti

I contenuti (progetti, immagini, testi) sono © Maria Carmela Dell'Orco, tutti i diritti riservati.
I marchi e i loghi dei clienti appartengono ai rispettivi proprietari.
