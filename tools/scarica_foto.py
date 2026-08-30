#!/usr/bin/env python3
"""
scarica_foto.py — scarica in img/<slug>.jpg una foto con licenza libera da
Wikimedia Commons per ogni tappa del sito, e (ri)scrive data/crediti.js con
autore + licenza + link per ogni immagine.

Per ogni voce si parte dalla "lead image" di uno o piu' articoli Wikipedia
(REST summary), oppure da un File: di Commons esplicito. Si accettano SOLO
licenze libere (CC0, pubblico dominio, CC BY, CC BY-SA). Le altre e i lead
non fotografici (loghi, sigilli, mappe) vengono saltati e segnalati.

Script offline, uso occasionale. NON viene mai chiamato a runtime dal sito.

Uso:  python3 tools/scarica_foto.py
"""

import html
import json
import re
import subprocess
import sys
import time
import urllib.parse
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
IMG = REPO / "img"
CREDITI_JS = REPO / "data" / "crediti.js"

UA = ("CopenaghenSitoBuilder/1.0 (progetto personale di viaggio; "
      "serafin.stefano72@gmail.com)")

# slug -> sorgenti da provare in ordine. Ogni voce: {"file": "X.jpg"} oppure
# {"wiki": [("en","Titolo"), ("da","Titolo")]}. Si prende la prima che da'
# una foto (.jpg/.jpeg) con licenza libera.
FOTO = {
    "nyhavn":         {"wiki": [("en", "Nyhavn")]},
    "operaen":        {"wiki": [("en", "Copenhagen Opera House")]},
    "rundetaarn":     {"wiki": [("en", "Rundetaarn"), ("da", "Rundetårn")]},
    "copenhill":      {"file": "Power plant with ski slope Amager Bakke 05.jpg"},
    "torvehallerne":  {"file": "Torvehallerne - Copenhagen.jpg"},
    "louisiana":      {"wiki": [("en", "Louisiana Museum of Modern Art")]},
    "rosenborg":      {"file": "Outside rosenborg castle.jpg"},
    "glyptotek":      {"wiki": [("en", "Ny Carlsberg Glyptotek")]},
    "designmuseum":   {"wiki": [("en", "Designmuseum Danmark")]},
    "nationalmuseet": {"wiki": [("da", "Nationalmuseet"), ("de", "Nationalmuseet (Kopenhagen)")]},
    "smk":            {"wiki": [("en", "Statens Museum for Kunst")]},
    "reffen":         {"wiki": [("da", "Refshaleøen"), ("en", "Refshaleøen")]},
    "superkilen":     {"wiki": [("en", "Superkilen")]},
    "orestad":        {"wiki": [("en", "8 House"), ("en", "Ørestad")]},
    "black-diamond":  {"wiki": [("en", "Royal Danish Library")]},
    "marmorkirken":   {"wiki": [("en", "Frederik's Church")]},
    "christianshavn": {"wiki": [("en", "Christianshavn")]},
    "amalienborg":    {"wiki": [("en", "Amalienborg")]},
    "assistens":      {"file": "Assistens Cemetery Kirkegård Copenhagen.jpg"},
    "kongens-have":   {"wiki": [("en", "Rosenborg Castle Gardens"), ("da", "Kongens Have")]},
    # hero per programma + home
    "home":           {"wiki": [("en", "Copenhagen")]},
    "hero-a":         {"wiki": [("en", "Christiansborg Palace")]},
    # hero-b: il Programma B usa direttamente img/orestad.jpg (8-Tallet).
    "hero-c":         {"file": "Views towards Rosenborg & Statens Museum for Kunst from Rundetårn 02.jpg"},
}

FREE_HINTS = ("cc0", "public domain", "cc by", "cc-by", "pdm", "no restrictions")


def sh(args, timeout=70):
    return subprocess.run(args, capture_output=True, text=True, timeout=timeout).stdout


def curl(url):
    return sh(["curl", "-sL", "--max-time", "60", "-H", f"User-Agent: {UA}", url])


def strip_html(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s or "")).strip()


def lead_filename(lang, title):
    """Nome File: della lead image di un articolo Wikipedia (via REST summary)."""
    t = urllib.parse.quote(title.replace(" ", "_"))
    try:
        d = json.loads(curl(f"https://{lang}.wikipedia.org/api/rest_v1/page/summary/{t}"))
    except (json.JSONDecodeError, ValueError):
        return None
    src = d.get("originalimage", {}).get("source") or d.get("thumbnail", {}).get("source")
    if not src:
        return None
    name = urllib.parse.unquote(src.rsplit("/", 1)[-1].split("?")[0])
    return re.sub(r"^\d+px-", "", name)


def commons_info(filename):
    t = urllib.parse.quote("File:" + filename.replace(" ", "_"))
    url = ("https://commons.wikimedia.org/w/api.php?action=query&format=json"
           "&prop=imageinfo&iiprop=url%7Cextmetadata&iiurlwidth=1600&titles=" + t)
    try:
        d = json.loads(curl(url))
    except (json.JSONDecodeError, ValueError):
        return None
    for _, p in d.get("query", {}).get("pages", {}).items():
        ii = (p.get("imageinfo") or [None])[0]
        if not ii:
            return None
        em = ii.get("extmetadata", {})
        return {
            "thumburl": ii.get("thumburl") or ii.get("url"),
            "descurl": ii.get("descriptionurl"),
            "artist": strip_html(em.get("Artist", {}).get("value", "")) or "Sconosciuto",
            "license": strip_html(em.get("LicenseShortName", {}).get("value", "")) or "?",
            "licenseurl": em.get("LicenseUrl", {}).get("value", ""),
        }
    return None


def candidates(src):
    if src.get("file"):
        yield src["file"]
    for lang, title in src.get("wiki", []):
        fn = lead_filename(lang, title)
        if fn:
            yield fn


def main():
    IMG.mkdir(exist_ok=True)
    crediti, skipped = [], []
    for slug, src in FOTO.items():
        print(f"\n[{slug}]")
        done = False
        for filename in candidates(src):
            if not re.search(r"\.jpe?g$", filename, re.I):
                print(f"  - {filename}: non e' una foto, provo altro")
                continue
            print(f"  File: {filename}")
            info = commons_info(filename)
            if not info or not info["thumburl"]:
                print("  - imageinfo mancante, provo altro")
                continue
            if not any(h in info["license"].lower() for h in FREE_HINTS):
                print(f"  - licenza non libera ({info['license']}), provo altro")
                continue
            out = IMG / f"{slug}.jpg"
            sh(["curl", "-sL", "--max-time", "90", "-H", f"User-Agent: {UA}",
                "-o", str(out), info["thumburl"]])
            kb = out.stat().st_size // 1024 if out.exists() else 0
            if kb < 8:
                print(f"  - download fallito ({kb} KB), provo altro")
                out.unlink(missing_ok=True)
                continue
            print(f"  OK {kb} KB | {info['license']} | {info['artist'][:64]}")
            crediti.append({
                "slug": slug, "file": f"img/{slug}.jpg",
                "autore": info["artist"], "licenza": info["license"],
                "licenzaUrl": info["licenseurl"], "fonte": info["descurl"],
            })
            done = True
            break
        if not done:
            skipped.append(slug)
            print("  !! NESSUNA foto valida per questo slug")
        time.sleep(0.4)

    body = json.dumps(crediti, ensure_ascii=False, indent=2)
    CREDITI_JS.write_text(
        "// data/crediti.js — generato da tools/scarica_foto.py\n"
        "// Crediti e licenze delle foto in img/. Solo licenze libere\n"
        "// (CC0 / pubblico dominio / CC BY / CC BY-SA).\n\n"
        f"const CREDITI = {body};\n", encoding="utf-8")
    print(f"\n== {len(crediti)} foto OK, {len(skipped)} saltate ==")
    if skipped:
        print("Da sistemare a mano (aggiungi un File: esplicito in FOTO):", skipped)


if __name__ == "__main__":
    sys.exit(main())
