# La Vie en Rose – Sports Café · Aalst

Website van La Vie en Rose: het café vooraan in het gebouw (café, feesten en evenementen, met yoga en
massage bij Gwen), met online lessen boeken, een cadeaubon en het café huren voor een feest.

**Eén huis, twee websites.** Achteraan in hetzelfde gebouw ligt de grote sportzaal: die hoort bij
**LEVEL-UP** (personal trainers, groepstraining, kinesisten), met een eigen website en app in de
repository `Pieterrvds/LEVEL-UP-`. Deze website verwijst ernaar (zie *LEVEL-UP* hieronder).

Deze website vervangt de vroegere website **Zen met Gwen** (repository `Pieterrvds/zennmetgwen`,
de oude versie, gearchiveerd). Daaruit overgenomen: de cadeaubon, "wat mag je verwachten" bij massage en yoga, en de
eigen foto's van de yogazaal en de massageruimte (`assets/img/`).

## Pagina's

| Bestand | Wat |
|---|---|
| `index.html` | Hoofdpagina (over ons, rooster, lessen, cadeaubon, LEVEL-UP, evenementen, café huren, contact) |
| `yoga.html` | **Yoga reserveren**: eenvoudige pagina voor de gsm (grote tekst en knoppen), met aanmelden, beurtenkaart en reservaties op één plek |
| `massage.html` | **Massage reserveren** (website en app): kies je massage (Chinese rug- en nekmassage of relaxmassage) en een vrij uur, 60 min, € 60, betalen ter plaatse. Je komende afspraken en annuleren staan op dezelfde pagina |
| `huren.html` | **Café huren voor een evenement** (trouwfeest, babyborrel, verjaardag, vergadering, …): vragenlijst in 5 stappen met live controle of het tijdslot vrij is, en *Mijn aanvragen* met de status |
| `app.html` | **Startscherm van de app** (begroeting, volgende les, beurten, grote knoppen voor yoga en café huren) |
| `beurten.html` | Beurtenkaarten voor de yoga-lesgever en de beheerder: betalingen bevestigen, beurten geven, deelnemers per les |
| `boeken.html` | Volledig weekrooster (alle lessen; wat nog niet kan staat als "binnenkort") |
| `login.html` | Aanmelden en account maken (met type persoon) |
| `reserveren.html` | Reservatie bevestigen (enkel na aanmelden) |
| `betalen.html` | Betaalpagina (online betalen nog niet actief; betalen aan de bar bevestigt) |
| `account.html` | Mijn account: gegevens, naam/wachtwoord wijzigen, komende en voorbije reservaties (klik op je initialen); goedgekeurde lesgevers zetten hier hun **eigen uren** in het rooster en zien hoe vol hun lessen zijn |
| `beheer.html` | Beheerpagina: reservaties en bezetting per les, **weekrooster slepen met de muis**, leden goedkeuren, **aanvragen om het café te huren** bevestigen of weigeren (tabblad 🎉 Evenementen) |
| `fotos.html` | Fotogalerij (`Gallery.html` stuurt door naar deze pagina) |

## Waar pas je wat aan?

**Cadeaubon.** Op de hoofdpagina (blok *Geef rust cadeau*, `#cadeaubon`), op `massage.html` en op
`yoga.html` kan een bezoeker een cadeaubon aanvragen. De knop opent WhatsApp met een bericht voor Gwen
dat al ingevuld is; betalen en afhalen gebeurt ter plaatse. De bonnen (nu *10 yogalessen* en
*Een massage*) en het nummer staan in `assets/boeken.js` (`CADEAUBON`).

**LEVEL-UP (de sportzaal achteraan).** De hoofdpagina heeft een donker blok `#levelup` met de knoppen
*Boek een trainer* en *Ontdek LEVEL-UP*; de kaarten *Kinesitherapie* en *Groepslessen* verwijzen naar
LEVEL-UP (`levelup:true` bij de les in `LESSEN`: in het rooster staat dan *bij LEVEL-UP* in plaats van
*binnenkort*). Verder
staat de link in *Over ons*, het menu op de gsm, de voettekst van elke pagina en in de app onder
*Ontdek*. Alle links openen de LEVEL-UP-website in een nieuw tabblad. Het adres staat op één plek:
`LEVELUP.url` in `assets/boeken.js` (`assets/site.js` heeft hetzelfde adres als reserve voor pagina's
die `boeken.js` pas later laden). LEVEL-UP heeft een eigen account en een eigen database: er wordt niets
gedeeld tussen de twee websites.

**Contactformulier.** *Verstuur via WhatsApp* opent WhatsApp met het bericht al ingevuld; *Liever via
e-mail* opent het mailprogramma. Vragen over yoga, massage of een cadeaubon gaan naar Gwen
(`LESSEN.yoga.whatsapp`), al de rest naar het nummer van La Vie en Rose (`REGELS.whatsapp`). Er wordt
niets op een server bewaard.

**Foto's.** Eigen foto's staan in `assets/img/` (yogazaal, yogamatjes, massageruimte) en worden gebruikt
op de hoofdpagina, `massage.html` en `fotos.html`. De andere beelden zijn voorlopig sfeerbeelden van
Unsplash; vervang ze in `fotos.html` (`photos`) zodra er eigen foto's zijn.

**Massage.** De uren voor massage zet een **massagetherapeut** (type *Massagetherapeut* bij het
aanmaken van een account, daarna goedgekeurd door de beheerder) zelf in het rooster via
`account.html` → **Mijn uren**; de beheerder kan dat ook in `beheer.html` → **🗓️ Rooster**
(sleep *Massage* in de kalender). Elk uur is één afspraak. Bij een nieuwe afspraak krijgt de
therapeut van dat uur een melding op de gsm, en in **Mijn agenda** staat wie er komt, met naam,
soort massage en opmerking. De prijs (`LESSEN.massage.prijs`, nu € 60, betalen ter plaatse) en de soorten
met hun uitleg (`LESSEN.massage.keuzes`) pas je aan in `assets/boeken.js`.

**Gwen Deryck** is yoga-instructeur én geeft massage. Zulke extra lessen staan per persoon in de
kolom `extra_lessen` (tabel `profielen`, en voor vaste lesgevers in `vaste_lesgevers`). Gwen zet zo
zowel yoga- als massage-uren in het rooster, ziet haar deelnemers en afspraken in **Mijn agenda** en krijgt
meldingen bij nieuwe of geannuleerde massages. Een lesgever kan die extra lessen niet zelf wijzigen.

**Zen met Gwen** (`zen.html`) vervangt de vroegere website van Gwen: yoga, massage, prijzen, uren, eerste
bezoek, ervaringen, cadeaubon en contact op één pagina. Prijzen en massages komen uit `assets/boeken.js`,
de uren uit het rooster.

**Ieder een eigen pagina** (`account.html`). Een klant ziet per reservatie wat, wanneer, met wie en met
hoeveel personen (enkel het aantal, geen namen van andere klanten). Een goedgekeurde lesgever, masseur of
personal trainer heeft **Mijn agenda** (per les het uur, het aantal en de namen) en **Mijn uren** (zelf
uren in het rooster zetten).

**Personal training.** Type *Personal trainer* bij het aanmaken van een account, daarna goedgekeurd door de
beheerder. De trainer zet zelf uren in het rooster; elk uur is één klant (`LESSEN.pt`, € 60, betalen ter
plaatse) en is meteen bevestigd. Zolang er geen uren staan, ziet een klant er niets van in het rooster.

**Het weekrooster** pas je aan op de website zelf: `beheer.html` → **🗓️ Rooster**. Sleep lessen
met de muis naar een andere dag of uur, sleep een les uit de balk bovenaan in de kalender om ze
toe te voegen, sleep naar 🗑️ (of druk Delete) om te verwijderen, of klik op een les om ze te
wijzigen. Ctrl+Z maakt ongedaan. Pas na **Publiceren** gaat het rooster naar de database en
gebruiken de website, het boekingssysteem en de server het meteen. Raakt een wijziging
komende reservaties, dan krijg je eerst een lijst; die reservaties blijven bestaan.

**Lesgevers** (kinesist, yoga-instructeur, groepslesgever) passen na goedkeuring hun eigen uren
aan bij *Mijn account*, met dezelfde kalender. Ze kunnen enkel hun eigen lessoort plaatsen
(`TYPES[].lessen`) en enkel hun eigen uren verschuiven; lessen van anderen zien ze grijs. De
beheerder kiest per les in het rooster welke lesgever ze geeft (klik op de les → *Lesgever*).
Een uur in het rooster is dan `[uur, les, id lesgever, naam lesgever]`.

**Hoe vol zijn de lessen?** Op de boekingspagina en in de kalender op de hoofdpagina staat bij
elke groepsles een balkje (bv. 5/16). In Beheer → Reservaties staat per les wie er komt, en
lesgevers zien de bezetting van hun eigen lessen bij *Mijn account*.

**Online boeken: yoga en massage.** Kinesitherapie en groepslessen gaan door bij LEVEL-UP en zaalhuur
volgt later: ze staan wel op de website, maar je kan ze hier niet boeken (`binnenkort:true` bij de les
in `LESSEN` en bij `ZAAL`). Zet je dat op `false` (of haal het weg) en stuur je de regels naar de
database, dan kan je ze weer online boeken.
Ook de evenementen en de foto's dragen een *binnenkort*-melding.

**Beurtenkaart (yoga).** Een les uit `BEURTENKAART.lessen` reserveren kost 1 beurt:

1. Het lid vraagt op `yoga.html` een kaart aan (bv. 10 beurten) en betaalt ter plaatse bij Gwen.
2. Gwen tikt op `beurten.html` op *Betaald ontvangen*; de beurten staan meteen op de kaart.
   Ze kan ook een klant opzoeken en rechtstreeks een kaart geven, of beurten bijgeven/afnemen
   (bv. een gratis eerste les, of −1 bij te laat annuleren).
3. Annuleren (tot 24 uur op voorhand) geeft de beurt terug. Daarna kan het via WhatsApp; Gwen
   kan dan iemand uitschrijven met of zonder beurt terug.

**Soorten yoga.** `LESSEN.yoga.stijlen` bevat de 4 soorten (Hatha yoga, Vinyasa flow, Yin yoga,
Yoga Nidra) met een korte uitleg. Gwen kiest per wekelijkse les de soort (sleep de juiste soort
in de kalender bij *Mijn account*, of klik op een les → *Soort yoga*); de beheerder kan dat ook in
Beheer → Rooster. Klanten zien de soort en de uitleg in het weekrooster en op de yogapagina.

**Café huren (evenementen-café).** Klanten huren het café (120 m²) met terras (80 m², altijd
inbegrepen), optioneel met de grote zaal (+112 m²), voor een eigen evenement:

1. De klant vult op `huren.html` de vragenlijst in: soort feest, ruimte en aantal gasten, datum en
   uren (de pagina toont meteen wat er die dag al gepland is), inrichting, eten en drinken, extra's en
   contactgegevens. Om te versturen is een (gratis) account nodig; de antwoorden blijven bewaard tijdens
   het aanmelden.
2. De beheerder ziet de aanvraag in **Beheer → 🎉 Evenementen** (met bel-, WhatsApp- en mailknop),
   vult de prijs en een bericht in en klikt *Bevestigen* of *Weigeren*. De klant ziet het antwoord bij
   *Mijn aanvragen* op `huren.html`.
3. Een aanvraag mag nooit overlappen met een les (behalve *binnenkort*-lessen), een reservatie of een
   bevestigd evenement; de server controleert dat bij de aanvraag én bij het bevestigen. Lessen die
   later toch in een verhuurd tijdslot vallen, verdwijnen van de website en kunnen niet geboekt worden.

De prijzen per uur (leeg = prijs op aanvraag), het minimum aantal uren en hoeveel dagen op voorhand
pas je aan in Beheer → 🎉 Evenementen → *Prijzen en regels*. De soorten feest staan in `VERHUUR.soorten`.

De kaarten en hun prijs staan in `BEURTENKAART.kaarten` (`prijs:null` = "vraag de prijs aan Gwen").

**Prijzen.** De website toont de prijzen uit `assets/boeken.js`: een losse yogales (`LESSEN.yoga.prijs`,
€ 7), de 10-beurtenkaart (`BEURTENKAART.kaarten`, € 70) en een massage (`LESSEN.massage.prijs`, € 60).
De cadeaubon volgt die prijzen vanzelf. Zet een prijs op `null` om hem niet te tonen. Wijzig je een
prijs, pas hem dan ook aan in de database (`instellingen.config`, zie *OMSCHAKELING december 2026* in
`supabase/schema.sql`): de database schrijft dat bedrag bij elke nieuwe reservatie of kaart.

De rest staat bovenaan in **`assets/boeken.js`**:

- `LESSEN`: lessoorten, begeleiding, duur, max. aantal personen en prijs
- `ROOSTER`: enkel een reserve voor als de database niet bereikbaar is
- `OPENINGSUREN` en `GESLOTEN`: wanneer niemand kan boeken of huren
- `REGELS`: betaaltermijn, hoe lang op voorhand boeken/annuleren, max. uren per week, zaalduren
- `ZAAL`: prijs per uur voor zaalhuur (en of het al online kan)
- `BEURTENKAART`: welke lessen je met een beurt boekt en welke kaarten er zijn
- `VERHUUR`: ruimtes (m²), soorten feest en reserveprijzen voor het café huren
- `TYPES`: types personen, wie de zaal mag huren en welke lessen een lesgever zelf plant

De hoofdpagina leest de openingsuren en lessen uit dit bestand en het rooster uit de database.

## De app (installeerbaar op de gsm)

De website is ook een app (PWA): bezoekers krijgen op de gsm een kaartje **"Zet onze app op je gsm"**
(Android: meteen installeren; iPhone: korte uitleg met de Deel-knop → *Zet op beginscherm*). De knop staat
ook bij *Mijn account* en onderaan de hoofdpagina.

- `manifest.webmanifest`: naam, kleuren, icoon en snelkoppelingen (Yoga, Huren, Mijn); de app start op `app.html`.
- `sw.js`: service worker. Pagina's komen altijd eerst van het internet (dus altijd de nieuwste versie);
  zonder internet tonen bezochte pagina's uit het geheugen, anders `offline.html`. De database gaat nooit via de cache.
  Verhoog `VERSIE` als je de lijst met bestanden aanpast.
- `assets/app.js`: registreert de service worker, regelt het **vegen** op de gsm (zie hieronder)
  en toont de installatieknop op de website.
- `assets/splash.js`: tekent de **tabbalk onderaan** (Start, Yoga, Massage, Huren, Mijn) en het laadscherm van de app.
- `icons/`: app-icoon met de roos van het laadscherm (`roos-512`, `roos-192`, Apple `roos-180`, favicon `roos-32`, en `roos.svg` als bron) en `badge-96` voor de statusbalk.

Een update van de website is meteen ook een update van de app: niets opnieuw installeren.

### Tabbalk en vegen op de gsm

Op elke gsm (website én app) staat onderaan een tabbalk: **Start · Yoga · Massage · Huren · Mijn**. Op een computer
is ze er niet. Die vijf pagina's liggen naast elkaar: **veeg naar links of rechts** en de pagina volgt je vinger,
terwijl haar buur mee in beeld schuift. Laat je los voorbij een derde van het scherm (of geef je een korte, snelle veeg),
dan schuift ze door; anders veert ze terug. Een tik in de tabbalk doet hetzelfde; een tik op de tab waar je al bent,
brengt je terug naar boven.

- De volgorde en de pagina's per tab staan bovenaan in `assets/splash.js` (`TABS`). *Start* is op de website de
  homepagina en in de app het startscherm (`app.html`).
- De buurpagina's zijn echte pagina's: even na het laden zet `assets/app.js` ze klaar in een kader buiten beeld
  (`.lvr-buur` in `assets/site.css`). Na het vegen opent de browser de echte pagina; het beeld van de buur blijft staan
  tot die haar gegevens heeft, dus zonder flits. De homepagina is te zwaar om klaar te zetten: daar schuift enkel haar naam mee.
- Na elke wijziging in de database (reservatie, beurtenkaart …) meldt `assets/db.js` dat met de gebeurtenis
  `lvr-gewijzigd`; de buurpagina's worden dan opnieuw geladen, zodat ze de nieuwe toestand tonen.
- **Niet vegen**: op iets dat zelf zijwaarts schuift (de dagen bij massage, de foto's van de evenementen, de tabs van
  *Mijn account*), in een invulveld, met een venster of het menu open, en niet vanaf de rand van het scherm
  (daar zit het "terug"-gebaar van de gsm). Een eigen onderdeel uitsluiten: geef het het attribuut `data-no-swipe`.
- Staat op de gsm **"Minder beweging"** aan, dan volgt niets je vinger: een duidelijke veeg wisselt meteen van pagina.
- Andere pagina's (rooster, betalen, aanmelden, beheer …) hebben wel de tabbalk, maar daar veeg je niet.

### Meldingen op de gsm

Wie meldingen aanzet (*Mijn* → **Meldingen aanzetten**, of het voorstel op het startscherm), krijgt een bericht:

| Wanneer | Wie |
|---|---|
| De dag voor de les (± 18 uur): "Morgen: Hatha yoga met Gwen" | klant |
| Beurtenkaart bevestigd, beurten gekregen of aanvraag niet bevestigd | klant |
| Reservatie verplaatst, of geannuleerd door de beheerder of lesgever | klant |
| Feest bevestigd (met prijs), niet mogelijk of geannuleerd | klant |
| Nieuwe aanvraag voor een beurtenkaart | lesgever (Gwen), anders de beheerder |
| Nieuwe of ingetrokken aanvraag om het café te huren | beheerder |

Hoe het werkt: de database zet meldingen klaar in de tabel `meldingen` (triggers in `supabase/schema.sql`) en de
Edge Function **`meldingen`** (`supabase/functions/meldingen/index.ts`) verstuurt ze, meteen (pg_net) en elke minuut
(pg_cron). De herinneringen voor morgen worden elke dag om 16:00 UTC klaargezet. De sleutels (VAPID) maakt de functie
zelf aan en bewaart ze in `push_sleutels`; die tabel is niet leesbaar via de website.

**Eén keer instellen in Supabase:**
1. SQL Editor → `supabase/schema.sql` uitvoeren (zet ook pg_cron en pg_net aan).
2. Edge Functions → *Deploy a new function* → *Via Editor* → naam **`meldingen`** → plak `supabase/functions/meldingen/index.ts` → *Deploy*.
3. Bij die functie → *Details*: zet **Enforce JWT verification** (Verify JWT) **uit** en bewaar.
4. In de app: *Mijn* → **Meldingen aanzetten** → **Stuur me een testmelding**.

Op een iPhone werken meldingen enkel in de geïnstalleerde app (iOS 16.4 of nieuwer).

## Agenda-abonnement (Google Calendar, Apple, Outlook)

`rooster.ics` is het lessenrooster als agenda. De knop **+ Google Calendar** op de hoofdpagina
abonneert bezoekers erop (de link volgt vanzelf het adres waarop de website staat), zodat wijzigingen vanzelf in hun agenda komen (Google ververst
ongeveer elke 12 tot 24 uur). Het bestand wordt gemaakt uit het rooster in de database:

- automatisch door GitHub Actions (`.github/workflows/agenda.yml`), elke 2 uur;
- of zelf: `node tools/maak-agenda.js`.

Het adres van de website in de agenda volgt in GitHub Actions vanzelf de naam van de repository.
Met een eigen domein zet je `SITE_URL` in de workflow (of pas je de reserve aan in `tools/maak-agenda.js`).

## Stijl

- `assets/site.css`: gedeelde huisstijl (kleuren, lettertypes, menubalk, voettekst, formulieren)
- `assets/site.js`: menubalk, voettekst en animaties voor alle pagina's behalve de hoofdpagina
- `index.html` bevat daarnaast enkel de stijl die eigen is aan de hoofdpagina

## Database (Supabase)

Accounts en reservaties staan in Supabase (project `asogwgjyurkcciaamhld`, regio EU).

- `supabase/schema.sql`: tabellen, beveiliging en alle boekingsregels. Uitvoeren in
  Supabase → SQL Editor. Opnieuw uitvoeren mag: bestaande gegevens blijven behouden.
- `assets/db.js`: verbinding vanuit de website (de *publishable key* mag publiek zijn;
  de beveiliging zit in de database via Row Level Security).
- De server controleert zelf alle regels (openingsuren, 1 uur op voorhand, 10 uur per week,
  geen overlap, vervallen na 5 minuten, zaalhuur enkel voor goedgekeurde professionals).
- Leden zien enkel hun eigen reservaties; van anderen zien ze alleen *dat* een uur bezet is.
- Leden kunnen enkel hun eigen naam wijzigen; type en goedkeuring wijzigt enkel de beheerder.
- Beheerders staan in de tabel `beheerders` (e-mailadres).
- De beheerder kan in het rooster op elk vrij moment een eigen activiteit **inplannen**
  (status `intern`: geen betaling, geen weeklimiet, ook buiten de openingsuren; wel geen
  overlap met lessen of zaalhuur). Trainers zien dan "Zaal bezet", leden zien niets.
- Lesgevers zetten hun uren via de functie `zet_mijn_uren`: de server vervangt enkel hun eigen
  uren en controleert lessoort, openingsuren, gesloten periodes en overlap. **Verschuift** een
  lesgever een uur, dan verhuizen de komende reservaties mee naar het nieuwe uur (zelfde week) en
  krijgen de deelnemers een melding. **Schrapt** ze een uur, dan blijven de reservaties bestaan:
  de deelnemers krijgen een melding en de lesgever ziet hen met een ⚠️ (yoga: `beurten.html` →
  Deelnemers → *Niet meer in het rooster*; massage: Mijn agenda, met een
  knop *Annuleren*).
- **Nooit dubbel geboekt.** Elke reservatie wordt op de server één voor één gecontroleerd: het
  maximum per les, één reservatie per persoon per les, geen twee massages die overlappen, geen
  les tijdens een bevestigd evenement of een activiteit van de beheerder. Dezelfde controles
  gelden als de beheerder of een lesgever een reservatie verplaatst. Tijdstippen worden op de
  minuut afgerond.
- **Boekingsperiode.** Boeken kan `REGELS.wekenVooruit` weken vooruit (nu 6, de lopende week
  meegeteld); yoga, massage, het weekrooster en de server gebruiken dezelfde grens.
- **Massage** is meteen bevestigd (betalen ter plaatse); de massagetherapeut krijgt een melding.
- **Tijd.** Alle uren op de website zijn Belgische tijd, ook als de gsm of computer van de
  bezoeker op een andere tijdzone staat (hulpfuncties `beTijd`, `beKlok`, `nuBe` in
  `assets/boeken.js`).
- Wordt een lesgever verwijderd, zijn goedkeuring ingetrokken of zijn type gewijzigd, dan blijven de
  lessen die hij niet meer mag geven in het rooster staan, maar zonder lesgever: de beheerder kiest
  er een nieuwe voor in Beheer → Rooster. Tot dan gaan de meldingen van die uren naar de andere
  lesgevers van die les, of naar de beheerder.
- Beurtenkaarten staan in de tabel `beurten` (kaarten en correcties). Saldo = bevestigde beurten
  min reservaties met een beurt. Enkel de beheerder en de goedgekeurde lesgever van een les met
  beurten (de yoga-instructeur) kunnen betalingen bevestigen, leden zoeken en deelnemers zien;
  dat kan enkel via de functies in `schema.sql` (geen rechtstreekse toegang tot de tabel).

**Lessen, prijzen of regels gewijzigd in `assets/boeken.js`?** Open daarna `beheer.html`. Wijkt
de database af van het bestand, dan staat er bovenaan een kaart **Regels naar de database sturen**
met de verschillen; één klik en de server gebruikt dezelfde regels (het rooster en de gesloten
periodes blijven zoals ze in de database staan). Zolang je dat niet doet, rekent de server nog met
de oude waarden (bv. het oude maximum per les).

**Instellingen in Supabase die aan moeten staan** (Authentication → Sign In / Providers → Email):
*Confirm email*, *Secure email change* en *Secure password change*. De beheerder en de vaste
lesgever worden herkend aan hun e-mailadres; dat is enkel veilig als een adres eerst bevestigd
moet worden.

**Na een wijziging aan `supabase/schema.sql`:** voer het hele bestand opnieuw uit in Supabase →
SQL Editor (bestaande gegevens blijven behouden). De website werkt ook met een database die nog
niet bijgewerkt is, maar de nieuwe controles gelden pas daarna. Wijzigde
`supabase/functions/meldingen/index.ts`, rol dan ook die functie opnieuw uit.
