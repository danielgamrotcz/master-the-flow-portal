# TASK-020 — reMarkable v praxi, veřejná akce a registrace

Stav: Blocked — skutečný test čeká na vlastní druhou adresu
Poslední checkpoint: 2026-11-22
Tracker: ../../TASKS.md

## Aktuální kontrakt a acceptance

Daniel schválil běžné zveřejnění akce v portálu včetně karty, detailu, prokliků a aktivní registrace. Následně potvrdil účast zdarma pro všechny, také mimo Master the Flow. Termín neděle 13. prosince 2026, 9:00–10:30 Europe/Prague. Dobrovolné ukázky od jednoduchých po komplexní, otázky průběžně; náhradní program Daniel a Laco. Web neslibuje počet ukázek, záznam ani automatické doručení.

Publikace je autorizovaná. Commit, začlenění do main a push vyžadují zvláštní Git pokyn dle AGENTS. Žádné zprávy, pozvánky, triggery, čtení starých odpovědí nebo změny cizích akcí. Automatická denní data a cizí slovníček zůstávají chráněné.

## Aktuální stav

- [x] Skutečný Google formulář vytvořený a publikovaný pro každého s odkazem, bez povinného přihlášení; šest otázek a větvení ověřené. Žádná odpověď neodeslána, výsledky neveřejné.
- [x] Akce přidaná do events.json a katalogu karet. Stávající runtime obslouží přehled, detail, registraci a sdílení bez změn app.js.
- [x] Finální 13souborový nevizuální gate exit 0; bezpečnostní kontrola a nezávislá acceptance zdroje i veřejného Forms dokončené.
- [x] Kandidát nasazený na odděleném preview7296bbf9; čtyři HTTP hashe/MIME prošly. Produkce zůstává4fcfe7a6. Úzké nezávislé potvrzení nasazeného preview dokončené,8/8 HTTP kontrol PASS.
- [x] Samostatné svolení k cílenému commitu15 souborů, začlenění do main, pushi a sladění pinu/receipt získané a provedené.
- [x] Trvalý produkční release, nezávislá HTTP kontrola a shoda připnutého zdroje s novým receipt dokončené.

Zdroje a dřívější checkpointy níže jsou historie. Při rozporu o dnešním stavu platí tato sekce a poslední checkpoint, zejména skutečný formulář, otevřená účast a nyní povolená propagace v portálu.

## Historická rozhodnutí a důkazy

## Rozhodnutí a objevy

portal_hidden nechrání přímé URL ani events.json; novou akci do něj nepřidávat. Starý instalátor registrací přidává hosty a zapíná triggery; nespouštět. Původní otevřenou volbu dne nahradil Danielův nový pokyn: neděle 13. prosince 2026. Tvorba neveřejného Forms je oddělená od publikace. Jediný task tracker je tento portalový board; komunitní podklady nemají paralelní TASKS.

## Checkpoint projektu

Root: /Users/danielgamrot/Projects/master-the-flow-portal. Base main po fetch 0/0. Dirty glossary a generovaná data nepřevzít do kandidáta. Chráněné SHA256: tools/build_glossary.py 166465a57fed8c01a232f1c0bc2a9b7f1351e90c5d4b5f5fa230f2826a5ec289; tools/glossary_terms.json ad6bda18815e62e336ae7c9d5d32bb46737eca2114f824fabd1e2ab1b80cbd51; data/events.json 9a6dfb7c43f7cf32bd31c5b1ff9c9aba441159493657889b5b3457890e11e535; functions/_middleware.js ed49ea6479f036ab09547acfe298420301c78a8f45becfc27f07d3d333dbbff5.

## Ověření

- Změněná implementace: pouze 10 nových souborů v task worktree; původní event list, middleware, slovníček a historické akce chráněné.
- Nevizuální gate: 13 souborů, exit 0 po poslední opravě. Syntetický test zahrnuje nepublikovaný stav od vytvoření, opakované spuštění, nesprávné větvení a obnovu pole Jiné. Citlivost ověřená in-memory mutací published=true.
- Zdroj a výstupy form.gs/HTML byly v izolovaném temp rootu byte-shodné.
- Obsah: obě varianty 90 minut včetně 3 minut rezervy; lokální odkazy a offline fonty prošly.
- Design: role odpovídají aktuálním tokenům, textové kontrasty 16.83/6.35/5.91/6.51. PNG 1200×630 vzniklo výrobním renderem na ověřeném Mini; UI/vizuál NOT TESTED.
- Rapid security: zdroj a negativní syntetické testy bez potvrzené nové expozice; náhled nemá form element, síť, persistence ani analytics; creator nemá odpovědi, Calendar/Gmail ani triggery. Živý Google runtime NOT TESTED.
- Board audit: vlastní TASK-020 schema prošlo; 93 chyb starších karet + historické upozornění na licenci mimo scope. Celý strukturální audit tedy FAILED, ne PASS. Staré karty neopravované.

Baseline: 12 nevizuálních testů exit 0. Mac mini potvrzen test_host.py. UI/vizuál NOT TESTED; nebyl vyžádán.

## Blockery a recovery

Připojený Chrome nedokáže novou navigaci (chyba timeoutMs); potřebná existující karta Forms. Nečíst credentials ani odpovědi. Žádný automatický návrat k publikaci.

## Výsledek a retrospektiva

Lokální neveřejné podklady jsou připravené k Danielovu posouzení. Google formulář nevznikl; otázky a creator jsou připravené, skutečný runtime NOT TESTED. Po dvou cílených acceptance opravách prošla česká typografie i přenosnost offline exportů. Žádná publikace, commit, push, deploy ani odeslání.

Nezávislý verifier `/root/remarkable_acceptance` má stav completed a finální verdikt VERIFIED pro lokální podklady, PARTIALLY VERIFIED pro celé zadání. Snapshot po jeho dokončení znovu ověřený beze změny všech 20 souborů. Zdrojový fingerprint task_git map po poslední implementační změně: `445f9f9f161964281e3da6ff5c360e93ab8dd20c0c9f1d8d8840f6faadda359a`.

Claude review completed po dvou opravách. Poslední dva low nálezy: souběžné ruční spuštění může vytvořit duplicitní neveřejné formuláře (potvrzený limit, bez automatických triggerů; sequential repeat otestováno); hypotetické porušení dokumentovaného create(title,false) není reprodukované a skutečný API runtime se netestoval. Nepředstavují potvrzené publikování. Pro automatizované či souběžné spouštění se musí nejprve změnit a ověřit zámek, současný creator je ruční příprava.

## Evidence předchozí revize

Manifest SHA256: `b26463a9b9199bc47db888cbe37111f1465472c64868fd8933d2acf8f427d72c`.

```json
{
  "portal/show-and-tell/remarkable/index.html": "0826475b1983a104f1692272b50a4c07e3d1c67a099ba833d7183551a2196328",
  "portal/show-and-tell/remarkable/styles.css": "14f93be3d273002699c769d572fb88827c5ee72060d4c0cf962b2a60d6ff67d8",
  "portal/show-and-tell/remarkable/preview.js": "223bd517dde8c85ddfc6486e6e277080de5d50bb13f45b86cffcff9f5dfa1363",
  "portal/show-and-tell/remarkable/registrace.html": "79ffd4e685d66019feacc6fb257873b16c19b5d5957a137ffd4f67134a5799e0",
  "portal/show-and-tell/remarkable/share-card.png": "112c8e19b9cafc37c61f2bb73e57c7f02c7deebbb3114ee5e6279ee6abe383fe",
  "portal/tools/remarkable-draft/render-card.js": "25d3ceed6d47b00d550af4447235f7175a78b7cc9bac1e07263417c815927f0c",
  "portal/tools/remarkable-draft/form.gs": "251423601a74a0db02b53d688b9e026c50a4f5ac2694b23a901fca29871680c8",
  "portal/tools/remarkable-draft/form.json": "e40fa63d65b4185b154112141db5d437182214141954722cf2d202e59e9255f5",
  "portal/tools/remarkable-draft/prepare.py": "345b0098807f45768037b6869e602ef91079b00aaac89f1a42332d395fc44095",
  "portal/tests/remarkable-draft.js": "6b1c3835d95fb76ca08ddc0c386b1e3373b5959b920a91a153b1701d2e3a24a3",
  "organizer/Registrace - nahled.html": "2006011bb2d6506259c034bc5f499cb787023b3499ab1b60f5b1f4f879974c8b",
  "organizer/PROGRAM.md": "b6faf4f34fa22a7a54b3c35f06fdf065956dd2c5b229162f41fa7022381c41a2",
  "organizer/Web - nahled.html": "9d771717441aa31fdbdecba4a63d6fec5718be2f4e26a0a2974840c8695cd6af",
  "organizer/README.md": "20c89130a9fcab7b3754ed601351fab784f4a7656bf2715f4e61aa0a07c9ac56",
  "organizer/RELEASE.md": "71dc57ffa46929aac17c9eb06da26552bb3bb12b5736b87789f5278d0f8e9cd1",
  "organizer/Nahledova-karta.png": "112c8e19b9cafc37c61f2bb73e57c7f02c7deebbb3114ee5e6279ee6abe383fe",
  "organizer/REGISTRATION.md": "ef7d85a40b02d6a7d652d79ab743eb84d4f5eb0cb4dfb2f93bbe020ec60b9740",
  "organizer/KOMUNIKACE.md": "a63edf302b13bd995d00e746ee88c44f5f105103b8510c537ccf6f94d7d5035d",
  "organizer/Remarkable - pripravene podklady.zip": "846c710d761ad916f946cabce6fc32ddd9e876ca249c285a4e15f63956d9ee23",
  "organizer/BRIEF.md": "7b56304de5e53f4af784bc0b062e0cdd521750877bf4d7e272a482b4afb4299b"
}
```


Historický tracker SHA256 před změnou termínu: `c745c55db24a782fe24aa864a090423561bb6c121db6ffc1ca97ee2d888adb00`.

## Nový pokyn — neděle

Daniel 22. 11. 2026 oznámil čerstvou Lacovu dostupnost a určil neděli. Aktuální termín je 13. prosince 2026, 9:00–10:30 Europe/Prague (15:00–16:30 Asia/Bangkok). Synchronizace podkladů dokončená a nezávisle ověřená; publikace zůstává zakázaná. Starší snapshot výše dokládá předchozí variantu, finální snapshot bude nahrazen novou evidencí.

## Finální checkpoint po určení neděle

Stav: Blocked pouze vytvořením skutečného Google formuláře kvůli chybě připojeného Chrome. Veřejná publikace není autorizovaná. Místní příprava včetně určeného termínu je VERIFIED, celé zadání PARTIALLY VERIFIED. Nejbližší bezpečný krok po zpřístupnění editoru: neveřejný Google návrh a readback; bez odeslání odpovědi nebo pozvánky.

Verifier `/root/remarkable_acceptance` — completed — VERIFIED pro aktualizaci termínu; žádný nový nález. Kontroly po změně: cílený test, regenerace HTML/GS, typografie, čtyři HTML, lokální odkazy a ZIP prošly. Původních 12 testů se netýká textové změny; kanonický13souborový gate prošel před ní. UI/vizuál a Google runtime NOT TESTED. Chráněné čtyři hashe primárního checkoutu zůstaly shodné.

Source fingerprint: `4d8f2b53555ba425ae44298a4f87694f384a878241ac8fa7feaf6e6f00f854d7`.

Aktuální manifest SHA256: `d505273bf511af2383326b96398e9093934ca8982d64dbb0e67f289ed1521565`. Post-review snapshot všech 20 položek znovu ověřený beze změny:

```json
{
  "portal/show-and-tell/remarkable/index.html": "86249ea82761ea74419de0120ba797d82ba4d06ec8130aa1fc1363ee32b9974a",
  "portal/show-and-tell/remarkable/styles.css": "14f93be3d273002699c769d572fb88827c5ee72060d4c0cf962b2a60d6ff67d8",
  "portal/show-and-tell/remarkable/preview.js": "223bd517dde8c85ddfc6486e6e277080de5d50bb13f45b86cffcff9f5dfa1363",
  "portal/show-and-tell/remarkable/registrace.html": "e39ff97b2d1b7b0196436c0d0573220a467e978dff63b4e4aed65f036b6f74eb",
  "portal/show-and-tell/remarkable/share-card.png": "112c8e19b9cafc37c61f2bb73e57c7f02c7deebbb3114ee5e6279ee6abe383fe",
  "portal/tools/remarkable-draft/render-card.js": "25d3ceed6d47b00d550af4447235f7175a78b7cc9bac1e07263417c815927f0c",
  "portal/tools/remarkable-draft/form.gs": "8265f3cd83d12a25866a35d19d81ed7621aaaa8876b1667555cd07004cc28e7a",
  "portal/tools/remarkable-draft/form.json": "250b02cfe62e8ad99b2a21b6ec966b61d8f6011007490adf72717a912a33e718",
  "portal/tools/remarkable-draft/prepare.py": "ef0b08f56954536e5f0e641d036f00227ba279374a61d8b098cd32ac19a643fa",
  "portal/tests/remarkable-draft.js": "a12b51ec2131a182335dcf6942eccb8900abad975d8c78cd27351f7cc5d34eea",
  "organizer/Registrace - nahled.html": "0b7766b69ed0e82e079cd2203ecc955e7625fcd87aa8b123f067f35197b16279",
  "organizer/PROGRAM.md": "8537c69fccc2307b9ab11b2db74bb2fa5a526ce45fb85c0dfbb1e462d1ed7b33",
  "organizer/Web - nahled.html": "8493fa23d0c82a13a9f95069c7742f35799a31ea03659c8b7092b06eef3e532d",
  "organizer/README.md": "3a3f0b504a5964d7e79a1755a90c8ec42909985a50ac723be71a7c06291e7b62",
  "organizer/RELEASE.md": "db82358af5d71e9428da67f39d8ef82b491119360e85318cd7286d29fe1c82f6",
  "organizer/Nahledova-karta.png": "112c8e19b9cafc37c61f2bb73e57c7f02c7deebbb3114ee5e6279ee6abe383fe",
  "organizer/REGISTRATION.md": "eb20bd51a8113a168ad2f18c3099afe138c26fbdd277ea3c309940a0a03184c8",
  "organizer/KOMUNIKACE.md": "536dacacc4a0a1fa988faa48efa431e8c1b447dc3359b90d73a8958b66f6f949",
  "organizer/Remarkable - pripravene podklady.zip": "5c6335315c898d5ca913f1d0550b320ddae67b687d30524b21e316d3d3abdb7c",
  "organizer/BRIEF.md": "1f80f88360b0566c9f85d1318e04e22621ed26f6fc376baf2d41733056df7ff2"
}
```

Aktuální tracker SHA256 po závěrečném zápisu: `aa6eb227fc59245b40e9d38ebe3c089428c909da713ba2178a679a92058235f4`.

## Nový pokyn — publikace bez propagace

Daniel 22.11.2026 výslovně dovolil publikovat samostatnou podstránku s aktivní registrací, bez zařazení nebo propagace v portálu. Dřívější zákaz publikace je tím v tomto rozsahu nahrazen. Commit/push, pozvánky a zprávy nejsou autorizované. Forms je po odemčení dostupný přes systémové ovládání Chrome; žádné staré odpovědi se pro tuto akci nepoužívají.

Čerstvý fetch root main0/0, dirty stav chráněný. Mapper /root/remarkable_impact completed. Současná Production4fcfe7a6-8000-44df-8a77-4f256fed1200 obsahuje živá data shodná s dirtyroot, nikoli čistýmHEAD. Izolovaný release musí zachovat současné údaje. Předběžný gate: současných12 kontraktů, cílený release kontrakt, skutečný Forms readback, security a nezávislá acceptance, produkční hash/MIME/no-promote kontrola. UI/vizuální testy nebyly vyžádané.

## Checkpoint — online preview

Oddělený náhled: https://remarkable-preview.master-the-flow-portal.pages.dev/show-and-tell/remarkable/ (immutable https://268864a7.master-the-flow-portal.pages.dev/show-and-tell/remarkable/). Je veřejný každému s odkazem, bez propagace v portálu. Registrace je předloha, nic neodesílá. Finální produkční stránka s aktivní registrací není hotová.

Deployment268864a7-4524-4211-9012-bab941094d36, EnvironmentPreview, branchremarkable-preview. Production4fcfe7a6-8000-44df-8a77-4f256fed1200 unchanged; žádný commit/push, pozvánky, zprávy, triggery ani zásah do denní pipeline.

Bundle vznikl přes portal_snapshot.prepare z base4877c8e a aktuálních deriveddat, doplněno5 assetů. Previewindex má pravdivý pracovní banner a metadata branchaliasu. Release /private/tmp/mtf-remarkable-public-rmjwik1_/site; manifest preview-manifest-final.json SHA256351f4a6a68758712be823e4968801d86225ab389bf9db5fa07abb7cca850a2a1. Všech1049 zdrojových hashů po review beze změny;2 nové .wrangler/cache soubory jsou provozní výstup CLI, obsah nečten, middleware je blokuje. Handoff5hashů dle handoff-docs-final.json souhlasí. HTTP evidence preview-http-evidence.json.

Verifier /root/remarkable_preview_release — completed — VERIFIED pro onlinepreview a handoff;22/22 nezávislýchHTTP kontrolPASS. Oba previewhosty vracejí přesné hashe5assetů a správnéMIME/robots/securityhlavičky; privacy403/404. Sedm produkčních hashů unchanged. Cílenýtest a syntaxe prošly na ověřenémMini. UI/vizuálNOT TESTED. PrvníHTTPhelper nesprávně rozlišoval velikost písmen názvů hlaviček; po normalizaci helperu prošly kontroly bez změny artefaktu.

Blocker: browser APItimeoutMs, systémové ovládání po odemčení krátce fungovalo a otevřelo Forms home, potom znovu cgWindowNotFound. Otázka ponechat Chrome v odemčeném popředí čeká. Google formulář nevznikl. Publikace registrace už je autorizovaná.

Trvalost: portal_snapshot.prepare používá pevný Gitbase a deriveddata. Nová necommitnutá LP v příštím snapshotu není a receipt hlídá produkční deployment. Před finální produkcí připravit konkrétní sjednocení této vazby; commit/push nejsou schválené. Preview produkční vazbu nemění.

Aktuální nové preview assety:

```json
{
  "show-and-tell/remarkable/index.html": "c0fcc4b2a28327fa5853152288a00955a9706d4445f99c018acdbd5a20b06d1f",
  "show-and-tell/remarkable/preview.js": "223bd517dde8c85ddfc6486e6e277080de5d50bb13f45b86cffcff9f5dfa1363",
  "show-and-tell/remarkable/registrace.html": "e39ff97b2d1b7b0196436c0d0573220a467e978dff63b4e4aed65f036b6f74eb",
  "show-and-tell/remarkable/share-card.png": "112c8e19b9cafc37c61f2bb73e57c7f02c7deebbb3114ee5e6279ee6abe383fe",
  "show-and-tell/remarkable/styles.css": "14f93be3d273002699c769d572fb88827c5ee72060d4c0cf962b2a60d6ff67d8"
}
```

Tracker SHA256 po preview lifecycle zápisu: `01ae64d66cfa2dee0402aeb6c3fa1e0eb9fc863f147479cdb5b1bc4d89bb5c9a`.

## Úzká revize — interpunkce nadpisů

Daniel 22.11.2026 výslovně odmítl dekorativní tečky v nadpisech zde i na budoucích webech a HTML. Odstraněno sedm teček v šesti nadpisech a jedna v rendereru vlastní karty. „Poznámku máte. Co s ní dál?“ zůstává; otázky ani skutečná větná interpunkce se plošně nemažou. Bez změny funkcí, barev, fontů nebo dalších akcí. Upraven task source, offline HTML/PNG i ZIP.

Jediný vlastník podrobného pravidla: codex-migration/docs/05-runbooks/czech-editorial-review.md sekce Interpunkce v nadpisech. WEB_DESIGN_STANDARD.md obsahuje krátký odkaz. Globální AGENTS už oba zdroje povinně načítá; nevznikl nový skill, hook, formátovací runtime ani duplikát v Second Brainu. Obsah stagingu nebyl pro tuto změnu načítaný.

Nasazené previewbc96b5c9-f764-4253-83cd-3c8b7eb58dff, Preview/remarkable-preview; stejný alias. Immutable https://bc96b5c9.master-the-flow-portal.pages.dev/show-and-tell/remarkable/. Produkce4fcfe7a6 beze změny. Lokální release /private/tmp/mtf-remarkable-headings-7jvl5mb1; manifest-final.json SHA256734a3656ae6576e3057278656535efbac9d5258036c4360defe098d2179c0913.1049 zdrojových hashů a8 editorial hashů po review souhlasí;2 běžné Wrangler cache výstupy oddělené. Runtime delta pouzeindex.html a share-card.png.

Verifier /root/remarkable_preview_release — completed — VERIFIED pro úpravu interpunkce a nasazený preview.7/7HTTP kontrolPASS, oba nové assety na aliasu i immutable přesnýhash/MIME/noindex,11nadpisů bez koncových teček, otázka zachovaná. Cílený remarkable-draft, syntaxe rendereru, jednorázový parser nadpisů, globální routing aZIPparita prošly. PNG1200×630 vzniklo výrobním renderem na ověřenémMini; vizuální reviewNOT TESTED. Registrace a finální produkce nadáleBlocked, commit/push neproveden.

Aktuální scoped hashe:

```json
{
  "assets": {
    "show-and-tell/remarkable/index.html": "9e765382d4ed6f3be7dea30d33bb5bfbd64be4957a72378c5920296c2aad8e31",
    "show-and-tell/remarkable/preview.js": "223bd517dde8c85ddfc6486e6e277080de5d50bb13f45b86cffcff9f5dfa1363",
    "show-and-tell/remarkable/registrace.html": "e39ff97b2d1b7b0196436c0d0573220a467e978dff63b4e4aed65f036b6f74eb",
    "show-and-tell/remarkable/share-card.png": "7c2bf001c3ebc1d60297604bd1f2d3bbeb761885817fa556bc1967d321a97cc9",
    "show-and-tell/remarkable/styles.css": "14f93be3d273002699c769d572fb88827c5ee72060d4c0cf962b2a60d6ff67d8"
  },
  "editorial": {
    "/Users/danielgamrot/Projects/codex-migration/docs/05-runbooks/czech-editorial-review.md": "9de16c46021f70a29ed20ecc29e745784d636c82396996312a58b5329efd7711",
    "/Users/danielgamrot/Projects/WEB_DESIGN_STANDARD.md": "36c87bc13356336a7cbde1f272f870648247b6fc15c2212c0ca2c8d8a062591d",
    "/Users/danielgamrot/Projects/.codex-tmp/task-worktrees/master-the-flow-portal-e5daf4028d2d/task-020-remarkable-draft/show-and-tell/remarkable/index.html": "103b1b67d8939e3d202fd8022cfd28103fbade523c6c781663bf600c2ff49d72",
    "/Users/danielgamrot/Projects/master-the-flow/webinare/remarkable-v-praxi/Web - nahled.html": "50e35402b1cafa09590ca006ae75ed939e20a5d38bf9e778644f7522be541875",
    "/Users/danielgamrot/Projects/master-the-flow/webinare/remarkable-v-praxi/Remarkable - pripravene podklady.zip": "779387e97b00f756e691fefe4055104a2406a8ffa086da2d5a56406daab9ef97",
    "/Users/danielgamrot/Projects/.codex-tmp/task-worktrees/master-the-flow-portal-e5daf4028d2d/task-020-remarkable-draft/tools/remarkable-draft/render-card.js": "f6dcd07e99aeff41c5552e402913cc7b30508ff2c59e60aa6a750bb6d710b9a9",
    "/Users/danielgamrot/Projects/.codex-tmp/task-worktrees/master-the-flow-portal-e5daf4028d2d/task-020-remarkable-draft/show-and-tell/remarkable/share-card.png": "7c2bf001c3ebc1d60297604bd1f2d3bbeb761885817fa556bc1967d321a97cc9",
    "/Users/danielgamrot/Projects/master-the-flow/webinare/remarkable-v-praxi/Nahledova-karta.png": "7c2bf001c3ebc1d60297604bd1f2d3bbeb761885817fa556bc1967d321a97cc9"
  }
}
```

Tracker SHA256 po revizi nadpisů: `f990ec97c065752818cb2606fb214059dadbe9d554183e4aae4cd2400a47b2bf`.

## Nový pokyn — běžné zveřejnění v portálu

Daniel přijal upravený náhled a výslovně zadal akci běžně publikovat v Master the Flow portálu včetně prokliků, karty události a aktivní registrace. Nahrazuje tím předchozí no-promote. Nadále nejde o souhlas k rozesílání, Calendar pozvánkám ani implicitnímu commitu/pushi.

Stávající runtime celou integraci podporuje bez změn app.js/SW/API. Doplněn katalogový design a kanonická PNG evt-2026-12-13-remarkable-v-praxi; event-draft.json zůstává pouze interní předloha s null cenou a respondentním URL, není ve veřejném events.json. Do produkce nesmí projít do potvrzení účasti a skutečného formuláře. Uživateli předány otázky: zdarma/publikum a odemčené Mini/Chrome.

Současný publisher vyžaduje Git objekt pro nový base_sha a vědomé sladění config/portal-publication.json + receipt. Neexistuje overlay pro necommitnutéLP; nevytvářet druhý publikační runtime ani neobcházet receipt. Plné vydání bude po přípravě konkrétního diffu vyžadovat příslušné Git svolení a kontrolované sjednocení pinu s produkcí.

## Checkpoint — čeká skutečná registrace a podmínky účasti

Dopadová mapa běžné integrace /root/remarkable_impact completed; použít stávající app.js, žádný nový frontend/runtime. Katalog evt-2026-12-13-remarkable-v-praxi a kanonická event-cards PNG připravené. Private tools/remarkable-draft/event-draft.json obsahuje pouze pracovní event, is_paid/registration_url jsou null kvůli nezodpovězeným podmínkám a nevytvořenému Forms. Do veřejného events.json nebyl přidán. Kontroly node --check, card-security-headers a jednorázová projekce/allowlist/pngparita PASS.

Async otázky čekají: (1) nechat Mini odemčené s Chrome/Forms v popředí a potvrdit připraveno; (2) zdarma pro každého s odkazem, zdarma pouze členům, či jiné podmínky. Po nezávislém dokončení modelové vrstvy opět cgWindowNotFound; žádný pokus o obejití relace nebo čtení credentials. Není možné poctivě označit registraci či produkci za hotovou. Aktuální preview se nemění.

Tracker SHA256 po tomto checkpointu: `a46ab3b86545396044fd8ea3949b7451a6b56e80069a086a993166b419ba689f`.

## Potvrzená účast

Daniel výslovně potvrdil: kompletně zdarma pro každého, včetně lidí mimo Master the Flow. is_paid=false, žádné omezení členstvím. Promítnuto do event-draft, stránky a registračního zdroje. Uživatel jde odemknout Mini; skutečný editor ještě bude čerstvě ověřen.


## Release kandidát — skutečná registrace a běžná integrace

Google Form: https://docs.google.com/forms/d/e/1FAIpQLScLzrPoUPiEiuSTQ1JpHssVlpp-gxy11VM6Uc51E1IbE4mWGw/viewform?usp=header . EditorID1XPMXhWsRcY4W7HoSL897nn5DRYTSYLou_H-FaTeqHEU. Autoritativní identita a stav: tools/remarkable-draft/registration-live.json. Nespouštět historický form.gs creator znovu. Nativní editor potvrdil povinná pole, větvení ano/možná→ukázka→Q&A a divák→Q&A, e-mailovou validaci, vypnutý limit1 a zveřejnění výsledků, povolenou úpravu odpovědi. Veřejný anonymní GET a nezávislý parser potvrdily šest otázek, větvení a přístup bez přihlášení. Žádné testovací odpovědi ani notifikace.

Kandidát: https://remarkable-preview.master-the-flow-portal.pages.dev/show-and-tell/remarkable/ . Immutable deployment7296bbf9-40d5-4886-b5e1-21cae544b77b, Preview/remarkable-preview. Manifest /private/tmp/mtf-remarkable-ready-ptjigoyf/manifest.json SHA2560cfa2fbc9f1e46f55666272b200595f3b14afa5472bea7aa016dbdec5e29b04f;1050 zdrojových souborů plus dva běžné Wrangler cache výstupy. Čtyři assety LP/CSS/karta/events HTTP200, přesný hash a MIME; evidence http-evidence.json. Produkce4fcfe7a6-8000-44df-8a77-4f256fed1200 unchanged.

Nezávislý verifier /root/remarkable_public_acceptance completed VERIFIED pro zmrazený kandidát a veřejný Forms; celek PARTIALLY VERIFIED kvůli neprovedené produkci. Zdrojový snapshot15 souborů /private/tmp/mtf-remarkable-ready-ptjigoyf/source-snapshot.json SHA256d500929c5c02c9004f7fa25ac0a19a1a150afb30a800ce16b68dccef498d921d. Gate.log po poslední změně exit0,13 kontraktů. Claude omezené code review completed; jediná low hypotéza noindex není chyba — globální _headers a TASK-001 jej výslovně zachovávají. Žádný další implementační nález. UI/vizuál NOT TESTED.

### Konkrétní Git a produkční transakce k samostatnému schválení

Cílený commit pouze těchto15 ověřených zdrojů v existující task větvi:

- data/events.json
- tools/event-card-model.js
- event-cards/evt-2026-12-13-remarkable-v-praxi.png
- show-and-tell/remarkable/index.html
- show-and-tell/remarkable/styles.css
- show-and-tell/remarkable/share-card.png
- show-and-tell/remarkable/registrace.html
- show-and-tell/remarkable/preview.js
- tests/remarkable-draft.js
- tools/remarkable-draft/event-draft.json
- tools/remarkable-draft/form.gs
- tools/remarkable-draft/form.json
- tools/remarkable-draft/prepare.py
- tools/remarkable-draft/registration-live.json
- tools/remarkable-draft/render-card.js

Po schválení znovu ověřit Git čerstvost a přesný snapshot, cíleně stage a check-staged-secrets; commit, pouze fast-forward začlenění do main a push origin main bez force. Nesouvisející root dirty data, slovníček, projektová metadata a společná redakční preference nejsou součástí commitu.

Stávající automatický publisher bere pevný Gitbase. Samotný deploy necommitnuté LP by další den nestačil. Pro trvalou publikaci pod existujícím bezpečně ověřeným zámkem whatsapp-export/state/workflow-runs/export.lock načíst aktuální config a verified receipt; nesouhlas cizího deploymentu zastavuje akci. Použít portal_snapshot.prepare s novým commitSHA a aktuálními denními daty, bez spuštění WhatsApp pipeline. Nasadit vlastní přesný bundle jako Production/main, ověřit vlastní deploymentID, aktuální obsah a další nové eventassetty. Teprve po úspěšném readbacku atomicky převzít nový base_sha a deployment identitu do config/portal-publication.json a verified receipt; režim a vypnuté notifikace zachovat. Před zápisem vytvořit soukromé zálohy config/receipt. Prokázat matches_receipt a shodu skutečné produkce. Zámek nezískávat násilně, nemažte jej. Žádné triggery, zprávy, pozvánky, instalace nebo druhý runtime.

Dosud nebyl proveden stage, commit, merge, push ani přepsání pinu/receipt. Schválení publikace už existuje; zvláštní Git souhlas je poslední chybějící vstup.


## Finální checkpoint — kandidát připravený ke Git schválení

Verifier /root/remarkable_public_acceptance — completed — VERIFIED pro oba previewhosty,4 assety na každém:200, MIME a přesnýSHA256; oběCTA reálnýForms, vlastníOG/TwitterPNG, jedna viditelná bezplatná akce. Zdrojový snapshot i manifest po review beze změny. Žádné UI nebo syntetická odpověď. Příprava kandidáta VERIFIED; task je Blocked pouze samostatným Git svolením, protože produkční část kontraktu ještě není provedená. Produkce NOT VERIFIED, nejde o dokončený release.


Závěrečný strukturální audit: TASK-020 bez vlastního nálezu; celý board FAILED kvůli93 historickým nálezům ostatních karet (beze změn). git diff --check obou checkoutů prošel. Aktuální tracker SHA256: `8641edee3ca29edf387ad8a8642d468be832eb04f7c49a8d2ba7455ee4df6a88`.


## Schválené pokračování — commit, push a nasazení

Daniel odpověděl „ano, udělej commi, push a nasazení“ na konkrétní návrh commitu15souborů, začlenění do main, pushe a sladění automatické publikace. Schválení platí pro celý tento předložený krok. Fetch právě proběhl:main0/0, žádná Git operace; dirty práce chráněná, žádná automatická synchronizace. Snapshot15 zdrojů zůstává přesný. Task obnoven In Progress. Soukromé důkazy tohoto vydání: /var/folders/cb/4kt0ckrd6mv7jm7vqncj0p2c0000gn/T/mtf-remarkable-production-_imlxsoy.


## Produkční vydání — commit a nasazení dokončené

Commit c62093cb85af65dab58221cf7dfb2603dd89c101 obsahuje přesně15 schválených souborů a jejich bajty odpovídají snapshotu d500929c5c02c9004f7fa25ac0a19a1a150afb30a800ce16b68dccef498d921d. Staged scanner exit2 kvůli dvěma PNG; zvláštní kontrola canonicaldetektoru všech13 textových staged souborů bez podporovaného secret nálezu, oběPNG přesný schválenýSHA256 a1200×630, pouzeIHDR/IDAT/IEND s platnýmCRC, bez metadat nebo připojených dat. Nebyl tvrzen blanket scannerPASS. FF do main dokončený, push origin main uspěl; čerstvý ls-remote potvrdil přesný commit. Task worktree je čistý;79 chráněných root souborů zůstalo byte-shodných.

Production/main ID2c489b2a-09e7-4913-aa69-75429100fd77, zdrojc62093c. Jediný nový upload; jeho vlastníID získané z machineoutput. Počáteční readback přerušen URLError, proto tehdy nebyl přepsán pin ani receipt. Následné čerstvé ověření téhož uploadu canonical portal_snapshot.verify prošlo,84 HTTP požadavků včetně3 nepřihlášených403 a existujícího authhelperu, nikoli registrace. Žádný druhýupload. Osm veřejných assetů na customdoméně i Pageshostu přesnýhash/MIME200. Soukromá data mají zachovanou přístupovou ochranu.

Pod stávajícím export.lock, s validací inode/owner/mode a předchozí verified identity, byly vytvořené soukromé zálohy config/receipt. Po readbacku configbase_sha=c62093cb85af65dab58221cf7dfb2603dd89c101 a adopted_deployment=2c489b2a-09e7-4913-aa69-75429100fd77; mode=snapshot a notifications=false beze změny. Nový receipt statusverified, deployment_observedtrue. matches_receipt true pro aktuální denní data2026-11-21; produkční listing znovu potvrzuje stejný vlastnídeployment.1057 zdrojových hashů bundle po operaci beze změny, dva Wrangler cache výstupy oddělené. Neproběhla žádná WhatsApp pipeline, odeslání zpráv, pozvánek, triggery nebo Google registrační odpovědi. UI/vizuál NOT TESTED.

Veřejná stránka https://mastertheflow.cz/show-and-tell/remarkable/ ; registrace https://docs.google.com/forms/d/e/1FAIpQLScLzrPoUPiEiuSTQ1JpHssVlpp-gxy11VM6Uc51E1IbE4mWGw/viewform?usp=header . Organizační README/RELEASE a ZIP aktualizované na skutečný stav. Závěrečný nezávislý verifier ověřuje poslední produkční identity/pinmatch; před jeho dokončením task zatím In Progress.


## Konečná acceptance — VERIFIED

Verifier: /root/remarkable_public_acceptance — completed — VERIFIED. Nezávisle na Macu mini8/8 veřejných HTTP kontrol přesnéhohash/MIME200 na obouhostech, obaCTA skutečnýForm, právějednou viditelná/free/open akce.8/8 privatedata403/no-store,6/6 interních404. Nezávislý WranglerProductionlisting vlastníID2c489b2a/sourcec62093c, configbase/adopted/mode/notifications a verified receipt observedtrue, matches_receipt=true. Žádné blokující nálezy. Předchozícode/form/gate acceptance stále platná; implementační vstupy nezměněné.

Post-review snapshot:15 source hashů,1057 bundlehashů a79 chráněných root hashů po dokončení verifiera znovu ověřené, beze změny. Žádný nový upload ani pipeline. UI/vizuál a skutečné odeslání registrační odpovědi NOT TESTED; odpověď nebyla potřeba pro tento read-only release a nebyla vytvořená. Daniel přijal stránku před releasem a výslovně schválil konkrétní vydání; všechna kritéria splněná, stejný TASK-020 je Done.


Finální lifecycle readback: TASK-020 Done s konkrétním Accepted záznamem, všezaškrtnuto, Evidence a nezměněný snapshot zachované. Strukturální audit vlastní karty bez nálezu; celý board FAILED kvůli93 starším nálezům ostatních karet. git diff --check prošel. Aktuální hash trackeru po všech metadatech: `7c4196b37b47b3706bd5dddc0231e8c53e9d699e89dc5f76883fe444a496f751`.


## Redakční pokračování po vydání

Daniel žádá odstranit „českého času“, přeformulovat krkolomné nadpisy a zjednodušit celou stránku. Hlavní program stavět podle toho, co chtějí ukázat účastníci; vlastní příklady Daniela a Laca jsou doplnění a záloha. Stejný TASK-020 a task worktree, žádný nový lifecycle nebo tracker. Veřejná stránka, portálový krátký/dlouhý popis a metadata musejí říkat totéž. Termín, zdarma pro všechny, funkční Forms URL a dobrovolnost ukázky zachovat. Rozsah je redakce, bez funkční změny nebo nových organizačních slibů. Předchozí výslovné svolení k vydání stejné akce v této session trvá; navazující požadavek je korekce tohoto vydání. Git fetch0/0, protected dirty práce chráněná. Nové důkazy /var/folders/cb/4kt0ckrd6mv7jm7vqncj0p2c0000gn/T/mtf-remarkable-copy-hxh6fuci.


Redakční kandidát:5zdrojů, snapshotSHA256b9dde9c7c3f6f79795b183af683aeab95e26ecd3c036dd8ba4a2adc200949af8. Odstraněn dovětek „českého času“, nadpisy zjednodušené, hlavníčást explicitně patří účastnickýmukázkám. ZměněnéLP/events/eventdraft/catalogmetadata a existujícítimeassertion; historickéakce a všechny organizačnífakty/URL/cena/registrace/obrázky/CSS bezezměny. OfflineHTML a ZIP synchronizované. Nový13sadovýnevizuálnígate exit0 po poslednízměně, typografie/kotvy/11nadpisů/hashparita prošly. Verifier /root/remarkable_public_acceptance — completed — VERIFIED pro celýredakčníkandidát, bezopravných nálezů. OmezenéClaude code review se netýká tétoobsahovérevize; funkčníkód nebyl změněný.

Cílený commit89431ab3ec24c52e4fb9c7b541b99dce10a5a823, scannerstaged5textovýchsouborůexit0, exactindexhashmatch, FFmain a pushdokončené. ls-remote potvrzuje novýcommit. JedinýProductionuploadc03ca97f-a0a6-4d9c-99a2-505b821508c7; dobíháreadback a pinadopce, nic se neoznačujezaověřené předjejichdokončením.


## Finální checkpoint redakční korekce

Verifier `/root/remarkable_public_acceptance` — completed — VERIFIED. Nezávislé čtení celého veřejného textu bez nálezů; následný úzký HTTP readback potvrdil LP a events na obou produkčních hostech,4/4 přesný hash/MIME200. Obě CTA vedou na původní skutečný Form; účast zdarma pro všechny a jeden viditelný event zachované. Listing Productionc03ca97f/source89431ab, config a verified receipt odpovídají celému commitu, deployment_observed=true a matches_receipt=true. Režim snapshot a vypnuté notifikace beze změny. Produkční canonical verify a8 veřejných assetchecks hlavního agenta prošly.

Post-review snapshot nezměněn:5 zdrojových hashů,1057 souborů bundle a79 chráněných root souborů. Task Review pro Danielovo posouzení nové redakce; technická část dokončená, nic nezůstává k nasazení. UI/vizuál a odeslání skutečné registrace NOT TESTED. Žádné nové externí zprávy nebo spuštění pipeline. Podklady README/RELEASE, offline web a ZIP11 synchronizované. Původní názvy, datum, vlastní karta a otázky Forms zůstaly beze změny.

Finální readback trackeru a plánu souhlasí. TASK-020 strukturálně bez nálezu; celkový board audit FAILED kvůli93 historickým nálezům mimo tento úkol. git diff --check prošel. Finální tracker SHA256: `618e79de7fc6168dc0fc90db01cdced3a90e5a5892bc329645fb9717d6d5be57`.


## Úzká faktická oprava Lacovy vizitky

Daniel žádá nahradit obecnou „Práci s poznámkami“ výstižnou vizitkou podle LinkedInu. Čerstvě ověřen veřejně indexovaný celý profil https://cz.linkedin.com/in/laco-bittner (přímý fetch999), vlastní web https://www.laco.cz/ a newsletter https://www.forendors.cz/lacobittner . Zdroje potvrzují mentální koučink, dva filmy a autorství newsletteru Není kouč jako kouč. Nové znění: „Mentální kouč, filmař a autor newsletteru Není kouč jako kouč“. Netvrdíme, že současný projekt NKJK se stále jmenuje stejně jako newsletter; jeho web nyní používá Není komunita jako komunita. Drobná izolovaná oprava jediného veřejného textu, bez změny CSS, funkcí či ostatního obsahu. Offline HTML/ZIP synchronizované. Důkazy /var/folders/cb/4kt0ckrd6mv7jm7vqncj0p2c0000gn/T/mtf-remarkable-bio-wejyibbg.


Lacova vizitka — dokončeno: commit66423b25fe3dd090fd784d25e026388e1194a55d, FF/main a push uspěly, Production e2112775-c03f-49cc-a7fe-61a3ff664f28. Cílený test remarkable-draft a staged secret scanner exit0; změnil se pouze jeden řádek HTML. Canonical snapshot verify a8 veřejných kontrol prošly, pin/receipt sladěné, matches_receipt=true. Nezávislý verifier /root/remarkable_public_acceptance — completed — VERIFIED pro faktickou oporu a produkční LP/hash, pin a receipt. Nová vizitka je doložená https://cz.linkedin.com/in/laco-bittner , https://www.laco.cz/ a https://www.forendors.cz/lacobittner . Aktuální LP SHA256 04f8b6ab458e38e7733e132dab4908e162d10a6137add80a75c8453c16fda08e,1057 bundlehashů a79 chráněných root souborů po review beze změny. UI/vizuál a formulář znovu NOT TESTED. Task nadále Review; žádný další technický krok není potřeba.

Readback trackeru a plánu souhlasí; TASK-020 bez strukturálního nálezu,93 historických nálezů jiných karet mimo scope. Finální tracker SHA256 `cf2fea6162ff23d85e293fd374073456b5c83e2a594316ff59804a49a722b73d`.


## Nový požadavek — automatická Calendar a Meet pozvánka

Daniel chce po odeslání tohoto formuláře stejné Calendar/Meet pozvání jako minule. Předchozí zákaz automatizace pro tuto akci je tím v tomto rozsahu překonaný. Stejný TASK-020 a worktree; archivovaný zářijový projekt ani jiná aktivní registrace se nemění. Mapper /root/remarkable_invites_impact completed. Baseline po mapě beze změny. Režim critical, bezpečný nepřekryv. Existuje vlastní hold „MtF: reMarkable“ id0gi2ma54v1qrkfvlkn18htnps5, 13.12.2026 09:00–10:35, bez hostů a bez Meet. Zamýšlená pozvánka odpovídá potvrzenému veřejnému rámci09:00–10:30.

Výsledek: nová registrace přidá člověka do právě této události s Meetem; skrytí ostatních hostů, zákaz přizvání a změn, idempotence pod společným zámkem, opravný trigger jen od aktivace. Provozní identita události se uloží jako skutečný iCalUID, nikoli odhad z REST ID. Formulář si zachová otázky a soukromé odpovědi. Meet nebude na veřejné stránce; je jen v kalendářové pozvánce. Žádný MailApp/GmailApp, žádný countwebhook. Instalace nerozesílá staré registrace ani testovací odpovědi. Případné nové OAuth scopes vyžadují souhlas v okamžiku autorizační obrazovky.

Důkazy: /var/folders/cb/4kt0ckrd6mv7jm7vqncj0p2c0000gn/T/mtf-remarkable-invites-bwbs9shj. Požadované kontroly: test nové izolované automatizace a negativní scénáře, existující13kontraktovýgate, rapidsecurity, omezenécode review, čerstvá nezávislá acceptance, skutečnýreadbackevent/Meet/privacy/2triggerů/aktivace. Doručení do cizí e-mailové schránky neoznačovat jako prokázané bez důkazu. Neprovádět žádné mazání odpovědí ani živý test registrace.


## Checkpoint — připravené napojení, čeká OAuth

Aktuální runtime postup používá Advanced Calendar v3 a skutečné REST eventID; iCalUID se proto nepoužívá. Důvod změny proti předběžnému plánu: explicitní Calendar `sendUpdates=all`, přesný identifikátor a podporovaná hlavička If-Match bez vlastního OAuth/HTTP transportu. Předchozí scriptApp.addGuest sám nevyjadřuje politiku notifikací. Calendar API může upozornit i dosavadní hosty; není tvrzené, že notifikaci dostane výhradně nový host. Současné znění požaduje Google Calendar pozvání, samostatný MailApp/Gmail transport nevznikl.

Připravené čtyři změny v task worktree: tools/remarkable-draft/registration-automation.js, tools/remarkable-draft/appsscript.json, tests/remarkable-invites.js a require v tests/remarkable-draft.js. Zdroj uložen jako .js, protože helper code review nepodporuje .gs; při vložení do Google je to Kód.gs. Původní draft form.gs se nepoužil ani neimportoval.

Kanonický gate prošel po poslední změně:13 souborů včetně23 nových syntetických kontraktů. Tři cílené mutace privacy/cutover/notifications byly zachycené. První omezené Claude review odhalilo tři hypotézy, nezávisle potvrzené a opravené: vracení ručně odebraných hostů, blokace opravy uzavřeným formulářem a souběžná ruční změna Calendaru. Další kandidáty uzavírá review-disposition.json. Poslední report Claude completed Opus CLI2.1.322, snapshot0e00ddeac126ece1a7cdf6619f1b53223c201df98ee612c981d7d92f1931cf6d, bez nového potvrzeného blockeru. Nezávislý Codex verifier /root/remarkable_invites_acceptance completed: source gate VERIFIED; end-to-end PARTIALLY VERIFIED. Zdrojový snapshot source-snapshot-final.json po review beze změny. UI/vizuální testy a skutečná registrace/doručení NOT TESTED.

Existující vlastní Calendar rezervace id0gi2ma54v1qrkfvlkn18htnps5 byla v rámci uživatelova pokynu upravená na „reMarkable v praxi — Master the Flow“,13.12.2026 09:00–10:30 Europe/Prague, private, bez hostů, s novým hotovým Google Meet. Nebyla vytvořená duplicitní událost, nikdo nebyl pozvaný.

Nový samostatný vázaný Apps Script: https://script.google.com/u/0/home/projects/1KwFjSq1b0s0yDxZzEt6nX4fOAQlPMxeGX8oqgHAHXecyDPC_3DjAUibG/edit . Pouze Kód.gs a appsscript.json; žádné jiné registrační projekty nebyly měněné. Jádro10417 znaků bylo celé po blocích znovu přečtené v AX a přesně porovnané se zdrojem, následný217znakový safe status report doplněný a přečtený. Finální10634 znaků, FNV321014341114. Manifest435 znaků přesně přečtený, Calendar služba viditelná, timezoneEurope/Prague.

Google OAuth je právě otevřený pro daniel@gamrot.cz. Zobrazuje tři nezaškrtnuté scopes: čtení/vytváření/úpravy/mazání událostí v kalendářích vlastněných uživatelem (calendar.events.owned), práce s nainstalovaným formulářem (forms.currentonly), běh na pozadí (script.scriptapp). Nic nepotvrzeno. Async dotaz žádá přesný souhlas v okamžiku nového citlivého přístupu podle zásad Computer Use; předchozí obecné zadání jej nenahrazuje. Vybraná spouštěná funkce je pouze reportRemarkableRegistrationStatus, nikoli instalátor. Pokud uživatel sám oprávnění potvrdí, report může skončit očekávanou chybou neaktivované automatizace; není to instalace.

Nejbližší krok po výslovném souhlasu: potvrdit jen tyto tři scope, znovu se ujistit o správném vázaném projektu, spustit installRemarkableRegistrationAutomation. Poté spustit reportRemarkableRegistrationStatus a přečíst skutečný JSON: formOpen, formIdMatches, eventIdMatches, meetConfigured, guestPrivacyProtected, confirmationMatches vše true; submitTriggers1, reconciliationTriggers1, managedTriggerCount2, platný activatedAt. Samotné Execution completed nestačí. Ověřit také UI dvou skutečných triggerů a nový potvrzovací text formuláře. Žádná reálná testovací přihláška ani zpětné pozvání starých registrací nebyly povolené/provedené. Po úspěchu aktualizovat registration-live.json a organizační REGISTRATION/RELEASE podle skutečného stavu; žádný nový Git commit/push/deploy není touto novou automatizační žádostí samostatně autorizovaný.

OAuth čeká, žádná scope nebyla udělená. Finální readback trackeru/ExecPlanu konzistentní; TASK-020 bez vlastního strukturálního nálezu,93 starších board nálezů mimo scope. Chráněné precedentní skripty/middleware/event data/profil a poslední4souborový snapshot beze změny. Aktuální tracker SHA256 `9ef2406df6afcbe654749044e7b9a2e9f28634e0e9df5b13a44644c1f651d071`.


## Souhlas s Google oprávněními a pokračování

Daniel odpověděl „muzes vsechno“ na přesný autorizační dotaz pro calendar.events.owned, forms.currentonly a script.scriptapp. Souhlas je konkrétní pro tyto tři scopes a tuto automatizaci; znovu jej nevyžadovat. Nový user input nedává samostatné oprávnění k testovací registraci, zpětnému hromadnému pozvání nebo novým Git akcím. Čtyři zdrojové hashe stále odpovídají poslednímu review. Chrome group už byla zavřená, uložený projekt byl znovu otevřen přes známou přesnou URL; script ID a Calendar service odpovídají. Task obnoven In Progress.


## Finální checkpoint — automatické pozvánky aktivní

Po konkrétním Danielově souhlasu byla udělená tři požadovaná Google oprávnění a spuštěný instalátor. Execution completed 21:25:54; aktivace `2026-11-22T20:25:49.192Z`. Živý report ve 21:26:34 vrátil formIdMatches, eventIdMatches, meetConfigured, formOpen, guestPrivacyProtected a confirmationMatches vše true; managedTriggerCount2, submitTriggers1, reconciliationTriggers1. Samostatná tabulka spouštěčů potvrzuje oba vlastní Head handlery: formulářový onRemarkableRegistrationSubmit a časový reconcileRemarkableRegistrations. runtime-active.json uchovává sanitizovaný důkaz bez Meet URL a účastnických dat.

Verifier: /root/remarkable_invites_acceptance — completed — VERIFIED pro konfiguraci a aktivaci; E2E PARTIALLY VERIFIED. Skutečný submit, automatické vykonání submit triggeru a doručení do schránky NOT TESTED. Žádná umělá registrace, historický replay nebo pozvánka při instalaci nebyly provedené. Čtyři zdrojové hashe po review odpovídají source-snapshot-final.json; 23 kontraktů a 3 mutace zachovávají platný gate. Změnila se pouze provozní metadata registration-live.json a organizační README/REGISTRATION/RELEASE včetně ZIP. Historická form.json/form.gs předloha se znovu neinstalovala, nový potvrzovací text autoritativně drží živá metadata a automatizace.

TASK-020 Review. Žádný další technický krok pro aktivaci není potřeba. Nový commit/push/deploy se neprováděl; živý Apps Script funguje samostatně a produkce portálu zůstává 66423b2/e2112775. Chráněné precedentní skripty, middleware, event data a profil se ověřují proti původnímu baseline.

Finální readback: TASK-020 v Review, všechny instalační body zaškrtnuté a Evidence/Verification oddělené. Čtyři source hashe a pět chráněných baseline souborů beze změny. ZIP souhlasí se třemi aktualizovanými dokumenty. git diff --check prošel. Board audit má historické nálezy ostatních karet; TASK-020 bez vlastního nálezu. Aktuální tracker SHA256 `e8de52448555619024290a7c8fd8e4fc754b7f140aad08fadfcc5d60666ac4b4`.


## Dokončení na Danielův pokyn

Daniel zadal „udelej vse, co je potreba“ po konkrétním seznamu zbývajících kroků: skutečný test registrace, oznámení, domluva podkladů s Lacem, výběr ukázek podle registrací, rozhodnutí o záznamu, technická příprava a commit/push nové automatizace. Technické ověření a Git záloha jsou autorizované; vlastní záznam a obsah vystoupení se nevymýšlejí. Zprávy se připraví jako návrhy, nikoli automaticky odešlou. Pro doručení je vyžádaná druhá vlastní testovací adresa, protože pořadatel daniel@gamrot.cz není běžný host. Nový program ani slidy se nezakládají, doladí se existující podklady. Root má cizí dirty práci; použít pouze bezpečnou task větev a neprovádět integraci přes ochrany helperu.


## Checkpoint dokončené přípravy

Šest organizačních MD a ZIP aktualizované: BRIEF odpovídá publikaci a aktivnímu Meetu; KOMUNIKACE má oznámení, připomínku a neodeslané návrhy pro Laca/vystupující; PROGRAM má výběr ukázek, Q&A, navržené přípravné termíny, technickou zkoušku a záložní postup. Vystupující, soukromé ukázky a nahrávání nejsou vymyšlené ani prohlášené za potvrzené. Nejde o nový vzdělávací program nebo nový deck. Zařízení a přítomnost Laca/hostů jsou podmínkou skutečné zkoušky.

Verifier /root/remarkable_invites_acceptance completed: příprava VERIFIED; následně VERIFIED i oprava historické věty o OAuth. Post-review šest hashů a ZIP parity souhlasí, čtyři kódové hashe beze změny. Commit47f9de6ebdd6a52d03aade9fbc9afebac440410b má přesně5souborů; scanner staged additions PASS, plný task_git gate PASS po commitu, ls-remote potvrzuje origin/codex/task-020-remarkable-draft a worktree čistý. Dirty main práce se neintegrovala, produkce i Google runtime zůstávají aktivní beze změny. Další deploy není potřeba.

Blokuje skutečný submit a doručení: vyžádaná druhá Danielova vlastní adresa, protože jeho primární účet je pořadatel. Async otázka dosud bez odpovědi, žádný testovací POST ani pozvánka nevznikly. Po odpovědi pokračovat jediným označeným testem přes skutečný Form, readbackem úspěšného submit triggeru a Calendar hosta, potom ověřit schránku dané adresy. Pokud schránka není připojená, doručení může potvrdit Daniel; Calendar sendUpdates se nesmí vydávat za potvrzený inbox. Záznam zatím neslibovat; optional otázka čeká a neodpovězení není schválení nahrávání. Nic znovu neinstalovat, nepushovat ani nenasazovat.

Readback trackeru a plánu souhlasí: TASK-020 Blocked pouze na druhé vlastní adrese; příprava VERIFIED, skutečný submit/doručení NOT TESTED. Vlastní karta bez strukturálního nálezu, historické chyby boardu mimo scope. Aktuální tracker SHA256 `e34f2f1cc27fbb2ceb5e62f8d77912b4f1db0fc0e818657e74dfb8b578662459`.


## Uzavření session 23. 11. 2026

Daniel přijal připravený výsledek a výslovně schválil commit, push a uzavření. Stav session UZAVŘENO S ODLOŽENÝMI BODY; TASK-020 zachovává Blocked na skutečném testu doručení po dodání druhé vlastní adresy. Nevznikla nová testovací odpověď, pozvánka, zpráva ani deploy. Nahrávání zůstává nepotvrzené, domluva konkrétních ukázek a společná zkouška vyžadují jejich vlastníky.

Repo master-the-flow: deset organizačních a offline souborů commit3451412 pushnutých na origin/main. Textový staged scanner PASS pro8souborů; PNG a ZIP scanner nepodporuje (exit2), proto samostatně porovnané s ověřenou veřejnou kartou a přesně11známými soubory v ZIPu včetně kontroly obou vložených textů form.json/form.gs. close-session-artifacts-review.json dokládá konkrétní pokrytí, nejde o tvrzení úplného secret auditu binárních dat.

Repo portálu: automatizace47f9de6 už je na origin/codex/task-020-remarkable-draft s PASS plného gate po commitu. Nový závěrečný commit obsahuje pouze TASKS.md a tento ExecPlan na main; jiná dirty práce a denní data se nestagují, integrace task větve ani deploy se neprovádějí. Před dokončením porovnat close-session-protected.json a vzdálené HEAD obou Git zápisů.

Second Brain: žádný nový trvalý kandidát; jde o provozní stav této akce. Takeaway: ověřené nastavení Calendaru se musí odlišovat od skutečného doručení hostovi. OHIO návrh pro příště: lokální script při změně podkladů sestaví ZIP a zkontroluje paritu; tato sekvence se opakovala během přípravy. Bez externích zápisů, spuštění pouze na konkrétní projekt, první krok ověřit existující prepare.py a doplnit balení; v této session se nic nového neimplementuje.

Finální tracker SHA256 po uzavíracích metadatech: `df32ef24e27525b1aa5b750b070f04fbbe62cb5ca69ff9dc904853e92d7fd3ee`. Tracker a plán znovu přečtené; odložené body výslovně zachované.
