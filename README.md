# Chun-Han Chang — Portfolio

Personal portfolio of Chun-Han Chang, M.S. in Business Analytics student at the Gies College of Business, University of Illinois Urbana-Champaign. It collects projects in data analytics, business process automation, and education technology.

**Live site:** https://chang6616.github.io/portfolio-website/

## What's on the site

- **About:** education, interests, and a profile photo
- **Work:** eight projects, each getting its own page under `projects/` (cards are marked "Coming soon" until their page is added)
- **Contact:** email and LinkedIn

## How it's built

- Plain HTML, CSS, and JavaScript, with no build step or framework
- One shared stylesheet (`css/site.css`) and one shared script (`js/site.js`) for the mobile menu
- Images in `assets/`; fonts from Google Fonts (Inter and Source Serif 4)
- Hosted on GitHub Pages from the `main` branch
- Built with a coding agent (Claude Code); every session is recorded in [AGENT_LOG.md](AGENT_LOG.md)

## Project structure

```
index.html        Home page: hero, About, Work, Contact
css/site.css      Shared styles for every page
js/site.js        Mobile menu toggle and header behavior
assets/           Photos, charts, slides, and other project media
projects/         One page per work item (added in later sessions)
```

