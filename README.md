# Yaseen Selemani's portfolio

**Live: [yaseen-selemani.pages.dev](https://yaseen-selemani.pages.dev)**

A one-screen portfolio where a patch panel is the menu. Plug the cable into a port and the screen below changes: Start, Experience, Projects, Skills, Certificates or Contact.

![The start screen: a patch panel with a blue cable plugged into Start](site/og.png)

## How it works

- **No endless scroll.** On a computer every section fits one screen. On a phone the longer sections need a short scroll.
- **Every section and project has its own link**, such as [`#projects/transnet-ransomware-research`](https://yaseen-selemani.pages.dev/#projects/transnet-ransomware-research), and the back button works.
- **Keyboard:** the ports are real tabs. Use the left and right arrow keys to move between them.
- **JavaScript off:** all the sections and projects show one after another.

## Files

Plain HTML, CSS and JavaScript. No framework and no build step.

| File | What it holds |
|---|---|
| `site/index.html` | All the text and links |
| `site/style.css` | The design |
| `site/app.js` | The cable, the ports, project filters and links |

## Run it

```bash
python -m http.server --directory site
```

Then open http://localhost:8000. It is hosted on Cloudflare Pages:

```bash
npx wrangler pages deploy site --project-name yaseen-selemani --branch main
```

The first version, a scrolling "traceroute" with a 3D globe, is kept under the tag [`v1-traceroute`](https://github.com/yaseenselemane/yaseen-portfolio/tree/v1-traceroute).
