# Star Catcher (starter template)

A tiny browser game you can register and publish as it is, then change into your own game.
It is plain HTML and JavaScript with no build step: `game/index.html` and `game/game.js` are the whole game.

## What is where

- `game/`: the game. Only this folder is deployed, so keep only the files the game loads in it.
- `media/`: your cover image and preview video. Not deployed with the game.
- `RECIPE.md`, `LICENSE`, `CLAUDE.md`, `AGENTS.md`: about the game and how it was made. Not deployed with the game.

## From this template to a published game

1. Click **Use this template** on GitHub to make your own copy. Keep the new repository **public**, and write a short description in its **About** box (the gear icon next to About on the repository page). The platform uses it as your game's description when you register; you can change it later on the game page. Keep it public after you register too: if it is deleted or made private, the game keeps running, but no one can fork it and you can't deploy new versions until it is public again.
2. `LICENSE` is CC0 1.0: the template is in the public domain, so you can use it in any way without credit. Keep it, or replace it with another license from the allowed list for your own game (see the Licenses page of the platform's docs).
3. Change the game in `game/`. If you use an AI coding tool, it reads `CLAUDE.md` or `AGENTS.md` in this folder.
4. Write how you made it in `RECIPE.md`: the tools, the models and the prompts you used. The game's page draws it as Markdown, like a README on GitHub (headings, lists, checklists, tables, code blocks, links). Images show as links, only `http` and `https` links work, and HTML tags show as plain text. Very long recipes, very wide tables, or paragraphs with a great deal of bold or italic show as plain text, so leave blank lines between long runs of lines. Put a cover image, and a short preview video if you like, in `media/`: deploys use them when they change. When someone shares your game's link, the preview shows your cover.
5. Commit and push.
6. On the platform, open **Plug in a game** from the header menu (☰) and pick your repository from the list. The page finds `game/` as the served folder and runs the diagnostics. If your repository is not listed (for example, an organization repository), click **Not listed? Enter a URL**. When the check passes, tick the box that confirms you have the right to publish the code and assets under the license, then press **Power on** to register.
7. Deploy a version: pick the branch, write one line about what changed, check the recipe field (a deploy fills it with `RECIPE.md` when the file has changed since your last deploy), check the cover image and preview video (filled from `media/` on your first deploy and when those files change), and choose the tags (device, one or two genres, Multiplayer if people play together). Update `RECIPE.md` when your prompts change; **Use last version's recipe** next to the field switches back to your last version's recipe. The player on the game's page is 4:3 on wide screens, 9:16 on tall narrow screens and 16:9 on wide phone screens, and it goes fullscreen when someone presses play. Make the game fill its window and handle resizing so it fits any shape. Mobile friendly games also pick a screen orientation (Any, Portrait or Landscape): on a phone, fullscreen play turns to it, and on iPhones the game is drawn turned until the phone is turned. Pick **Mobile friendly** only if the game really plays by touch on a small screen: phones and tablets list only Mobile friendly games by default, and games tagged wrongly can be taken down.

## Rules this template already follows

- The served folder (here, `game/`) has `index.html`, and holds only what the game loads.
- Everything is static files. Nothing runs on a server.
- Only file types a browser game uses are published (the list is under **Project setup → File types** in the platform's docs). Other files in `game/`, such as programs, scripts and archives (`.exe`, `.sh`, `.py`, `.zip`) and names starting with a dot, are skipped, and the deploy result names a few of them.
- It uses no threads, so it works in the platform's player.

The limits (size, file count, versions kept playable) are on the **Project setup** page of the platform's docs.
They can change; that page always has the current values.
