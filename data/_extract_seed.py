#!/usr/bin/env python3
"""Extract Safar seed.json from app.js."""
from __future__ import annotations

import json
import re
import unicodedata
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
APP_JS = ROOT / "app.js"
OUT = Path(__file__).resolve().parent / "seed.json"

CATEGORY_META = {
    "temples": {
        "title": "Temples",
        "tile": "assets/categories/temples.jpg",
        "default_filters": [["all", "All"], ["hindu", "Hindu"], ["buddhist", "Buddhist"], ["top", "Top Rated"], ["nearby", "Nearby"]],
    },
    "selfie": {
        "title": "Selfie Spots",
        "tile": "assets/categories/selfie.jpg",
        "default_filters": [["all", "All"], ["view", "Valley View"], ["sunset", "Sunset"], ["hidden", "Hidden Gem"]],
    },
    "hidden": {
        "title": "Hidden Gems",
        "tile": "assets/categories/hidden.jpg",
        "default_filters": [["all", "All"], ["waterfall", "Waterfall"], ["nature", "Nature"], ["village", "Village"], ["culture", "Culture"]],
    },
    "treks": {
        "title": "Treks",
        "tile": "assets/categories/treks.jpg",
        "default_filters": [["all", "All"], ["easy", "Easy"], ["moderate", "Moderate"], ["hard", "Challenging"], ["day", "Day Trek"]],
    },
    "market": {
        "title": "Local Market",
        "tile": "assets/categories/market.jpg",
        "default_filters": [["all", "All"], ["bargain", "Bargain"], ["artisan", "Artisan"], ["tibetan", "Tibetan"], ["food", "Food"]],
    },
    "food": {
        "title": "Food",
        "tile": "assets/categories/food.jpg",
        "default_filters": [["all", "All"], ["garhwali", "Garhwali"], ["tibetan", "Tibetan"], ["street", "Street Food"], ["cafe", "Cafes"], ["bakery", "Bakery"]],
    },
    "stay": {
        "title": "Stay",
        "tile": "assets/categories/stay.jpg",
        "default_filters": [["all", "All"], ["hotel", "Hotels"], ["hostel", "Hostels"], ["homestay", "Homestays"], ["budget", "Budget"], ["luxury", "Luxury"]],
    },
    "visit": {
        "title": "Must Visit",
        "tile": "assets/categories/visit.jpg",
        "default_filters": [["all", "All"]],
    },
    "ghats": {
        "title": "Ghats",
        "tile": "assets/categories/ghats.jpg",
        "default_filters": [["all", "All Ghats"], ["landmark", "Landmarks"], ["cremation", "Cremation"]],
    },
}

BANARAS_TITLE_OVERRIDE = {
    "selfie": "Photo Spots",
    "treks": "Walks",
}
BANARAS_TILE_OVERRIDE = {
    "treks": "assets/categories/walks.jpg",
    "selfie": "assets/categories/selfie.jpg",
}

CITY_THEMES = {
    "mussoorie": "blue",
    "chakrata": "green",
    "banaras": "saffron",
}

SCREEN_MAP = {
    "mussoorie": {
        "home": "screen-home",
        "temples": "screen-temples",
        "selfie": "screen-selfie",
        "hidden": "screen-hidden",
        "treks": "screen-treks",
        "market": "screen-market",
        "food": "screen-food",
        "stay": "screen-stay",
    },
    "chakrata": {
        "home": "screen-chakrata-home",
        "temples": "screen-chakrata-temples",
        "selfie": "screen-chakrata-selfie",
        "hidden": "screen-chakrata-hidden",
        "treks": "screen-chakrata-treks",
        "market": "screen-chakrata-market",
        "food": "screen-chakrata-food",
        "stay": "screen-chakrata-stay",
    },
}


def slugify(text: str) -> str:
    text = unicodedata.normalize("NFKD", text)
    text = text.encode("ascii", "ignore").decode("ascii")
    text = text.lower()
    text = text.replace("&", " and ")
    text = text.replace("'", "").replace("'", "").replace(""", "").replace(""", "")
    text = re.sub(r"[^a-z0-9]+", "-", text)
    return text.strip("-")


def clean_text(s: str | None) -> str:
    if not s:
        return ""
    s = re.sub(r"<[^>]+>", "", s)
    s = s.replace("&amp;", "&").replace("&lt;", "<").replace("&gt;", ">")
    s = s.replace("&nbsp;", " ").replace("&quot;", '"').replace("&#39;", "'")
    s = re.sub(r"\s+", " ", s).strip()
    return s


def extract_js_object_body(src: str, const_name: str) -> str:
    m = re.search(rf"const\s+{const_name}\s*=\s*\{{", src)
    if not m:
        raise RuntimeError(f"Could not find {const_name}")
    i = m.end() - 1
    depth = 0
    in_str = None
    escape = False
    for j in range(i, len(src)):
        ch = src[j]
        if in_str:
            if escape:
                escape = False
            elif ch == "\\":
                escape = True
            elif ch == in_str:
                in_str = None
            continue
        if ch in ("'", '"', "`"):
            in_str = ch
            continue
        if ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                return src[i : j + 1]
    raise RuntimeError(f"Unclosed object for {const_name}")


def extract_js_array_body(src: str, const_name: str) -> str:
    m = re.search(rf"const\s+{const_name}\s*=\s*\[", src)
    if not m:
        raise RuntimeError(f"Could not find {const_name}")
    i = m.end() - 1
    depth = 0
    in_str = None
    escape = False
    for j in range(i, len(src)):
        ch = src[j]
        if in_str:
            if escape:
                escape = False
            elif ch == "\\":
                escape = True
            elif ch == in_str:
                in_str = None
            continue
        if ch in ("'", '"', "`"):
            in_str = ch
            continue
        if ch == "[":
            depth += 1
        elif ch == "]":
            depth -= 1
            if depth == 0:
                return src[i : j + 1]
    raise RuntimeError(f"Unclosed array for {const_name}")


def unescape_js_str(s: str) -> str:
    """Unescape common JS string sequences without mangling UTF-8."""
    return (
        s.replace("\\'", "'")
        .replace('\\"', '"')
        .replace("\\\\", "\\")
        .replace("\\n", "\n")
    )


def parse_js_string_map(obj_src: str) -> dict[str, str]:
    """Parse PLACE_PHOTOS-like object: 'Name': { src: '...', ... }"""
    result: dict[str, str] = {}
    for m in re.finditer(
        r"""(?:'((?:\\'|[^'])*)'|"((?:\\"|[^"])*)")\s*:\s*\{\s*src\s*:\s*'((?:\\'|[^'])*)'""",
        obj_src,
    ):
        key = unescape_js_str(m.group(1) or m.group(2) or "")
        src = unescape_js_str(m.group(3))
        result[key] = src
    return result


def parse_city_context(src: str) -> dict:
    body = extract_js_object_body(src, "CITY_CONTEXT")
    cities = {}
    for city_id, block in re.findall(
        r"(mussoorie|chakrata|banaras)\s*:\s*\{([^}]+(?:\{[^}]*\}[^}]*)*)\}",
        body,
        flags=re.S,
    ):
        # simpler per-field
        pass
    # field-based extraction
    for city_id in ("mussoorie", "chakrata", "banaras"):
        m = re.search(
            rf"{city_id}\s*:\s*\{{(.*?)\n\s*\}}(?=,|\n\s*\}})",
            body,
            flags=re.S,
        )
        if not m:
            raise RuntimeError(f"CITY_CONTEXT missing {city_id}")
        block = m.group(1)
        fields = {}
        for key in ("label", "mapHighlights", "mapQuery", "communityPlaceholder"):
            fm = re.search(rf"{key}\s*:\s*'((?:\\'|[^'])*)'", block)
            if not fm:
                fm = re.search(rf'{key}\s*:\s*"((?:\\"|[^"])*)"', block)
            if fm:
                fields[key] = unescape_js_str(fm.group(1))
        cities[city_id] = fields
    return cities


def parse_string_list(arr_src: str) -> list[str]:
    return [unescape_js_str(s) for s in re.findall(r"'((?:\\'|[^'])*)'", arr_src)]


def parse_set_names(src: str, const_name: str) -> set[str]:
    m = re.search(rf"const\s+{const_name}\s*=\s*new\s+Set\(\[(.*?)\]\)", src, flags=re.S)
    if not m:
        return set()
    return set(parse_string_list("[" + m.group(1) + "]"))


def extract_templates(src: str) -> dict[str, str]:
    m = re.search(r"const\s+CITY_SCREEN_TEMPLATES\s*=\s*\{", src)
    if not m:
        raise RuntimeError("CITY_SCREEN_TEMPLATES not found")
    start = m.end()
    # Find closing of object carefully — templates use String.raw`...`
    # Walk until we hit the matching } at depth 0 outside strings/templates
    i = start - 1
    depth = 0
    in_str = None
    escape = False
    in_raw = False  # inside String.raw`...`
    j = i
    while j < len(src):
        ch = src[j]
        if in_raw:
            if ch == "`" and (j == 0 or src[j - 1] != "\\"):
                # check for escaped — String.raw doesn't use \ escape for backticks usually
                in_raw = False
            j += 1
            continue
        if in_str:
            if escape:
                escape = False
            elif ch == "\\":
                escape = True
            elif ch == in_str:
                in_str = None
            j += 1
            continue
        # detect String.raw`
        if src.startswith("String.raw`", j):
            in_raw = True
            j += len("String.raw`")
            continue
        if ch in ("'", '"'):
            in_str = ch
            j += 1
            continue
        if ch == "`":
            in_raw = True
            j += 1
            continue
        if ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                body = src[start:j]
                break
        j += 1
    else:
        raise RuntimeError("Could not close CITY_SCREEN_TEMPLATES")

    templates = {}
    for km in re.finditer(
        r"""['"]([^'"]+)['"]\s*:\s*String\.raw`""",
        body,
    ):
        key = km.group(1)
        tstart = km.end()
        # find closing backtick
        k = tstart
        while k < len(body):
            if body[k] == "`":
                templates[key] = body[tstart:k]
                break
            k += 1
    return templates


class CardCollector(HTMLParser):
    """Collect temple-card / selfie-card / featured-card / stay-card / place-card / gem-card."""

    CARD_CLASSES = {
        "temple-card",
        "selfie-card",
        "featured-card",
        "stay-card",
        "place-card",
        "gem-card",
    }

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.cards: list[dict] = []
        self._capture_text_for: str | None = None
        self._capture_depth = 0
        self._text_buf: list[str] = []
        self._current: dict | None = None
        self._in_card_depth = 0
        self._badge_candidate = False

    def _start_capture(self, field: str):
        if self._current.get(field):
            return
        self._capture_text_for = field
        self._capture_depth = 1
        self._text_buf = []

    def _finish_capture(self):
        if not self._capture_text_for:
            return
        text = clean_text("".join(self._text_buf))
        field = self._capture_text_for
        if field == "tip":
            text = re.sub(
                r"^(Pro Tip|Local Tip|Where to Find|Best Season)\s*:\s*",
                "",
                text,
                flags=re.I,
            )
        if field and text and not self._current.get(field):
            self._current[field] = text
        self._capture_text_for = None
        self._capture_depth = 0
        self._text_buf = []
        self._badge_candidate = False

    def handle_starttag(self, tag, attrs):
        attrs_d = dict(attrs)
        classes = set((attrs_d.get("class") or "").split())
        card_type = next((c for c in self.CARD_CLASSES if c in classes), None)

        if self._capture_text_for is not None:
            self._capture_depth += 1
            # still count card depth below
            if self._current is not None:
                self._in_card_depth += 1
            return

        if card_type and self._current is None:
            self._current = {
                "cardKind": card_type,
                "attrs": attrs_d,
                "classes": classes,
                "name": "",
                "type": "",
                "rating": "",
                "location": "",
                "desc": "",
                "tip": "",
                "tags": [],
                "moods": [],
            }
            moods = attrs_d.get("data-moods") or ""
            if moods:
                self._current["moods"] = moods.split()
            for key in (
                "data-tags",
                "data-htag",
                "data-ftag",
                "data-mtag",
                "data-stag",
                "data-cktags",
                "data-type",
                "data-cktype",
                "data-diff",
                "data-ckdiff",
            ):
                if attrs_d.get(key):
                    self._current["tags"].extend(attrs_d[key].split())
            if attrs_d.get("data-rating"):
                self._current["rating"] = attrs_d["data-rating"]
            self._in_card_depth = 1
            return

        if self._current is not None:
            self._in_card_depth += 1
            cls = attrs_d.get("class") or ""
            class_set = set(cls.split())
            name_classes = {"card-name2", "sc-name", "feat-name", "card-name", "gem-name"}
            type_classes = {"card-type"}
            loc_classes = {"card-location", "sc-loc", "feat-loc"}
            desc_classes = {"card-desc2", "sc-desc", "feat-desc", "gem-desc"}
            tip_classes = {"sc-tip"}
            rating_classes = {"stars", "sc-stars", "feat-rating", "card-rating", "gem-rating"}

            if class_set & name_classes:
                self._start_capture("name")
            elif class_set & type_classes:
                self._start_capture("type")
            elif class_set & loc_classes:
                self._start_capture("location")
            elif class_set & desc_classes:
                self._start_capture("desc")
            elif class_set & tip_classes:
                self._start_capture("tip")
            elif class_set & rating_classes:
                self._start_capture("rating")
            elif "card-tag" in class_set and self._current["cardKind"] == "place-card":
                self._start_capture("type")
            elif (
                not self._current.get("type")
                and tag == "div"
                and "style" in attrs_d
                and "font-size:10px" in attrs_d.get("style", "")
                and "display:inline-block" in attrs_d.get("style", "")
            ):
                # hidden-gem style badge
                self._start_capture("type")
            elif (
                not self._current.get("type")
                and tag == "span"
                and "style" in attrs_d
                and "font-size:10px" in attrs_d.get("style", "")
                and self._current["cardKind"] in ("temple-card", "stay-card")
            ):
                # first chip often encodes type for food/trek — capture first only via empty type
                self._badge_candidate = True
                self._start_capture("type")

    def handle_endtag(self, tag):
        if self._current is None:
            return
        if self._capture_text_for is not None:
            self._capture_depth -= 1
            if self._capture_depth <= 0:
                self._finish_capture()
            self._in_card_depth -= 1
            if self._in_card_depth <= 0:
                # shouldn't happen mid-capture, but guard
                pass
            return

        self._in_card_depth -= 1
        if self._in_card_depth <= 0:
            card = self._current
            self._current = None
            self._in_card_depth = 0
            if card and card.get("name"):
                card["tags"] = sorted(set(t for t in card["tags"] if t and t != "all"))
                self.cards.append(card)

    def handle_data(self, data):
        if self._capture_text_for is not None:
            self._text_buf.append(data)


def parse_cards(html: str) -> list[dict]:
    parser = CardCollector()
    try:
        parser.feed(html)
        parser.close()
    except Exception:
        pass
    return parser.cards


def extract_filters_from_html(html: str) -> list[list[str]]:
    filters = [["all", "All"]]
    seen = {"all"}
    for m in re.finditer(
        r"""onclick="set\w+Filter\(this,'([^']+)'\)"[^>]*>([^<]+)""",
        html,
    ):
        fid = m.group(1).strip()
        label = clean_text(m.group(2))
        label = re.sub(r"\s*\(\d+\)\s*$", "", label).strip()
        if fid not in seen and fid != "top" or fid not in seen:
            if fid not in seen:
                filters.append([fid, label or fid.title()])
                seen.add(fid)
    # also capture chips without setXxx if needed
    if len(filters) == 1:
        for m in re.finditer(
            r"""class="filter-chip[^"]*"[^>]*onclick="[^"]*'([^']+)'[^"]*"[^>]*>([^<]+)""",
            html,
        ):
            fid = m.group(1).strip()
            label = clean_text(m.group(2))
            label = re.sub(r"\s*\(\d+\)\s*$", "", label).strip()
            if fid not in seen:
                filters.append([fid, label or fid.title()])
                seen.add(fid)
    return filters


def extract_subtitle(html: str) -> str:
    m = re.search(r'class="list-header-sub"[^>]*>([^<]+)', html)
    if m:
        return clean_text(m.group(1))
    return ""


def _norm_name(s: str) -> str:
    return (
        s.replace("\u2019", "'")
        .replace("\u2018", "'")
        .replace("\u201c", '"')
        .replace("\u201d", '"')
        .replace("\u2014", "-")
        .replace("\u2013", "-")
        .strip()
        .lower()
    )


def lookup_photo(name: str, photos: dict[str, str]) -> str:
    if name in photos:
        return photos[name]
    by_norm = {_norm_name(k): v for k, v in photos.items()}
    return by_norm.get(_norm_name(name), "")


def parse_banaras_static_items(items_src: str) -> list[dict]:
    """Parse array of object literals in BANARAS_CATEGORIES items (non-map)."""
    items = []
    # Split roughly by object boundaries
    objs = []
    depth = 0
    start = None
    in_str = None
    escape = False
    for i, ch in enumerate(items_src):
        if in_str:
            if escape:
                escape = False
            elif ch == "\\":
                escape = True
            elif ch == in_str:
                in_str = None
            continue
        if ch in ("'", '"'):
            in_str = ch
            continue
        if ch == "{":
            if depth == 0:
                start = i
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0 and start is not None:
                objs.append(items_src[start : i + 1])
                start = None

    for obj in objs:
        item = {}
        for key in ("name", "type", "tags", "moods", "rating", "location", "desc", "tip"):
            m = re.search(rf"{key}\s*:\s*'((?:\\'|[^'])*)'", obj)
            if m:
                item[key] = unescape_js_str(m.group(1))
        if item.get("name"):
            items.append(item)
    return items


def parse_banaras_categories(src: str, ghats: list[str], cremation: set[str], landmark: set[str]) -> list[dict]:
    # Extract BANARAS_CATEGORIES array body
    body = extract_js_array_body(src, "BANARAS_CATEGORIES")
    cats = []
    # Find each category object by id:'xxx'
    # Split top-level category objects
    depth = 0
    start = None
    in_str = None
    escape = False
    cat_objs = []
    for i, ch in enumerate(body):
        if in_str:
            if escape:
                escape = False
            elif ch == "\\":
                escape = True
            elif ch == in_str:
                in_str = None
            continue
        if ch in ("'", '"', "`"):
            in_str = ch
            continue
        if ch == "{":
            if depth == 1:
                start = i
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 1 and start is not None:
                cat_objs.append(body[start : i + 1])
                start = None
        elif ch == "[" and depth == 0:
            depth = 1

    for obj in cat_objs:
        id_m = re.search(r"id\s*:\s*'([^']+)'", obj)
        title_m = re.search(r"title\s*:\s*'((?:\\'|[^'])*)'", obj)
        sub_m = re.search(r"subtitle\s*:\s*'((?:\\'|[^'])*)'", obj)
        if not id_m:
            continue
        cat_id = id_m.group(1)
        title = title_m.group(1) if title_m else cat_id.title()
        subtitle = unescape_js_str(sub_m.group(1)) if sub_m else ""

        filters = []
        fm = re.search(r"filters\s*:\s*\[(.*?)\]\s*,\s*items", obj, flags=re.S)
        if fm:
            for pair in re.finditer(r"\['([^']+)'\s*,\s*'((?:\\'|[^'])*)'\]", fm.group(1)):
                filters.append([pair.group(1), unescape_js_str(pair.group(2))])

        if "BANARAS_GHATS.map" in obj:
            items = []
            for name in ghats:
                is_crem = name in cremation
                is_land = name in landmark
                items.append(
                    {
                        "name": name,
                        "type": "Cremation Ghat · Riverfront" if is_crem else "Ghat · Riverfront",
                        "tags": f"river{' landmark' if is_land else ''}{' cremation' if is_crem else ''}".strip(),
                        "rating": "Recognized riverfront landmark" if is_land else "Named Varanasi riverfront ghat",
                        "location": "Along the Ganges riverfront, Varanasi",
                        "desc": (
                            "An active cremation ghat of deep religious significance. Observe from a respectful distance; access and local customs take priority."
                            if is_crem
                            else "Part of Varanasi's named riverfront ghats. Its appearance, access and activity can change with river levels and local conditions."
                        ),
                        "tip": (
                            "Do not photograph funeral rites or people without explicit permission."
                            if is_crem
                            else "Check current river levels and local access; be respectful of worship and private activities."
                        ),
                        "moods": "",
                    }
                )
        else:
            items_m = re.search(r"items\s*:\s*\[(.*)\]\s*$", obj, flags=re.S)
            # strip trailing whitespace/braces
            items_src = ""
            im = re.search(r"items\s*:\s*\[", obj)
            if im:
                # extract array from items:[
                i0 = im.end() - 1
                d = 0
                in_s = None
                esc = False
                for k in range(i0, len(obj)):
                    ch = obj[k]
                    if in_s:
                        if esc:
                            esc = False
                        elif ch == "\\":
                            esc = True
                        elif ch == in_s:
                            in_s = None
                        continue
                    if ch in ("'", '"'):
                        in_s = ch
                        continue
                    if ch == "[":
                        d += 1
                    elif ch == "]":
                        d -= 1
                        if d == 0:
                            items_src = obj[i0 + 1 : k]
                            break
            items = parse_banaras_static_items(items_src)

        cats.append(
            {
                "id": cat_id,
                "title": title,
                "subtitle": subtitle,
                "filters": filters or [["all", "All"]],
                "items": items,
            }
        )
    return cats


def make_place(
    *,
    city_id: str,
    category_id: str,
    name: str,
    type_: str,
    tags: list[str],
    rating: str,
    location: str,
    desc: str,
    tip: str,
    moods: list[str],
    photo_url: str,
    order: int,
) -> dict:
    return {
        "id": f"{city_id}-{slugify(name)}",
        "cityId": city_id,
        "categoryId": category_id,
        "name": name,
        "type": type_ or "",
        "tags": tags,
        "rating": rating or "",
        "location": location or "",
        "desc": desc or "",
        "tip": tip or "",
        "moods": moods or [],
        "photoUrl": photo_url or "",
        "order": order,
        "active": True,
    }


def main():
    src = APP_JS.read_text(encoding="utf-8")
    city_ctx = parse_city_context(src)
    templates = extract_templates(src)
    photos = parse_js_string_map(extract_js_object_body(src, "PLACE_PHOTOS"))

    ghats = parse_string_list(extract_js_array_body(src, "BANARAS_GHATS"))
    cremation = parse_set_names(src, "BANARAS_CREMATION_GHATS")
    landmark = parse_set_names(src, "BANARAS_LANDMARK_GHATS")
    banaras_cats = parse_banaras_categories(src, ghats, cremation, landmark)

    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    seed = {
        "settings": {"version": 1, "updatedAt": now},
        "states": [
            {"id": "uttarakhand", "name": "Uttarakhand", "order": 1},
            {"id": "uttar-pradesh", "name": "Uttar Pradesh", "order": 2},
        ],
        "cities": [],
        "categories": [],
        "places": [],
    }

    # Cities
    city_defs = [
        ("mussoorie", "uttarakhand", "Mussoorie", 1),
        ("chakrata", "uttarakhand", "Chakrata", 2),
        ("banaras", "uttar-pradesh", "Banaras", 3),
    ]
    for cid, sid, name, order in city_defs:
        ctx = city_ctx[cid]
        seed["cities"].append(
            {
                "id": cid,
                "stateId": sid,
                "name": ctx.get("label") or name,
                "slug": cid,
                "theme": CITY_THEMES[cid],
                "mapQuery": ctx.get("mapQuery", ""),
                "mapHighlights": ctx.get("mapHighlights", ""),
                "communityPlaceholder": ctx.get("communityPlaceholder", ""),
                "heroImage": f"assets/places/hero-{cid}.webp",
                "order": order,
                "active": True,
            }
        )

    # Home highlight moods (place-cards on home screens)
    home_moods: dict[str, dict[str, list[str]]] = {"mussoorie": {}, "chakrata": {}, "banaras": {}}
    for city_id, screens in SCREEN_MAP.items():
        home_html = templates.get(screens["home"], "")
        for card in parse_cards(home_html):
            if card["cardKind"] == "place-card" and card.get("name"):
                home_moods[city_id][card["name"]] = card.get("moods") or []
            # also gem-cards with moods for matching later
            if card["cardKind"] == "gem-card" and card.get("name") and card.get("moods"):
                home_moods[city_id][card["name"]] = card.get("moods") or []

    # Mussoorie & Chakrata categories + places
    for city_id, screens in SCREEN_MAP.items():
        cat_order = 0
        for cat_type in ("food", "stay", "market", "temples", "selfie", "hidden", "treks"):
            screen_key = screens[cat_type]
            html = templates.get(screen_key, "")
            if not html:
                print(f"WARN: missing template {screen_key}")
                continue
            cat_order += 1
            cat_id = f"{city_id}-{cat_type}"
            meta = CATEGORY_META[cat_type]
            filters = extract_filters_from_html(html)
            if len(filters) <= 1:
                filters = meta["default_filters"]
            subtitle = extract_subtitle(html) or meta["title"]
            seed["categories"].append(
                {
                    "id": cat_id,
                    "cityId": city_id,
                    "type": cat_type,
                    "title": meta["title"] if cat_type != "stay" else "Stay",
                    "subtitle": subtitle,
                    "order": cat_order,
                    "tileImage": meta["tile"],
                    "filters": filters,
                }
            )

            cards = parse_cards(html)
            # Prefer content cards; skip home place-cards if any leaked
            place_order = 0
            seen_names: set[str] = set()
            for card in cards:
                kind = card["cardKind"]
                if kind not in ("temple-card", "selfie-card", "featured-card", "stay-card"):
                    continue
                name = card["name"]
                if not name or name.lower() in seen_names:
                    continue
                seen_names.add(name.lower())
                place_order += 1

                tags = list(card.get("tags") or [])
                type_ = card.get("type") or ""
                if kind == "featured-card" and not type_:
                    type_ = "Featured Selfie Spot"
                if kind == "selfie-card" and not type_:
                    type_ = "Selfie Spot"
                if kind == "stay-card" and not type_:
                    type_ = "Stay"
                # Map data-type / data-cktype when HTML type label missing
                if not type_ or type_ in ("hindu", "buddhist", "shiva", "devi"):
                    attrs = card.get("attrs") or {}
                    dtype = attrs.get("data-type") or attrs.get("data-cktype") or ""
                    type_map = {
                        "hindu": "Hindu Temple",
                        "buddhist": "Buddhist Temple",
                        "shiva": "Shiva Temple",
                        "devi": "Devi Temple",
                    }
                    if dtype in type_map:
                        type_ = type_map[dtype]
                    elif dtype and not type_:
                        type_ = dtype.title()
                if cat_type == "treks" and (not type_ or type_.lower() in ("easy", "moderate", "hard", "challenging")):
                    attrs = card.get("attrs") or {}
                    diff = attrs.get("data-diff") or attrs.get("data-ckdiff") or ""
                    dur = attrs.get("data-duration") or attrs.get("data-ckdur") or ""
                    parts = []
                    if diff:
                        parts.append(diff.title())
                    if dur:
                        parts.append("Multi-day" if dur == "multi" else "Day Trek")
                    if parts:
                        type_ = " · ".join(parts) + (" Trek" if "Trek" not in " ".join(parts) else "")
                    elif not type_:
                        type_ = "Trek"

                # Build type from inline badge if missing (hidden/trek often use span badges)
                moods = list(home_moods[city_id].get(name, []))
                # Also try alternate names (Jwala Devi vs Jwala Devi Temple)
                if not moods:
                    for hn, hm in home_moods[city_id].items():
                        if hn.lower() in name.lower() or name.lower() in hn.lower():
                            moods = list(hm)
                            break

                photo = lookup_photo(name, photos)
                seed["places"].append(
                    make_place(
                        city_id=city_id,
                        category_id=cat_id,
                        name=name,
                        type_=type_,
                        tags=tags,
                        rating=card.get("rating", ""),
                        location=card.get("location", ""),
                        desc=card.get("desc", ""),
                        tip=card.get("tip", ""),
                        moods=moods,
                        photo_url=photo,
                        order=place_order,
                    )
                )

    # Banaras categories (ALL including visit + ghats)
    banaras_order = 0
    for cat in banaras_cats:
        banaras_order += 1
        cat_type = cat["id"]
        cat_id = f"banaras-{cat_type}"
        title = BANARAS_TITLE_OVERRIDE.get(cat_type, cat["title"])
        tile = BANARAS_TILE_OVERRIDE.get(cat_type) or CATEGORY_META.get(cat_type, {}).get(
            "tile", f"assets/categories/{cat_type}.jpg"
        )
        if cat_type == "selfie":
            title = "Photo Spots"
        seed["categories"].append(
            {
                "id": cat_id,
                "cityId": "banaras",
                "type": cat_type,
                "title": title,
                "subtitle": cat["subtitle"],
                "order": banaras_order,
                "tileImage": tile,
                "filters": cat["filters"],
            }
        )
        place_order = 0
        for item in cat["items"]:
            place_order += 1
            name = item["name"]
            tags = (item.get("tags") or "").split()
            moods = (item.get("moods") or "").split() if item.get("moods") else []
            photo = lookup_photo(name, photos)
            seed["places"].append(
                make_place(
                    city_id="banaras",
                    category_id=cat_id,
                    name=name,
                    type_=item.get("type", ""),
                    tags=tags,
                    rating=item.get("rating", ""),
                    location=item.get("location", ""),
                    desc=item.get("desc", ""),
                    tip=item.get("tip", ""),
                    moods=moods,
                    photo_url=photo,
                    order=place_order,
                )
            )

    # Ensure unique place ids
    seen_ids: dict[str, int] = {}
    for p in seed["places"]:
        pid = p["id"]
        if pid in seen_ids:
            seen_ids[pid] += 1
            p["id"] = f"{pid}-{seen_ids[pid]}"
        else:
            seen_ids[pid] = 1

    OUT.write_text(json.dumps(seed, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # Summary
    places_by_city = {}
    for p in seed["places"]:
        places_by_city[p["cityId"]] = places_by_city.get(p["cityId"], 0) + 1
    cats_by_city = {}
    for c in seed["categories"]:
        cats_by_city[c["cityId"]] = cats_by_city.get(c["cityId"], 0) + 1

    print("Wrote", OUT)
    print("states:", len(seed["states"]))
    print("cities:", len(seed["cities"]))
    print("categories:", len(seed["categories"]), cats_by_city)
    print("places:", len(seed["places"]), places_by_city)
    # Banaras ghats check
    ghat_places = [p for p in seed["places"] if p["categoryId"] == "banaras-ghats"]
    print("banaras ghats:", len(ghat_places))
    # per category counts for mussoorie
    for city in ("mussoorie", "chakrata", "banaras"):
        for c in seed["categories"]:
            if c["cityId"] != city:
                continue
            n = sum(1 for p in seed["places"] if p["categoryId"] == c["id"])
            print(f"  {c['id']}: {n}")


if __name__ == "__main__":
    main()
