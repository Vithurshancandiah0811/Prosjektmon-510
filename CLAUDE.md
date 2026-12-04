# Prosjektmon: regler for endringer

- Alle endringer skal nå appene dynamisk: brukere skal aldri måtte installere på nytt eller tømme hurtiglager.
- Appen (index.html) sjekker hvert 20. sekund om filene er endret:
  - CSS-filer byttes direkte i appen uten omlasting.
  - Andre filer gjør at appen laster seg selv på nytt så snart brukeren ikke skriver eller holder på med noe (eller når appen åpnes igjen).
- Legger du til en ny fil som appen laster, må den føres opp i fil-listen `F` i oppdateringsskriptet i index.html og i listen i sw.js.
- Bump `C` i sw.js (pm-vN) ved hver endring.
- Innhold og innstillinger som admin endrer ligger i Supabase og når alle spillere innen få sekunder. Ikke flytt slike ting inn i koden.
- Alt som låses opp med en kode (eierkoder, hemmelige koder, låste dører o.l.) skal også godta koden `admin`, men bare for admins (`PM._.admUid(id)`). Sjekk admin-status både når koden tastes inn og der appen avgjør hvem som har tilgang, så ingen kan omgå det ved å skrive rett i databasen. Ordet `admin` skal ikke stå i klartekst i koden: sammenlign med SHA-256 av det, eller bruk en nøkkel avledet av det (se `ADMK` i villa.js). Gjelder ikke passord, romkoder og flyttekoder.
