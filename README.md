# Star Catcher (starter template)

A tiny browser game you can register and publish as it is, then change into your own game.
It is plain HTML and JavaScript with no build step: `index.html` and `game.js` are the whole game.

## From this template to a published game

1. Click **Use this template** on GitHub to make your own copy. Keep the new repository **public**, and write a short description in its **About** box (the gear icon next to About on the repository page). The platform uses it as your game's description when you register; you can change it later on the game page.
2. `LICENSE` is CC0 1.0: the template is in the public domain, so you can use it in any way without credit. Keep it, or replace it with another license from the allowed list for your own game (see the Licenses page of the platform's docs).
3. Change the game. If you use an AI coding tool, it reads `CLAUDE.md` or `AGENTS.md` in this folder.
4. Write how you made it in `RECIPE.md`: the tools, the models and the prompts you used. Put a cover image, and a short preview video if you like, in `media/`.
5. Commit and push.
6. On the platform, open the register page from the header (**Plug it in** in the header; on a phone, it is in the menu), paste your repository URL, keep the served folder as `/`, and press **Run diagnostics**. When the check passes, tick the box that confirms you have the right to publish the code and assets under the license, then press **Power on** to register.
7. Deploy a version: pick the branch, write one line about what changed, check the recipe field (your first deploy fills it with `RECIPE.md` once you have changed the file), add a cover image (**From repository** lists the files in `media/` first), and choose the tags (device, one or two genres, Multiplayer if people play together). When you deploy a later version, the recipe field starts with your last version's recipe; update it, or press **Load from RECIPE.md**, if this version's prompts changed.

## Rules this template already follows

- The served folder (here, the repository root) has `index.html`.
- Everything is static files. Nothing runs on a server.
- It uses no threads, so it works in the platform's player.

The limits (size, file count, versions kept playable) are on the **Project setup** page of the platform's docs.
They can change; that page always has the current values.
