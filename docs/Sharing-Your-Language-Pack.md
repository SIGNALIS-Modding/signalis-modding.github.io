# Sharing Your Language Pack

## As a zip file

Make a zip file with the same folders as the game, so people can put it straight into their SIGNALIS folder:

```
UserData
└── SignaLIS
    └── tr-TR
        ├── tr-TR.json
        └── fonts
```

You only need the `fonts` folder if you use your own fonts. Don't put `SignaLIS.dll` or the `en-US` folder in it.

## On Thunderstore

Use the same `UserData` folder and add the files Thunderstore asks for next to it: `manifest.json`, `README.md` and `icon.png`.

Add SignaLIS to the dependencies in your `manifest.json`, so people know they need it:

```json
"dependencies": [
    "achelia-SignaLIS-0.1.0"
]
```

Change `0.1.0` to the latest version of SignaLIS.

## Before you share it

- Play with it for a bit and check that texts don't get cut off
- Put your name in `langAuthor`
- Make `langVersion` higher every time you release an update

You can also share it in the [SIGNALIS Modding](https://discord.gg/Jrx63fxccJ) Discord server.
