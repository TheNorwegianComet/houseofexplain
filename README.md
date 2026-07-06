# Smila – AI-assistenten for tannklinikker

En komplett, flersidig demoside for «Smila», en fiktiv AI-assistent for tannklinikker.
Designkonseptet er inspirert av [kriss.ai](https://kriss.ai) («AI with a Human Touch»,
Awwwards Site of the Day): varm og menneskelig fremfor kald og teknisk, med et
interaktivt tverrsnitt av en klinikk – et «dukkehus» – som viser hvordan assistenten
hjelper til i hvert enkelt rom.

## Sider

| Side | Fil | Innhold |
|---|---|---|
| Hjem | `index.html` | Scrolldrevet reise gjennom klinikk-«dukkehuset» (kameraet zoomer inn rom for rom), chat-demo, funksjoner, statistikk, kundesitater og CTA |
| Kom i gang | `setup.html` | Oppsett i fire steg (tidslinje), sjekkliste, integrasjoner og trygghet/personvern |
| Om oss | `about.html` | Historien, verdier, team og nøkkeltall |
| FAQ | `faq.html` | Ofte stilte spørsmål i fire grupper med trekkspill |
| Kontakt | `contact.html` | Demo-booking (skjema uten backend) og kontaktinfo |

## Teknisk

- Ren statisk HTML/CSS/JS – ingen byggesteg eller avhengigheter
- `assets/css/style.css` – felles designsystem i kriss.ai-paletten
  (greige `#D1CACC` + nesten-svart `#0F0F0F` + én oransje aksent, Instrument Sans)
- `assets/js/main.js` – scrolldrevet «kamera» gjennom klinikken, egendefinert markør,
  mobilmeny, scroll-animasjoner, tellere, chat-demo, FAQ-trekkspill og skjemahåndtering
- Mobil og `prefers-reduced-motion` får en statisk, klikkbar variant av dukkehuset

## Kjør lokalt

```bash
python3 -m http.server 8000
# åpne http://localhost:8000
```

Alt innhold (klinikker, personer, tall og kontaktinfo) er fiktivt og laget for demoformål.
