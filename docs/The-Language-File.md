# The Language File

## Sections

The file is split into sections, so similar texts are together.

| Section | What's in it |
|---|---|
| `metadata` | Info about your language pack |
| `language` | The name of your language |
| `mainMenu`, `pauseMenu`, `saveMenu` | Menus |
| `options`, `optionHints` | Settings and their descriptions |
| `controls`, `system`, `prompts` | Buttons, controller messages and questions like "Pick up?" |
| `inventory`, `items` | Inventory messages, item names and descriptions |
| `manual` | The instruction manual |
| `characters` | Character names |
| `areas`, `rooms`, `saveRooms` | Place names |
| `map` | Room names on the map |
| `cutscenes` | Screens and buttons, like the boot screen |
| `dialogue` | Conversations and cutscene lines |
| `documents` | Notes, books and other things you can read |
| `penrose`, `reeducation`, `detention`, `medical`, `residential`, `excavation`, `nowhere`, `memory`, `corrupted`, `rotfront`, `ending` | What Elster says when she looks at things, split by area |
| `results`, `gameOver` | The results and death screens |
| `pictures` | Text that's part of the game's pictures, like the airlock screens |
| `misc` | Everything else |

`dialogue` follows the story, so lines that come after each other in the game are next to each other in the file.

## Parts you shouldn't change

Some texts have special parts in them. Keep them exactly as they are and only translate the words around them.

| Part | Example | What it is |
|---|---|---|
| Tags | `<style=red>`, `</style>`, `<title>`, `<color=#00AEEA>` | Colours, titles and other styles |
| Page breaks | `<page>` | Starts a new page in a document |
| Numbers in curly brackets | `{0}`, `{0:00}` | The game puts a button, number or name here |
| `<s0>`, `<s1>`, `<s2>` | `Picked up <s0>.` | The game puts something like an item name here |
| Speaker names | `[Elster]`, `[Isa]` | Who is talking. Keep them in English |
| `\n` | `First line\nSecond line` | A new line |
| `§` and `^` | `It's locked.§It requires a key.` | Signs the game uses |

You can move them to where they fit in your language:

```json
"prompts_pickupMessage": "Picked up <style=red><s0></style>.",
```

```json
"prompts_pickupMessage": "<style=red><s0></style> alındı.",
```

## Text that doesn't fit

If a word gets cut off, put `<cspace>` in front of it to move the letters closer together. The main menu buttons need this the most, because their letters are very far apart:

```json
"mainMenu_credits": "<cspace=-0.2em>YAPIMCILAR",
```

`-0.2em` closes the gap a little and `-1em` closes most of it. Start small and press F5 in the game to see how it looks.

## Quotes

If you want to use `"` inside a text, put a `\` before it. Without it, the file breaks:

```json
"example": "Bana \"merhaba\" dedi."
```

## Things to look out for

- **Short item names:** names ending in `_shortName` fit about 14 letters. Longer ones go over the item's picture
- **Map names:** a word fits about 10 letters. You can split a longer one with `-\n`
- **Cutscene texts:** some have a lot of spaces and line breaks. They put the words in the right place on the screen, so try to keep a similar shape
- **Documents with text going down:** a few documents, like `documents_nowhere_holes`, are written from top to bottom. Each column is one word
- **Codes and numbers:** some are used in puzzles, so don't change them
- **Names:** pick one translation for each name or term and use it everywhere

## After an update

If a new version of SignaLIS has new texts, the mod adds them to your file as `null` when you start the game. Search your file for `null` to find what's left to translate. The texts you already translated stay the same.

## What can't be translated

Some texts are part of the game's pictures. The ones in the `pictures` section can be translated, but SignaLIS can't change the rest yet, like the signs on doors.
