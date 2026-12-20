# Custom Fonts

You only need this if the game's fonts don't have the letters of your language, or if you want a different look. Try your language without it first.

## Does my language need it?

SignaLIS adds letters like `ą`, `č`, `ő` and `ș` to the game's fonts, in the same style as the rest of the text. Because of this, most languages written with Latin letters don't need any fonts.

| Language | Dialogue | SignalisFive | Menus | Map | Other pixel fonts |
|---|:---:|:---:|:---:|:---:|:---:|
| Afrikaans | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Albanian | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Basque | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Belarusian | ✔️ | ✔️ | ❌ | ❌ | ❌ |
| Bulgarian | ✔️ | ✔️ | ❌ | ❌ | ❌ |
| Catalan | ✔️ | ✔️ | ✔️ | ~ | ✔️ |
| Croatian | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Czech | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Danish | ✔️ | ✔️ | ✔️ | ❌ | ~ |
| Dutch | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Estonian | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Filipino | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Finnish | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Galician | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Greek | ❌ | ❌ | ❌ | ❌ | ❌ |
| Hungarian | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Icelandic | ✔️ | ✔️ | ✔️ | ❌ | ~ |
| Indonesian | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Irish | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Italian | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Kazakh | ❌ | ✔️ | ❌ | ❌ | ❌ |
| Latvian | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Lithuanian | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Malay | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Norwegian | ✔️ | ✔️ | ✔️ | ❌ | ~ |
| Polish | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Portuguese | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Romanian | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Serbian (Cyrillic) | ✔️ | ✔️ | ❌ | ❌ | ❌ |
| Serbian (Latin) | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Slovak | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Slovenian | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Swedish | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Turkish | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| Ukrainian | ~ | ✔️ | ❌ | ❌ | ❌ |
| Vietnamese | ❌ | ❌ | ❌ | ❌ | ❌ |
| Welsh | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |

✔️ = every letter works, no font needed<br>
~ = only one or two letters are missing, see the notes below<br>
❌ = many letters are missing, replace these fonts

These are the game fonts in each column:

| Column | Game fonts to replace |
|---|---|
| Dialogue | `SignalisDialogue_SDF`, `SignalisDialogue_rasterHinted16pt` |
| SignalisFive | `SignalisFive_rasterHinted16` |
| Menus | `DINEngschriftStd-SDF`, `DINEngschriftStd-rasterhinted`, `FuturaStd-Light SDF`, `FUTRFW SDF` |
| Map | `munro_small` |
| Other pixel fonts | `Minimal5rasterHinted16pt`, `SignalisVisitorMonospace_rasterHinted16`, `visitor1-raster_hinted10pt`, `PKMNDP_raster_hinted13pt` |

Good to know:

- Catalan only misses `·` on the map
- Ukrainian only misses `ґ` in the dialogue fonts
- Danish and Norwegian miss `æ` and `ø`, and Icelandic misses `æ`, `ð` and `þ`. In the other pixel fonts, only `Minimal5rasterHinted16pt` misses them
- Languages the game already has, like German and Russian, aren't in the list
- If your language isn't in the list, try it without fonts first. Any letter the game can't show turns into a box

## Adding a font

1. Make a folder called `fonts` next to your language file
2. Put your `.ttf` or `.otf` file in it

```
tr-TR
├── tr-TR.json
└── fonts
    └── MyFont.ttf
```

3. In your language file, write which game font it should replace:

```json
"fonts": {
  "SignalisDialogue_SDF": {
    "file": "MyFont.ttf"
  },
  "SignalisFive_rasterHinted16": {
    "file": "MyPixelFont.ttf",
    "size": 16
  }
}
```

4. Press F5 in the game, or restart it

`size` is how big the letters are drawn. You can leave it out, and the size of the game's font is used. Make it smaller if the text gets cut off.

If your font is missing a letter, the game's own font is used for it.

## Game fonts

**Smooth fonts**

| Name | Size |
|---|---|
| `SignalisDialogue_SDF` | 69 |
| `DINEngschriftStd-SDF` | 49 |
| `FUTRFW SDF` | 41 |
| `FuturaStd-Light SDF` | 42 |
| `ARIAL SDF` | 85 |
| `LiberationSans SDF` | 86 |

**Pixel fonts**

| Name | Size |
|---|---|
| `SignalisFive_rasterHinted16` | 16 |
| `SignalisDialogue_rasterHinted16pt` | 16 |
| `SignalisVisitorMonospace_rasterHinted16` | 16 |
| `Minimal5rasterHinted16pt` | 16 |
| `PKMNDP_raster_hinted13pt` | 13 |
| `munro_small` (the map) | 10 |
| `visitor1-raster_hinted10pt` | 10 |
| `DINEngschriftStd-rasterhinted` | 53 |

Replace pixel fonts with pixel fonts. They only look right at the size they were made for, so check the page you downloaded the font from.

## Good to know

- Languages written from right to left and languages with joined letters, like Arabic, aren't supported
- Only share fonts you're allowed to share. Fonts with the Open Font License are fine, and you can find a lot of them on [Google Fonts](https://fonts.google.com/)
