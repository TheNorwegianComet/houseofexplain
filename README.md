# Smila – AI-assistenten for tannklinikker

En komplett, flersidig demoside for «Smila», en fiktiv AI-assistent for tannklinikker.
Designkonseptet er inspirert av [kriss.ai](https://kriss.ai) («AI with a Human Touch»,
Awwwards Site of the Day): varm og menneskelig fremfor kald og teknisk, med et
interaktivt tverrsnitt av en klinikk – et «dukkehus» – som viser hvordan assistenten
hjelper til i hvert enkelt rom.

## Sider

| Side | Fil | Innhold |
|---|---|---|
| Hjem | `index.html` | Hero med animert chat-demo, interaktivt klinikk-«dukkehus», funksjoner, statistikk, kundesitater og CTA |
| Kom i gang | `setup.html` | Oppsett i fire steg (tidslinje), sjekkliste, integrasjoner og trygghet/personvern |
| Om oss | `about.html` | Historien, verdier, team og nøkkeltall |
| FAQ | `faq.html` | Ofte stilte spørsmål i fire grupper med trekkspill |
| Kontakt | `contact.html` | Demo-booking (skjema uten backend) og kontaktinfo |

## Teknisk

- Ren statisk HTML/CSS/JS – ingen byggesteg eller avhengigheter
- `assets/css/style.css` – felles designsystem (varm fargepalett, Fraunces + DM Sans)
- `assets/js/main.js` – mobilmeny, scroll-animasjoner, tellere, dukkehus-interaksjon,
  chat-demo, FAQ-trekkspill og skjemahåndtering
- Respekterer `prefers-reduced-motion` og har fokus-stiler for tastaturnavigasjon

## Kjør lokalt

```bash
python3 -m http.server 8000
# åpne http://localhost:8000
```

Alt innhold (klinikker, personer, tall og kontaktinfo) er fiktivt og laget for demoformål.
