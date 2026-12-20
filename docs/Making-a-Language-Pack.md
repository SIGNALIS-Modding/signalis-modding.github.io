# Making a Language Pack

This page takes you from nothing to seeing your own language in the game. You don't need to know how to code.

## Before you start

- Install SignaLIS and launch the game once to check that it works
- Get a text editor. [Visual Studio Code](https://code.visualstudio.com/) is a good one, because it underlines mistakes in the file
- Pick a short name for your language, like `tr-TR` for Turkish or `pl-PL` for Polish. This guide uses `tr-TR`

## 1. Copy the English folder

Open your SIGNALIS folder and go to `UserData/SignaLIS`. Copy the `en-US` folder, then rename the copy **and** the file inside it:

```
UserData
└── SignaLIS
    ├── en-US
    │   └── en-US.json
    └── tr-TR
        └── tr-TR.json
```

The folder and the file must have the same name, or the mod won't find your language.

Don't translate the `en-US` file itself. It's only there to be copied.

## 2. Name your language

Open `tr-TR.json` and change the top part to your own language. Here's how it looks for Turkish:

```json
"metadata": {
  "langName": "tr-TR",
  "langAuthor": "your name",
  "langVersion": "1.0.0",
  "langDisplayName": "Türkçe",
  "minimumModVersion": "0.1.0",
  "fonts": {}
},
"language": {
  "language_code": "tr-TR",
  "language_identifier": "Türkçe",
  "language_name": "Türkçe"
},
```

What to write in each one:

| Line | What to write | Turkish example |
|---|---|---|
| `langName` | The short name of your language. Use the same name as your folder. If it still says `en-US`, your language won't show up | `tr-TR` |
| `langAuthor` | Your name, or the names of everyone who worked on it | `achelia` |
| `langVersion` | The version of your translation. Make it bigger each time you share an update | `1.0.0` |
| `langDisplayName` | The name of your language, written in your language | `Türkçe` |
| `minimumModVersion` | Leave it as it is | `0.1.0` |
| `fonts` | Leave it empty unless you need fonts, see [Custom Fonts](Custom-Fonts.md) | `{}` |
| `language_code` | The same as `langName` | `tr-TR` |
| `language_identifier` | The same as `langDisplayName` | `Türkçe` |
| `language_name` | The name players see in the game's language setting. Usually the same as `langDisplayName` | `Türkçe` |

Write the name of your language the way people who speak it write it, like `Polski` for Polish or `Português` for Portuguese, not the English name.

## 3. Translate something

Each line has a name on the left and the text on the right. **Only change the text on the right:**

```json
"mainMenu_play": "Begin",
```

```json
"mainMenu_play": "Başla",
```

Start with a few lines from `mainMenu`, so you can quickly see if it works.

## 4. Try it in the game

1. Save the file
2. Start the game
3. Go to the settings and change the language to yours

If the game is already open, press **F5** to load your changes without restarting. Text that's already on screen, like an open document, may only change after you close and open it again.

If your language isn't there, check out [Common Problems](Common-Problems.md).

## 5. Keep going

Read [The Language File](The-Language-File.md) before you translate the rest. It explains what the sections are and which parts you shouldn't touch.

You don't have to finish everything at once. If you want a line to stay in English for now, set it to `null` without quotes:

```json
"mainMenu_credits": null,
```

When you're done, see [Sharing Your Language Pack](Sharing-Your-Language-Pack.md).
