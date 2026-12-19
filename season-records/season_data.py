#!/usr/bin/env python3
"""
DreamersJoy Floral Studio — Season Record data.

ONE source of truth per season. To start a new season, copy a SEASON dict,
change the palettes / recipes / prices, and re-run build_season_record.py.

All wholesale stem prices are ESTIMATES for planning. Overwrite STEM_PRICES
with your actual invoice costs to make the COGS column real.
"""

# ── Wholesale stem prices (USD per stem / per branch) ──────────────────
# Fall 2026 estimates, Northeast US, peak wedding-season pricing.
STEM_PRICES = {
    # Fall
    "Dahlia — rust":                    4.00,
    "Dahlia — café au lait":            4.75,
    "Dahlia — burgundy":                4.25,
    "Butterfly ranunculus — terracotta":4.00,
    "Ranunculus — copper":              2.50,
    "Garden rose — antique dusty rose": 5.50,
    "Garden rose — toffee":             5.00,
    "Lisianthus — cream":               2.25,
    "Chocolate cosmos":                 3.50,
    "Scabiosa — plum":                  2.50,
    "Scabiosa pods":                    1.75,
    "Nigella pods":                     1.50,
    "Astilbe — blush":                  3.00,
    "Amaranthus — hanging":             2.75,
    "Copper beech branch":              4.25,
    "Smokebush branch":                 4.50,
    "Olive branch":                     2.75,
    "Hellebore — green":                4.75,
    "Spider chrysanthemum — white":     2.25,
    "Clematis vine":                    5.25,
    "Ornamental millet":                2.00,
    "Dried ruscus":                     1.75,
    # Spring
    "Ranunculus — butter yellow":       2.75,
    "Ranunculus — white":               2.75,
    "Sweet pea":                        2.25,
    "Jasmine vine":                     4.25,
    "French tulip — butter":            3.25,
    "Garden rose — blush":              5.00,
    "Lisianthus — white":               2.25,
    "Spirea branch":                    3.50,
    "Scabiosa — soft":                  2.25,
    "Hellebore — white":                4.75,
    # Winter — Northeast US, Dec 2026 estimates.
    # Amaryllis carries a December holiday premium and softens through January.
    # Everything else runs below fall peak: no dahlias, no peak-season garden roses.
    "Amaryllis — white":                7.00,
    "Amaryllis — burgundy":             7.50,
    "Anemone — white, black centre":    2.75,
    "Anemone — plum":                   2.75,
    "Ranunculus — burgundy":            3.00,
    "Hellebore — plum":                 5.25,
    "Paperwhite narcissus":             2.00,
    "Tweedia — pale blue":              2.50,
    "Eryngium — steel blue":            2.50,
    "Silver brunia":                    3.25,
    "Eucalyptus — baby blue":           2.25,
    "Dusty miller":                     1.75,
    "Juniper branch — berried":         2.75,
    "Cedar branch":                     2.25,
    "Blue spruce branch":               2.50,
    "Garden rose — burgundy":           5.75,
    "Hypericum berry — burgundy":       2.00,
    "Ranunculus — cappuccino":          3.25,
    "Bleached birch branch":            2.50,
}

# ── Hard goods per size (vessel, mechanics, finishing) ─────────────────
# Vessels are the single biggest hard-goods line and are bought per piece,
# subject to availability. Costs below are real street prices for the kind of
# footed ceramics, compotes and pedestal bowls the studio uses.
HARD_GOODS = {
    "Petite":    {"Vessel — small footed ceramic, 4–6\"": 18.00, "Mechanics (frog, tape)": 1.50, "Care card": 0.75},
    "Signature": {"Vessel — compote / pedestal bowl, 7–9\"": 28.00, "Mechanics (frog, tape)": 2.25, "Care card": 0.75},
    "Statement": {"Vessel — sculptural, 12–16\"": 38.00, "Mechanics (pillow, wire)": 3.50, "Care card": 0.75},
    "Bouquet":   {"Kraft wrap": 1.25, "Cotton ribbon": 2.00, "Water tube + sleeve": 2.00, "Care card": 0.75},
}

# ── Studio design labour ───────────────────────────────────────────────
LABOUR_RATE = 40.00                               # $/hour, studio design time
LABOUR_HOURS = {"Petite": 0.50, "Signature": 0.75, "Statement": 1.25, "Bouquet": 0.40}

SIZES = ["Petite", "Signature", "Statement", "Bouquet"]

SIZE_SPECS = {
    "Petite":    "4–6\" vessel",
    "Signature": "7–9\" vessel",
    "Statement": "12–16\" vessel",
    "Bouquet":   "Hand-tied, wrapped",
}


# ═══════════════════════════════════════════════════════════════════════
#  SEASON — FALL 2026
# ═══════════════════════════════════════════════════════════════════════
FALL_2026 = {
    "slug": "fall-2026",
    "season": "Fall 2026",
    "edit_name": "The Fall Edit",
    "window": "September 22 – November 26, 2026",
    "color_source": "Pantone® Fashion Color Trend Report — New York, Autumn/Winter 2026",
    "color_source_note": "Palettes drawn directly from the Pantone AW26 report. Swatches are sRGB approximations for screen — not for colour matching.",
    "retail": {"Petite": 95, "Signature": 155, "Statement": 245, "Bouquet": 115},
    "notes": [
        "Fall stems carry a genuine peak-season premium: September–October is peak Northeast wedding season and dahlias, garden roses and butterfly ranunculus all price up.",
        "Entry price held at $95 to stay under Wyckoff Florist's $150 ceiling; margin recovered at Signature and Statement where the expensive focal stems concentrate.",
        "Sizes are stated by VESSEL dimension: Petite 4–6\", Signature 7–9\", Statement 12–16\". Vessels are bought per piece and subject to availability.",
        "Vessel cost is the largest hard-goods line and materially affects margin — an $18 vessel on a $95 Petite is ~19% of the retail price before a single stem.",
    ],
    "designs": [
        {
            "name": "Burnt Ember",
            "image": "fall-burnt-ember.webp",
            "image_bouquet": "fall-bouquet-burnt-ember.webp",
            "number": "Palette I",
            "tagline": "Rust, clay, candied ginger, cream",
            "style": (
                "The most extroverted of the three. Warm, spiced and sunlit, built on a single long "
                "draping line of amaranthus falling from the low side, with deliberate negative space "
                "held open on the high side. Copper beech gives the silhouette its width; the café au "
                "lait dahlia is the still point everything else moves around. One chartreuse bloom keeps "
                "it modern rather than rustic — without it the palette reads as harvest decor."
            ),
            "palette": [
                ("19-1245 TCX", "Arabian Spice",  "#8B4630", "Anchor"),
                ("16-1330 TCX", "Muted Clay",     "#D89B87", "Primary"),
                ("15-1213 TCX", "Candied Ginger", "#C1A18B", "Bridge"),
                ("11-0103 TCX", "Egret",          "#F0EBE1", "Breath"),
                ("13-0640 TCX", "Acacia",         "#DDD45F", "Accent — 5%"),
            ],
            # stem: {size: qty}
            "recipe": {
                "Dahlia — café au lait":             {"Petite": 1, "Signature": 1, "Statement": 2, "Bouquet": 1},
                "Dahlia — rust":                     {"Petite": 2, "Signature": 3, "Statement": 5, "Bouquet": 2},
                "Butterfly ranunculus — terracotta": {"Petite": 2, "Signature": 3, "Statement": 4, "Bouquet": 2},
                "Lisianthus — cream":                {"Petite": 2, "Signature": 3, "Statement": 4, "Bouquet": 3},
                "Chocolate cosmos":                  {"Petite": 0, "Signature": 2, "Statement": 3, "Bouquet": 1},
                "Amaranthus — hanging":              {"Petite": 1, "Signature": 1, "Statement": 2, "Bouquet": 1},
                "Copper beech branch":               {"Petite": 0, "Signature": 1, "Statement": 2, "Bouquet": 0},
                "Ornamental millet":                 {"Petite": 0, "Signature": 0, "Statement": 0, "Bouquet": 1},
            },
        },
        {
            "name": "Olive Smoke",
            "image": "fall-olive-smoke.webp",
            "image_bouquet": "fall-bouquet-olive-smoke.webp",
            "number": "Palette II",
            "tagline": "Burnt olive, green envy, smoke, cream",
            "style": (
                "The most restrained palette we've run. Herbal, architectural, almost entirely green and "
                "grey, with the cream spider chrysanthemum doing the work a focal bloom would normally do. "
                "Olive branches set a wide horizontal axis; smokebush adds the darker mass low and centre. "
                "This one lives or dies on negative space — under-fill it. The single toffee accent is what "
                "stops it reading cold."
            ),
            "palette": [
                ("18-0521 TCX", "Burnt Olive",  "#5A5641", "Anchor"),
                ("16-0541 TCX", "Green Envy",   "#9C9426", "Primary"),
                ("17-4005 TCX", "Underworld",   "#918F8C", "Bridge"),
                ("11-0103 TCX", "Egret",        "#F0EBE1", "Breath"),
                ("18-1031 TCX", "Toffee",       "#7C5231", "Accent — 10%"),
            ],
            "recipe": {
                "Spider chrysanthemum — white": {"Petite": 2, "Signature": 3, "Statement": 5, "Bouquet": 3},
                "Hellebore — green":            {"Petite": 2, "Signature": 3, "Statement": 4, "Bouquet": 2},
                "Olive branch":                 {"Petite": 3, "Signature": 4, "Statement": 6, "Bouquet": 3},
                "Smokebush branch":             {"Petite": 0, "Signature": 1, "Statement": 2, "Bouquet": 0},
                "Nigella pods":                 {"Petite": 2, "Signature": 3, "Statement": 4, "Bouquet": 2},
                "Scabiosa pods":                {"Petite": 1, "Signature": 2, "Statement": 3, "Bouquet": 0},
                "Lisianthus — cream":           {"Petite": 0, "Signature": 2, "Statement": 3, "Bouquet": 2},
                "Dried ruscus":                 {"Petite": 0, "Signature": 0, "Statement": 2, "Bouquet": 1},
            },
        },
        {
            "name": "Mahogany Dusk",
            "image": "fall-mahogany-dusk.webp",
            "image_bouquet": "fall-bouquet-mahogany-dusk.webp",
            "number": "Palette III",
            "tagline": "Red mahogany, foxglove, toffee",
            "style": (
                "The evening palette. Deep maroon dahlias carry the mass; antique dusty-rose garden roses "
                "lift it so the whole thing doesn't sink into shadow. Astilbe and clematis vine supply the "
                "movement — the vine should trail well past the vessel on one side only. Designed to hold a "
                "candlelit table, so it is built to read at low light: keep the dusty pink forward, the "
                "maroon behind it."
            ),
            "palette": [
                ("19-1521 TCX", "Red Mahogany",     "#5B3139", "Anchor"),
                ("16-1710 TCX", "Foxglove",         "#C695A6", "Primary"),
                ("18-1031 TCX", "Toffee",           "#7C5231", "Bridge"),
                ("15-1213 TCX", "Candied Ginger",   "#C1A18B", "Breath"),
                ("19-2434 TCX", "Festival Fuchsia", "#9E2469", "Accent — 5%"),
            ],
            "recipe": {
                "Dahlia — burgundy":               {"Petite": 2, "Signature": 3, "Statement": 5, "Bouquet": 3},
                "Garden rose — antique dusty rose":{"Petite": 2, "Signature": 3, "Statement": 4, "Bouquet": 2},
                "Garden rose — toffee":            {"Petite": 0, "Signature": 1, "Statement": 2, "Bouquet": 0},
                "Chocolate cosmos":                {"Petite": 1, "Signature": 2, "Statement": 3, "Bouquet": 2},
                "Scabiosa — plum":                 {"Petite": 1, "Signature": 2, "Statement": 3, "Bouquet": 1},
                "Astilbe — blush":                 {"Petite": 1, "Signature": 2, "Statement": 2, "Bouquet": 1},
                "Clematis vine":                   {"Petite": 0, "Signature": 0, "Statement": 1, "Bouquet": 0},
            },
        },
    ],
}


# ═══════════════════════════════════════════════════════════════════════
#  SEASON — WINTER 2026/27
# ═══════════════════════════════════════════════════════════════════════
WINTER_2027 = {
    "slug": "winter-2027",
    "season": "Winter 2026/27",
    "edit_name": "The Winter Edit",
    "window": "December 21, 2026 – March 20, 2027",
    "color_source": (
        "Pantone® Fashion Color Trend Report — New York, Autumn/Winter 2026/2027, "
        "anchored on Pantone® Color of the Year 2027"
    ),
    "color_source_note": (
        "Colours are developed from the same official AW 26/27 trend report used for The Fall "
        "Edit, plus the 2027 Colour of the Year announced on December 1, 2026. The names in this "
        "record are DreamersJoy's own — the trend report is the starting point, not the label. "
        "Swatches are screen approximations and are close rather than exact; match to the stem "
        "or a physical chip before anything goes to print."
    ),
    "retail": {"Petite": 95, "Signature": 155, "Statement": 245, "Bouquet": 115},
    "notes": [
        "The Fall Edit took the warm half of this season's trend report. Winter takes the cool "
        "half — the blues, blue-greens and deep navies that Fall left unused. Same source, same "
        "method, opposite temperature.",
        "The soft aqua is the headline colour of the season. It anchors Silver Thaw as First "
        "Thaw and returns as a 5% accent in Garnet Hour as Iced Thistle, so it runs through the "
        "edit rather than sitting in one design.",
        "No flower is dyed to reach the aqua. It comes from stems that are genuinely blue-green — "
        "eryngium, tweedia, silver brunia, baby blue eucalyptus, dusty miller — all available "
        "through a Northeast winter.",
        "Retail held at Fall's prices. Winter stems run materially below fall peak — no dahlias, "
        "no peak wedding-season garden roses — so product margin improves at every size without "
        "a price rise.",
        "Amaryllis is the exception and carries a December holiday premium ($7.00–7.50). It is "
        "used once per design, as the single focal. Re-cost this sheet in mid-January, when "
        "amaryllis softens and the margin on Juniper Smoke and Garnet Hour improves again.",
        "Sizes are stated by VESSEL dimension: Petite 4–6\", Signature 7–9\", Statement 12–16\". "
        "Vessels are bought per piece and subject to availability.",
    ],
    "designs": [
        {
            "name": "Spiced Cream",
            "image": "winter-spiced-cream.webp",
            "image_bouquet": "winter-bouquet-spiced-cream.webp",
            "number": "Palette I",
            "tagline": "Gingerbread, fresh cream, winter stone, pressed olive",
            "style": (
                "The neutral one, and the one that will sell hardest this season — brown is where "
                "the eye is right now, and this is brown done as a florist does it rather than as a "
                "colour trend. Toffee garden roses and cappuccino ranunculus carry the mass; the "
                "cream amaryllis is the only pale note and it sits high. Everything else is texture: "
                "nigella pods, bleached birch, a little dusty miller for the cold grey. It reads warm "
                "without reading autumn, which is the whole trick — no orange, no rust, no yellow. "
                "Build it tight and low. It belongs on a dining table that gets used."
            ),
            "palette": [
                ("—", "Gingerbread",   "#C1A18B", "Anchor"),
                ("—", "Fresh Cream",   "#F0EBE1", "Primary"),
                ("—", "Winter Stone",  "#918F8C", "Bridge"),
                ("—", "Pressed Olive", "#5A5641", "Breath"),
                ("—", "Mulled Cherry", "#5B3139", "Accent — 5%"),
            ],
                        "vessel": [
                ('Cream speckled stoneware footed compote — the one in the photo',
                 'Matte off-white, fine dark speckle. The house vessel. Petite 5", Signature 8", Statement 13".'),
                ('Warm sand matte ceramic low bowl',
                 'Straight-sided, no foot. Cleaner and more modern; good when the table is busy.'),
                ('Antique brass or aged bronze footed bowl',
                 'Statement only. Picks up the toffee; skip if the room has silver hardware.'),
                ('Avoid',
                 'Cool grey, stark white or high-gloss — pulls the brown toward muddy.'),
            ],
            "recipe": {
                "Amaryllis — white":        {"Petite": 0, "Signature": 1, "Statement": 2, "Bouquet": 1},
                "Garden rose — toffee":     {"Petite": 2, "Signature": 2, "Statement": 4, "Bouquet": 3},
                "Ranunculus — cappuccino":  {"Petite": 2, "Signature": 3, "Statement": 4, "Bouquet": 3},
                "Lisianthus — cream":       {"Petite": 1, "Signature": 2, "Statement": 2, "Bouquet": 2},
                "Hellebore — white":        {"Petite": 0, "Signature": 0, "Statement": 1, "Bouquet": 0},
                "Nigella pods":             {"Petite": 0, "Signature": 1, "Statement": 2, "Bouquet": 1},
                "Bleached birch branch":    {"Petite": 0, "Signature": 0, "Statement": 1, "Bouquet": 0},
                "Dusty miller":             {"Petite": 1, "Signature": 1, "Statement": 2, "Bouquet": 1},
            },
        },
        {
            "name": "Juniper Smoke",
            "image": "winter-juniper-smoke.webp",
            "image_bouquet": "winter-bouquet-juniper-smoke.webp",
            "number": "Palette II",
            "tagline": "Midnight spruce, cedar bough, frosted juniper, paperwhite",
            "style": (
                "The December palette, and the direct descendant of Fall's Olive Smoke — same "
                "restraint, colder air. Evergreen does the structural work: berried juniper for the "
                "blue-black notes, cedar for width, blue spruce for the grey-green haze. A single "
                "white amaryllis is the only focal, and it should sit high and slightly off-centre "
                "so the greens read as the subject rather than as filler. Paperwhites bring the "
                "scent, which matters more here than in any other design we run. Keep it herbal and "
                "architectural; the moment it gains a bow it becomes holiday decor."
            ),
            "palette": [
                ("—", "Midnight Spruce", "#123955", "Anchor"),
                ("—", "Cedar Bough",     "#5A5641", "Primary"),
                ("—", "Frosted Juniper", "#7FBB9E", "Bridge"),
                ("—", "Paperwhite",      "#F0EBE1", "Breath"),
                ("—", "Beeswax",         "#C1A18B", "Accent — 10%"),
            ],
                        "vessel": [
                ('Cream speckled stoneware footed compote — the one in the photo',
                 'The cream keeps the evergreen from going heavy. Petite 5", Signature 8", Statement 13".'),
                ('Deep forest or pine-glazed low bowl',
                 'Tonal — disappears into the greens so the amaryllis does the work. Good for a front desk.'),
                ('Zinc or pewter footed bowl',
                 'Statement. Grey metal reads cold and quiet with the spruce. The most architectural option.'),
                ('Avoid',
                 'Red, gold, holly or printed holiday motif. Festive without being Christmas.'),
            ],
            "recipe": {
                "Amaryllis — white":        {"Petite": 1, "Signature": 1, "Statement": 2, "Bouquet": 1},
                "Paperwhite narcissus":     {"Petite": 3, "Signature": 4, "Statement": 6, "Bouquet": 4},
                "Hellebore — white":        {"Petite": 0, "Signature": 1, "Statement": 2, "Bouquet": 1},
                "Juniper branch — berried": {"Petite": 1, "Signature": 2, "Statement": 3, "Bouquet": 2},
                "Cedar branch":             {"Petite": 1, "Signature": 2, "Statement": 3, "Bouquet": 2},
                "Blue spruce branch":       {"Petite": 0, "Signature": 1, "Statement": 2, "Bouquet": 1},
                "Lisianthus — cream":       {"Petite": 1, "Signature": 2, "Statement": 2, "Bouquet": 2},
                "Nigella pods":             {"Petite": 0, "Signature": 0, "Statement": 0, "Bouquet": 1},
            },
        },
        {
            "name": "Garnet Hour",
            "image": "winter-garnet-hour.webp",
            "image_bouquet": "winter-bouquet-garnet-hour.webp",
            "number": "Palette III",
            "tagline": "Garnet, velvet plum, ink blue, candlelight",
            "style": (
                "The evening palette, and the one that carries Valentine's. It shares an anchor with "
                "Fall's Mahogany Dusk then goes the other way: a navy bridge instead of toffee, a "
                "flick of aqua instead of warm pink. Burgundy amaryllis holds the height, plum "
                "anemones carry the mass, and the plum-fuchsia is a 10% note — any more and it stops "
                "reading as winter. The two or three steel-blue eryngium are not decoration; they are "
                "what keeps this off a supermarket shelf. Built to hold a candlelit table."
            ),
            "palette": [
                ("—", "Garnet",       "#5B3139", "Anchor"),
                ("—", "Velvet Plum",  "#9E2469", "Primary"),
                ("—", "Ink Blue",     "#123955", "Bridge"),
                ("—", "Candlelight",  "#F0EBE1", "Breath"),
                ("—", "Iced Thistle", "#85CED1", "Accent — 5%"),
            ],
                        "vessel": [
                ('Cream speckled stoneware footed compote — the one in the photo',
                 'The cream lifts the burgundy off the table. Petite 5", Signature 8", Statement 13".'),
                ('Matte black low bowl',
                 "Disappears in candlelight so the burgundy floats. Strongest Valentine's option."),
                ('Smoked or amber glass footed bowl',
                 'Statement. Warms the oxblood. Needs clean water and a stem-by-stem build.'),
                ('Avoid',
                 'Clear glass with a visible mechanic, and bright red — reads supermarket.'),
            ],
            "recipe": {
                "Amaryllis — burgundy":        {"Petite": 1, "Signature": 1, "Statement": 2, "Bouquet": 1},
                "Anemone — plum":              {"Petite": 2, "Signature": 3, "Statement": 5, "Bouquet": 4},
                "Ranunculus — burgundy":       {"Petite": 1, "Signature": 2, "Statement": 3, "Bouquet": 3},
                "Hellebore — plum":            {"Petite": 0, "Signature": 1, "Statement": 2, "Bouquet": 1},
                "Garden rose — burgundy":      {"Petite": 0, "Signature": 0, "Statement": 1, "Bouquet": 0},
                "Hypericum berry — burgundy":  {"Petite": 1, "Signature": 1, "Statement": 2, "Bouquet": 2},
                "Eryngium — steel blue":       {"Petite": 0, "Signature": 1, "Statement": 1, "Bouquet": 1},
                "Dusty miller":                {"Petite": 1, "Signature": 1, "Statement": 1, "Bouquet": 1},
            },
        },
        {
            "name": "Silver Thaw",
            "image": "winter-silver-thaw.webp",
            "image_bouquet": "winter-bouquet-silver-thaw.webp",
            "number": "Palette IV",
            "tagline": "First thaw, winter sage, silver frost, snow cream",
            "style": (
                "The modern one, and the reason this edit exists. Built almost entirely from white "
                "and silver, with the aqua carried by foliage and texture rather than by any dyed "
                "bloom — steel-blue eryngium, pale tweedia, silver brunia, baby blue eucalyptus. "
                "The black centres of the white anemones are doing more work than they look like "
                "they are: without them the whole thing goes bridal. Build it open and crystalline, "
                "with air between every stem. Under-fill it. This is the January palette — it should "
                "look like cold light, not like a holiday."
            ),
            "palette": [
                ("—", "First Thaw",   "#85CED1", "Anchor"),
                ("—", "Winter Sage",  "#7FBB9E", "Primary"),
                ("—", "Silver Frost", "#918F8C", "Bridge"),
                ("—", "Snow Cream",   "#F0EBE1", "Breath"),
                ("—", "Glacier",      "#5C97CB", "Accent — 5%"),
            ],
                        "vessel": [
                ('Cream speckled stoneware footed compote — the one in the photo',
                 'Neutral enough to let the blues stay cold. Petite 5", Signature 8", Statement 13".'),
                ('Pale grey or dove matte ceramic bowl',
                 'Tonal with the dusty miller and brunia. The quietest option.'),
                ('Mercury or silvered glass footed bowl',
                 'Statement. Catches winter light; good for a January event. Handle with a cloth.'),
                ('Avoid',
                 'Terracotta, brass or cream-yellow — fights the aqua, dirties the whites.'),
            ],
            "recipe": {
                "Anemone — white, black centre": {"Petite": 2, "Signature": 3, "Statement": 5, "Bouquet": 4},
                "Ranunculus — white":            {"Petite": 2, "Signature": 3, "Statement": 4, "Bouquet": 4},
                "Tweedia — pale blue":           {"Petite": 1, "Signature": 2, "Statement": 3, "Bouquet": 2},
                "Eryngium — steel blue":         {"Petite": 1, "Signature": 2, "Statement": 3, "Bouquet": 2},
                "Silver brunia":                 {"Petite": 0, "Signature": 1, "Statement": 2, "Bouquet": 1},
                "Hellebore — white":             {"Petite": 0, "Signature": 0, "Statement": 1, "Bouquet": 0},
                "Eucalyptus — baby blue":        {"Petite": 1, "Signature": 2, "Statement": 3, "Bouquet": 2},
                "Dusty miller":                  {"Petite": 1, "Signature": 1, "Statement": 2, "Bouquet": 1},
            },
        },
    ],
}


# ═══════════════════════════════════════════════════════════════════════
#  SEASON — MOTHER'S DAY 2026  (archive record)
# ═══════════════════════════════════════════════════════════════════════
MOTHERS_DAY_2026 = {
    "slug": "mothers-day-2026",
    "season": "Mother's Day 2026",
    "edit_name": "The Spring Edit",
    "window": "Pre-orders closed May 8 · Delivery May 7–10, 2026",
    "color_source": "Brand palette — drawn from the studio's spring invitation suite",
    "color_source_note": "This edit predates the Pantone-referenced palette system introduced for Fall 2026. Swatches recorded here are sRGB approximations of the colours as built.",
    "retail": {"Petite": 95, "Signature": 145, "Statement": 195, "Bouquet": 110},
    "notes": [
        "Archive record, reconstructed for the studio's files.",
        "Only Quiet Bloom was offered in the Statement size; Veiled Citrus and Olive Air ran Petite and Signature only.",
        "Spring stem costs run materially below fall — the same build prices roughly 15–20% cheaper in May than in October.",
    ],
    "designs": [
        {
            "name": "Veiled Citrus",
            "image": "mothersday-veiled-citrus.webp",
            "number": "Palette I",
            "tagline": "Soft yellow, cream, fresh green",
            "style": (
                "The brightest of the spring three. Butter-yellow ranunculus and French tulips against "
                "cream, lifted with jasmine vine for scent and trailing line. Sweet pea softens the edges. "
                "Built light and high-shouldered — this one should look like it is still opening."
            ),
            "palette": [
                ("—", "Butter Yellow", "#EBD9A0", "Anchor"),
                ("—", "Soft Apricot",  "#E8C4A0", "Primary"),
                ("—", "Cream",         "#F5EFE3", "Breath"),
                ("—", "Fresh Green",   "#A8B892", "Foliage"),
            ],
            "sizes_offered": ["Petite", "Signature", "Bouquet"],
            "recipe": {
                "Ranunculus — butter yellow": {"Petite": 4, "Signature": 6, "Statement": 0, "Bouquet": 5},
                "French tulip — butter":      {"Petite": 2, "Signature": 3, "Statement": 0, "Bouquet": 2},
                "Sweet pea":                  {"Petite": 3, "Signature": 4, "Statement": 0, "Bouquet": 3},
                "Lisianthus — white":         {"Petite": 1, "Signature": 2, "Statement": 0, "Bouquet": 2},
                "Jasmine vine":               {"Petite": 0, "Signature": 1, "Statement": 0, "Bouquet": 0},
            },
        },
        {
            "name": "Olive Air",
            "image": "mothersday-olive-air.webp",
            "number": "Palette II",
            "tagline": "Muted olive, ivory, soft white",
            "style": (
                "The quiet one, and the direct ancestor of Fall's Olive Smoke. White hellebore and white "
                "ranunculus on olive branch, with nothing louder than ivory anywhere in it. Sculptural, "
                "tonal, generous with space. Sold best to clients who had already bought from us once."
            ),
            "palette": [
                ("—", "Muted Olive", "#8A8F73", "Anchor"),
                ("—", "Sage",        "#B3BCA5", "Primary"),
                ("—", "Ivory",       "#F2EDE2", "Breath"),
                ("—", "Soft White",  "#FAFAF6", "Highlight"),
            ],
            "sizes_offered": ["Petite", "Signature", "Bouquet"],
            "recipe": {
                "Hellebore — white":   {"Petite": 2, "Signature": 3, "Statement": 0, "Bouquet": 2},
                "Ranunculus — white":  {"Petite": 4, "Signature": 5, "Statement": 0, "Bouquet": 4},
                "Olive branch":        {"Petite": 2, "Signature": 3, "Statement": 0, "Bouquet": 2},
                "Lisianthus — white":  {"Petite": 0, "Signature": 2, "Statement": 0, "Bouquet": 2},
                "Spirea branch":       {"Petite": 0, "Signature": 1, "Statement": 0, "Bouquet": 0},
            },
        },
        {
            "name": "Quiet Bloom",
            "image": "mothersday-quiet-bloom.webp",
            "number": "Palette III",
            "tagline": "Blush, dusty rose, soft neutrals",
            "style": (
                "The best seller, and the only palette we ran in Statement. Blush garden roses layered "
                "over dusty rose and soft neutrals, with scabiosa for texture and airy movement through "
                "the top third. Romantic without being sweet — the taupe is what keeps it adult."
            ),
            "palette": [
                ("—", "Blush",        "#E5C4BE", "Anchor"),
                ("—", "Dusty Rose",   "#C99A96", "Primary"),
                ("—", "Soft Neutral", "#E3D5C8", "Bridge"),
                ("—", "Taupe",        "#B9A491", "Breath"),
            ],
            "sizes_offered": ["Petite", "Signature", "Statement", "Bouquet"],
            "recipe": {
                "Garden rose — blush": {"Petite": 2, "Signature": 3, "Statement": 4, "Bouquet": 3},
                "Ranunculus — white":  {"Petite": 3, "Signature": 4, "Statement": 5, "Bouquet": 3},
                "Lisianthus — white":  {"Petite": 2, "Signature": 3, "Statement": 4, "Bouquet": 2},
                "Scabiosa — soft":     {"Petite": 2, "Signature": 3, "Statement": 3, "Bouquet": 2},
                "Sweet pea":           {"Petite": 0, "Signature": 2, "Statement": 3, "Bouquet": 0},
                "Spirea branch":       {"Petite": 0, "Signature": 0, "Statement": 1, "Bouquet": 0},
            },
        },
    ],
}

SEASONS = [WINTER_2027, FALL_2026, MOTHERS_DAY_2026]
