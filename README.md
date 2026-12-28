<p align="center">
  <a href="http://heeon-macbookair.tail19d071.ts.net:3100/"><img src=".github/forkomos.png" alt="Forkomos: Prompt it. Play it. Fork it." width="720" /></a>
</p>

<h1 align="center">Forkomos starter template</h1>

<p align="center">
  An empty starting point for a browser game you publish on Forkomos.<br />
  <a href="#what-forkomos-is">About Forkomos</a> ·
  <a href="#what-is-in-this-repository">Folders</a> ·
  <a href="#from-this-template-to-a-published-game">Publish a game</a> ·
  <a href="#documentation">Docs</a> ·
  <a href="http://heeon-macbookair.tail19d071.ts.net:3100/">Open Forkomos</a>
</p>

## What Forkomos is

Forkomos is a place to publish browser games made with AI tools, play them, and fork them.

- You register a public GitHub repository and deploy a commit as a version of your game.
- Every game carries a recipe: how to play it and how to make a game like it.
- Anyone can fork a game's repository and publish their own version. The site keeps the link back to the original.

## What this template is

An empty starting point for a game you publish on Forkomos. It holds only the files a game needs to be registered: no example game and no build step. Make your own copy with **Use this template**, build your game in `game/`, and publish it.

## What is in this repository

| Path | What it is for | Deployed with the game |
|---|---|---|
| `game/` | The game. This is the served folder: the platform publishes its files as they are. It must contain `index.html` | Yes |
| `media/` | The cover image and the preview video for your game's page | No |
| `RECIPE.md` | How to play the game and how to make one like it, under four headings: the controls, the tools you used, one prompt and tips. A deploy fills the recipe field with it once you have written something | No |
| `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` | The same instructions for AI coding tools (OpenAI Codex and others, Claude, Gemini). They read their file before they work | No |
| `LICENSE` | GPL-3.0 for this template: anyone who publishes a changed copy of your game shares its source under the same license. Keep it or replace it with a license from the accepted list | No |
| `.gitignore` | Keeps your test copies of the Forkomos scripts out of the repository | No |
| `.github/forkomos.png` | The picture at the top of this README. Delete it when you write your own README | No |

## From this template to a published game

New to GitHub? Start with [GitHub account and tools](http://heeon-macbookair.tail19d071.ts.net:3100/docs/project-setup/github-and-tools).

1. **Copy it.** Click **Use this template** on GitHub, then **Create a new repository**, and [download it to your computer](http://heeon-macbookair.tail19d071.ts.net:3100/docs/project-setup/your-repository). Keep the new repository public, and write a short description in its **About** box: the register page starts with that text as your game's description.
2. **Build the game** in `game/`. If you use an AI coding tool, it reads the instruction file in this folder and follows the platform's rules. If you add images, audio or 3D models made with an AI tool, check that the tool's terms (often your plan) let you publish them under your license, including for commercial use, and give any credit it asks for in your README. If you add a font, sound or image someone else made, its license must let anyone copy, share and change it, including for commercial use. Put its license text next to it inside `game/` (for example `game/fonts/OFL.txt`), not at the top of the repository, or your deploy is refused. List it in your README with its maker, source and license. If it came without a license file, see the Licenses page under [Documentation](#documentation).
3. **Prepare the page.** Put a cover image (and a short preview video if you like) in `media/`, and write `RECIPE.md`.
4. **Push** to GitHub ([Commit and push your changes](http://heeon-macbookair.tail19d071.ts.net:3100/docs/project-setup/commit-and-push)).
5. **Register.** On Forkomos, open **Plug in a game** from the header menu, copy the text there and paste it into your AI tool. It gives you a link to register your game. Or click **Fill it in yourself** and pick your repository. When the check passes, check the title and description, confirm your rights to the code and assets and press **Power on**.
6. **Deploy a version.** Pick the branch, write one line about what changed, check the recipe, the cover and the preview, and choose the tags (device, genres, and a screen orientation for Mobile friendly games).

Keep the repository public after you register. If it is deleted or made private, the game keeps running, but no one can fork it and you cannot deploy new versions until it is public again. You also need admin access to the repository, both to register it and to deploy each version. If someone else's registered repository is transferred to your personal GitHub account, registering it takes over their game with its versions, comments and likes.

## Documentation

The [creator docs on Forkomos](http://heeon-macbookair.tail19d071.ts.net:3100/docs) have the full rules and the current limits.

| Page | What it covers |
|---|---|
| [Project setup](http://heeon-macbookair.tail19d071.ts.net:3100/docs/project-setup) | GitHub account and tools, your own repository, commit and push, the public repository, the served folder, file types, limits, engine games, multiplayer |
| [Publishing](http://heeon-macbookair.tail19d071.ts.net:3100/docs/publishing) | Registering, deploying, the cover and preview, the recipe, prompts for your AI tool, versions, common errors |
| [Licenses](http://heeon-macbookair.tail19d071.ts.net:3100/docs/licenses) | Accepted licenses, choosing one, your rights to the code and assets |
| [Forking](http://heeon-macbookair.tail19d071.ts.net:3100/docs/forking) | From a fork to your own game, credit, keeping the license |

Limits can change. The docs always have the current values.

## License

GPL-3.0. See `LICENSE`. When you write your own README, keep this section unless you change the license.

### Additional permission for the Forkomos scripts

As a special exception to this game's license (for GPL-3.0 and AGPL-3.0, an additional permission under section 7), the copyright holders of this game give you permission to combine it with the Forkomos scripts (sdk/v1.js, sdk/v1-rooms.js and newer versions of them) and to share the combined game, without putting the scripts under this game's license or providing their source code. The scripts have their own terms. This game's license still applies to everything else. If you change the game, you may extend this exception to your version, but you don't have to.
