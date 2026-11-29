# Så redigerar du www.schiffer.se

För Lasse och Thomas. Två delar med olika sätt att redigera:

| Del | Hur |
|---|---|
| **De publika sidorna** — startsidan, Om oss, DJ Lasse, Film, Länkar | Be Claude, eller ändra i `content/` på GitHub |
| **Familjearkivet** (bakom lösenord) — släktträd, tidslinje, mysterier, foton | Direkt på sidan: logga in och använd knapparna *Lägg till*, *Redigera*, *Ta bort* |

Förhandsvisning: https://schiffer.agiletransition.se (blir https://www.schiffer.se)

---

## De publika sidorna

### Sätt 1 — be Claude (rekommenderas)

1. Öppna **claude.ai/code** och välj repot **client-schiffer**.
2. Skriv vad du vill. Exempel:

   > Lägg till filmen https://youtu.be/XXXX på Film-sidan, titel "Pima i snön".

   > Byt bilden på startsidan mot den här och skriv bildtexten
   > "Lasse och Thomas i Rydebäck, sommaren 2026".

   > Lägg till ett radioklipp från SoundCloud på Lasses sida: <länk>

   > Ändra Elins rad på Om oss — hon jobbar som …

3. Claude ändrar, bygger sidan för att se att inget gått sönder och öppnar en
   **pull request**. Öppna länken, titta, tryck **Merge pull request**.
4. Efter cirka tre minuter syns ändringen.

### Sätt 2 — ändra själv på GitHub

1. github.com/Tschiffer46/client-schiffer → mappen `content/`
2. Öppna filen (se tabellen), tryck pennan, ändra texten **mellan
   citattecknen**, tryck **Commit changes**.

| Vill ändra | Fil i `content/` |
|---|---|
| Startsidan: rubrik, välkomsttext, stora bilden | `startsidan.ts` |
| Bildrutorna "Ögonblick" på startsidan | `bilder.ts` |
| Om oss: personerna, husdjur | `familjen.ts` |
| DJ Lasse: text, bild, radioklipp, Bluesky | `lasse.ts` |
| Film | `filmer.ts` |
| Länkar | `lankar.ts` |

Bilder ligger i `public/bilder/`. Ladda upp med **Add file → Upload files**
och skriv sedan filnamnet i rätt `content`-fil, t.ex. `"/bilder/sommar.jpg"`.
Ta helst bilder under 2 MB (Claude krymper dem åt dig om du ber).

Blev det fel? Då uppdateras inte sidan — den gamla ligger kvar och fliken
**Actions** visar ett rött kryss. Be Claude rätta.

## Familjearkivet

1. Gå till sidan → **Familjearkiv** → skriv lösenordet.
2. Varje flik har knappar för att lägga till, ändra och ta bort personer,
   händelser, mysterier och foton. Ändringar sparas direkt i databasen.
3. Foton: JPG, PNG, GIF eller WebP, högst 15 MB. iPhone-bilder (HEIC) —
   välj *Exportera → JPEG* först, eller ställ in kameran på *Mest kompatibel*.

Texterna i arkivet (personer, tidslinje, mysterier) ligger i databasen, som
säkerhetskopieras varje natt till servern och till Hetzner Storage Box. En
borttagen person kan tas tillbaka från gårdagens kopia — säg till Thomas.

*Själva fotofilerna* ligger i en mapp i containern. Att de överlever en
omstart och ingår i backupen är inte verifierat ännu (se Thomas att
göra-lista). Spara originalen till uppladdade foton själv tills vidare.

**Lösenordet** delas inom familjen. Byta det: be Claude i repot
`server-maintenance` — det kräver ett nytt värde i serverns miljövariabler,
inte en kodändring.

Efter tio felaktiga lösenordsförsök spärras inloggningen i en kvart.
