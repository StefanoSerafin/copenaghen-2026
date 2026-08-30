#!/usr/bin/env python3
"""
genera_percorsi.py — scrive data/percorsi.js: per ogni programma e per ogni
giornata, il tracciato PEDONALE reale (non linee dritte) che collega le tappe
a piedi, usando il routing pedestrian di Valhalla (server pubblico OSM,
nessuna chiave).

Le tappe raggiunte in bus/metro/treno NON sono nei percorsi qui sotto: sul
sito restano pin isolati e il testo della giornata spiega come arrivarci.
Le coordinate sono lette da data/tappe.js ('hotel' = HOTEL).

Script offline, uso occasionale. NON viene mai chiamato a runtime dal sito.

Uso:  python3 tools/genera_percorsi.py
"""

import json
import re
import subprocess
import time
import urllib.parse
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
TAPPE_JS = REPO / "data" / "tappe.js"
OUT_JS = REPO / "data" / "percorsi.js"

VALHALLA = "https://valhalla1.openstreetmap.de/route"

# Catene di tappe percorse A PIEDI, per programma e giorno. Slug da tappe.js,
# 'hotel' = Babette. Ogni giorno puo' avere piu' catene separate.
ROUTE_ORDER = {
    "A": {
        1: [["torvehallerne", "kongens-have", "hotel", "nyhavn", "amalienborg"]],
        3: [["hotel", "rundetaarn", "rosenborg", "torvehallerne"]],
        4: [["hotel", "glyptotek"]],
    },
    "B": {
        1: [["torvehallerne", "designmuseum", "hotel", "nyhavn", "black-diamond"]],
        4: [["superkilen", "assistens"], ["torvehallerne", "hotel"]],
    },
    "C": {
        1: [["hotel", "nyhavn", "amalienborg", "marmorkirken", "hotel"]],
        3: [["hotel", "rundetaarn", "rosenborg", "kongens-have", "torvehallerne"]],
        4: [["hotel", "glyptotek", "nyhavn", "torvehallerne", "hotel"]],
    },
}


def load_coords():
    text = TAPPE_JS.read_text(encoding="utf-8")
    coords = {}
    m = re.search(r"HOTEL\s*=\s*{.*?coord:\s*\[([\d.]+),\s*([\d.]+)\]", text, re.S)
    if m:
        coords["hotel"] = [float(m.group(1)), float(m.group(2))]
    for slug, la, lo in re.findall(
        r"slug:\s*'([^']+)'[^}]*?coord:\s*\[([\d.]+),\s*([\d.]+)\]", text, re.S
    ):
        coords[slug] = [float(la), float(lo)]
    return coords


def decode_polyline(s, precision=6):
    coords, index, lat, lng = [], 0, 0, 0
    factor = 10 ** precision
    while index < len(s):
        for i in range(2):
            shift = result = 0
            while True:
                b = ord(s[index]) - 63
                index += 1
                result |= (b & 0x1F) << shift
                shift += 5
                if b < 0x20:
                    break
            d = ~(result >> 1) if (result & 1) else (result >> 1)
            if i == 0:
                lat += d
            else:
                lng += d
        coords.append([round(lat / factor, 6), round(lng / factor, 6)])
    return coords


def simplify(points, epsilon=0.00004):  # ~4 m: quasi impercettibile a scala citta'
    if len(points) < 3:
        return points

    def perp(p, a, b):
        (y0, x0), (y1, x1), (y2, x2) = p, a, b
        if (x1, y1) == (x2, y2):
            return ((x0 - x1) ** 2 + (y0 - y1) ** 2) ** 0.5
        num = abs((y2 - y1) * x0 - (x2 - x1) * y0 + x2 * y1 - y2 * x1)
        den = ((y2 - y1) ** 2 + (x2 - x1) ** 2) ** 0.5
        return num / den

    keep = [False] * len(points)
    keep[0] = keep[-1] = True
    stack = [(0, len(points) - 1)]
    while stack:
        s, e = stack.pop()
        if e - s < 2:
            continue
        dmax, idx = 0, 0
        for i in range(s + 1, e):
            d = perp(points[i], points[s], points[e])
            if d > dmax:
                dmax, idx = d, i
        if dmax > epsilon:
            keep[idx] = True
            stack += [(s, idx), (idx, e)]
    return [p for p, k in zip(points, keep) if k]


def valhalla_walk(latlngs):
    body = {
        "locations": [{"lat": la, "lon": lo} for la, lo in latlngs],
        "costing": "pedestrian",
        "directions_options": {"units": "kilometers"},
    }
    url = VALHALLA + "?json=" + urllib.parse.quote(json.dumps(body))
    try:
        out = subprocess.run(
            ["curl", "-sL", "--max-time", "30", url],
            capture_output=True, text=True, timeout=35,
        ).stdout
        data = json.loads(out)
        legs = data.get("trip", {}).get("legs", [])
        if not legs:
            return None
        path = []
        for leg in legs:
            path += decode_polyline(leg["shape"], 6)
        return path
    except (subprocess.SubprocessError, KeyError, ValueError, json.JSONDecodeError) as e:
        print(f"    errore routing: {e}")
        return None


def main():
    coords = load_coords()
    print(f"Coordinate caricate: {len(coords)} tappe (+ hotel={'hotel' in coords})")
    result = {}

    for prog, giorni in ROUTE_ORDER.items():
        result[prog] = {}
        for giorno, chains in sorted(giorni.items()):
            merged = []
            for chain in chains:
                pts = []
                missing = [s for s in chain if s not in coords]
                if missing:
                    print(f"  {prog} g{giorno}: slug mancanti {missing} — salto catena")
                    continue
                latlngs = [coords[s] for s in chain]
                print(f"  {prog} g{giorno}: {' -> '.join(chain)}")
                path = valhalla_walk(latlngs)
                if path:
                    pts = simplify(path)
                    print(f"    OK {len(path)} -> {len(pts)} punti")
                else:
                    pts = latlngs
                    print("    routing fallito: uso linea diretta")
                if merged and pts:
                    merged.append(None)  # separatore tra catene (buco nella polyline)
                merged += pts
                time.sleep(0.6)
            if merged:
                result[prog][str(giorno)] = merged

    body = json.dumps(result, ensure_ascii=False)
    body = body.replace("null", "null")  # i separatori restano null
    OUT_JS.write_text(
        "// data/percorsi.js — generato da tools/genera_percorsi.py\n"
        "// Tracciato pedonale reale (routing Valhalla) per programma e giorno.\n"
        "// Struttura: PERCORSI[programma][giorno] = [[lat,lng], ..., null, ...]\n"
        "// dove 'null' separa due tratti a piedi non collegati nello stesso giorno.\n\n"
        f"const PERCORSI = {body};\n",
        encoding="utf-8",
    )
    tot = sum(len(v) for v in result.values())
    print(f"\nScritti percorsi per {tot} giornate in data/percorsi.js.")


if __name__ == "__main__":
    main()
