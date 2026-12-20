# Common Problems

If something doesn't work, look at the log first. It's in your SIGNALIS folder, at `MelonLoader/Latest.log`. If the mod works, you'll see this line:

```
SignaLIS loaded successfully.
```

## The mod doesn't load

- Make sure you have MelonLoader **0.5.7**. Other versions won't work
- `SignaLIS.dll` has to be right inside the `Mods` folder. MelonLoader doesn't look in folders inside it

## My language isn't in the settings

- The folder and the file need the same name, like `tr-TR/tr-TR.json`
- `langName` in your file can't be `en-US`
- Make sure the file isn't actually called `tr-TR.json.txt`. Windows hides the last part by default
- Press F5 in the game, or restart it
- Look for `Could not read` in the log. If it's there, your file has a mistake in it

## The log says "Could not read"

There's a typo somewhere in your file. The log tells you the line:

```
Could not read tr-TR.json: After parsing a value an unexpected character was encountered: ". Path 'mainMenu.mainMenu_play', line 18, position 5.
```

Check that line and the one above it. It's usually one of these:

- A missing `,` at the end of the line above
- A `"` inside the text without a `\` before it
- A missing `"` at the start or end of the text

## Some texts are still in English

- Search for the English text in your file. It might not be translated yet, or it might be `null`
- If it isn't in the file at all, it might be part of a picture. Only the ones in the `pictures` section can be translated for now

## Some letters are missing or look wrong

The game's font doesn't have those letters. You can add your own font, see [Custom Fonts](Custom-Fonts.md).

## The log says "Could not use the font"

The reason is at the end of the line:

- `is missing`: the font isn't in your `fonts` folder, or its name is different in your language file
- `not a .ttf or .otf font`: the file is broken or a different type
- `the letters do not fit, use a smaller size`: make `size` smaller

## Still stuck?

Join the [SIGNALIS Modding](https://discord.gg/Jrx63fxccJ) Discord server or add me on Discord. My username is **ms.achelia**. Send your `Latest.log` and your language file too, it makes it a lot easier to help.
