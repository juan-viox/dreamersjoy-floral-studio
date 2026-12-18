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
        "Drawn from the same official AW 26/27 report as The Fall Edit, plus Aqua Splash "
        "(PANTONE 14-4812), named Color of the Year 2027 on December 1, 2026. Swatches are "
        "sRGB approximations for screen — not for colour matching. Aqua Splash in particular "
        "has no published Pantone hex; the value here is the widely used screen approximation. "
        "Match to a physical chip before anything goes to print."
    ),
    "retail": {"Petite": 95, "Signature": 155, "Statement": 245, "Bouquet": 115},
    "notes": [
        "The Fall Edit took the warm half of the AW 26/27 report. Winter takes the cool half: "
        "Neptune Green, All Aboard and Poseidon are the three colours from that same official "
        "palette that Fall left unused. Same source, same method, opposite temperature.",
        "Aqua Splash is the headline. It anchors Silver Thaw and returns as a 5% accent in "
        "Garnet Hour, so the 2027 colour runs through the edit rather than sitting in one design.",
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
            "name": "Silver Thaw",
            "image": "winter-silver-thaw.webp",
            "image_bouquet": "winter-bouquet-silver-thaw.webp",
            "number": "Palette I",
            "tagline": "Aqua splash, neptune green, frost, egret",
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
                ("14-4812 TCX", "Aqua Splash",   "#85CED1", "Anchor"),
                ("14-6017 TCX", "Neptune Green", "#7FBB9E", "Primary"),
                ("17-4005 TCX", "Underworld",    "#918F8C", "Bridge"),
                ("11-0103 TCX", "Egret",         "#F0EBE1", "Breath"),
                ("17-4140 TCX", "All Aboard",    "#5C97CB", "Accent — 5%"),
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
        {
            "name": "Juniper Smoke",
            "image": "winter-juniper-smoke.webp",
            "image_bouquet": "winter-bouquet-juniper-smoke.webp",
            "number": "Palette II",
            "tagline": "Poseidon, burnt olive, paperwhite, egret",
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
                ("19-4033 TCX", "Poseidon",       "#123955", "Anchor"),
                ("18-0521 TCX", "Burnt Olive",    "#5A5641", "Primary"),
                ("14-6017 TCX", "Neptune Green",  "#7FBB9E", "Bridge"),
                ("11-0103 TCX", "Egret",          "#F0EBE1", "Breath"),
                ("15-1213 TCX", "Candied Ginger", "#C1A18B", "Accent — 10%"),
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
            "tagline": "Red mahogany, festival fuchsia, poseidon",
            "style": (
                "The evening palette, and the one that carries Valentine's. It shares an anchor with "
                "Fall's Mahogany Dusk and then goes the other way: the bridge is navy rather than "
                "toffee, and the accent is a flick of aqua rather than warm pink, which flips the "
                "whole thing cold. Burgundy amaryllis holds the height, plum anemones carry the mass, "
                "and the fuchsia is a 10% note — any more and it stops reading as winter. The two or "
                "three steel-blue eryngium are not decoration; they are what keeps this from looking "
                "like a Valentine's bouquet from a supermarket. Built to hold a candlelit table."
            ),
            "palette": [
                ("19-1521 TCX", "Red Mahogany",     "#5B3139", "Anchor"),
                ("19-2434 TCX", "Festival Fuchsia", "#9E2469", "Primary"),
                ("19-4033 TCX", "Poseidon",         "#123955", "Bridge"),
                ("11-0103 TCX", "Egret",            "#F0EBE1", "Breath"),
                ("14-4812 TCX", "Aqua Splash",      "#85CED1", "Accent — 5%"),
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
