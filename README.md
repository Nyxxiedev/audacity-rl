# Audacity — Rocket League

Single-page site for **Audacity**, a Rocket League collective. Built for information, Discord
growth, and recruitment.

## Run it

No build step. Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8080
# then visit http://localhost:8080
```

## Stack

Plain HTML, CSS, and vanilla JS. Fonts from Google Fonts (Anton + Inter). The only asset is the
club emblem at `assets/audacity-badge.webp`.

## Before going live

- Replace `https://discord.gg/YOUR-INVITE` in `index.html` (two places) with the real invite.
- Swap the placeholder roster (Vex, Nyx, Kaze, Rook) and stats for real values.
- Point the media cards at real YouTube / Twitch / TikTok links.
- Wire the application form to Discord, Formspree, or a backend. It currently only shows a demo toast.
- Replace the footer social links (`href="#"`) with real profiles.

## Sections

Hero → ticker → about → roster → stats → media → join (Discord + application) → footer.
