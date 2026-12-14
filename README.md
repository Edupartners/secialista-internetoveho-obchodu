# Specialista/ka internetového obchodu — landing page

Statická landing page (čistý HTML/CSS/JS, bez buildu, bez frameworku) pro kurz
„Specialista/ka internetového obchodu [2027 Edition]“.

## Soubory

- `index.html` — obsah a struktura stránky
- `style.css` — veškeré styly
- `script.js` — mobilní menu, animace skill barů, submit stavu formuláře

## Nahrání na běžný webhosting (FTP / cPanel)

Stránka nepotřebuje žádný build ani server-side kód, takže stačí:

1. Nahrát `index.html`, `style.css` a `script.js` do stejné složky na
   hostingu (např. přes FTP klienta, nebo přes „Správce souborů“ v cPanelu) —
   typicky do `www/`, `public_html/` nebo kořenové složky domény/subdomény.
2. Zkontrolovat, že všechny 3 soubory jsou vedle sebe ve stejném adresáři
   (odkazy mezi nimi jsou relativní, takže na názvu složky nezáleží).
3. Otevřít doménu v prohlížeči a projet stránku (menu, formulář, akordeon
   sylabu) — žádná další konfigurace není potřeba.

## Nahrání na GitHub Pages

1. Vytvoř nový repozitář na GitHubu (např. `specialista-eshop-landing`).
2. Nahraj do něj tyto 3 soubory (přes web rozhraní „Add file → Upload files“,
   nebo přes git):
   ```
   git init
   git add .
   git commit -m "Landing page – Specialista internetového obchodu"
   git branch -M main
   git remote add origin https://github.com/<tvuj-ucet>/<nazev-repa>.git
   git push -u origin main
   ```
3. V repozitáři jdi do **Settings → Pages**.
4. U „Build and deployment“ zvol **Deploy from a branch**, branch `main`,
   složka `/ (root)`.
5. Po uložení bude stránka za pár minut dostupná na
   `https://<tvuj-ucet>.github.io/<nazev-repa>/`.

## Co si pohlídat před spuštěním

- **Formulář** (`#registrace`) se teď odesílá přímo z JavaScriptu (`fetch`,
  bez načtení stránky) na `micek.michal@seznam.cz`. Prohlížeč sám o sobě
  neumí odeslat e-mail — proto JS volá AJAX endpoint služby FormSubmit.co,
  která zprávu doručí. Při úplně prvním odeslání pošle FormSubmit na
  `micek.michal@seznam.cz` potvrzovací e-mail s odkazem — dokud se jednou
  neklikne, další zprávy se nedoručí.
- **Recenze** v sekci „Osobní zkušenosti“ jsou teď reálné — tři skutečné
  recenze k tomuto kurzu (Robert Melichar, Zuzana Maslančíková, Michal
  Augustin) z Firmy.cz, mírně zkrácené a přeformulované vlastními slovy
  (doslovné kopírování by porušovalo autorská práva jejich autorů). Odkaz
  na plné znění je přímo v sekci. Hodnocení 4,9 / 127 recenzí je aktuální
  stav na Firmy.cz (ne Google, jak jsem měl chybně dřív).
- **Mapy** jsou vložené jako obyčejný Google Maps embed (bez API klíče) na
  adresy Ostrava (Raisova 889/5) a Praha (Podolská 401/50).
- **Loga a fotky** (logo Edu Partners, ikony platebních/certifikačních
  značek, fotka k sekci „Studium s respektem…“) jsou teď nahrazené jednoduchou
  SVG/textovou grafikou — stačí nahradit vlastními soubory a v `index.html`
  přepnout na `<img>`.
- Barvy, texty i syllabus jsou podle screenshotu, ale místy jsem sjednotil
  formulace (OCR ze screenshotu nebylo na pár místech čitelné) — projdi si
  hlavně sekci Sylabu a bonusové moduly, ať sedí přesně na váš aktuální obsah.
- **Menu v hlavičce** je teď one-page — odkazy vedou na kotvy v rámci téže
  stránky (`#hero`, `#o-kurzu`, `#syllabus`, `#reference`, `#registrace`,
  `#lokality`), ne na jiné podstránky webu.
- **Cena 49 000 Kč** je zobrazená bez přeškrtnutí (je to reálná cena kurzu);
  proplacení až 100 % je v textu výslovně vázané na uchazeče přes Úřad práce.
- **Krok 1** (registrace) obsahuje odkaz na konkrétní kurz na portálu ÚP
  (up.gov.cz, detail 26439) a kód kurzu na Jsemvkurzu.cz
  (132 026 026 679) — oba jsou reálné identifikátory, které jsi zadal.

## Vlastní doména

Pokud chceš stránku napojit na vlastní doménu (např. subdoménu
`kurz.edu-partners.cz`), přidej do repozitáře soubor `CNAME` s obsahem
domény a nastav u ní CNAME záznam na `<tvuj-ucet>.github.io`.
