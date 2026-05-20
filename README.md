# Google Search Scraper (Inizio Practical Test)

Jednoduchý a rychlý webový scraper napsaný v **Node.js**, který simuluje vyhledávání v Google a extrahuje organické výsledky (pozice, titulek, URL a popisek) do formátu JSON.

## Hlavní funkce
- Vyhledávání klíčových slov v českém Google prostředí (`hl=cs`).
- Extrakce až 10 nejrelevantnějších organických výsledků.
- Vyhýbání se sponzorovaným odkazům (reklamám).
- Možnost stáhnout výsledky jako `.json` soubor jedním kliknutím v prohlížeči.
- Kompletně pokryto unit testy (Jest).

---

## Jak správně spustit kód (Instalace a spuštění)

Pro spuštění projektu na vašem lokálním počítači postupujte podle následujících kroků:

### 1. Klonování repozitáře a přechod do složky
Otevřete terminál a zadejte příkazy:
```bash
git clone [https://github.com/VAŠ-PROFIL/NÁZEV-REPOZITÁŘE.git](https://github.com/VAŠ-PROFIL/NÁZEV-REPOZITÁŘE.git)
cd NÁZEV-REPOZITÁŘE
