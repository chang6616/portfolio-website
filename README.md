# Chun-Han Chang — Portfolio

Personal portfolio of Chun-Han Chang, M.S. in Business Analytics student at the Gies College of Business, University of Illinois Urbana-Champaign. It collects projects in data analytics, business process automation, and education technology.

**Live site:** https://chang6616.github.io/portfolio-website/

## What's on the site

- **Home:** hero, a row of monthly "Life at UIUC" collages, About, a numbered list of eight projects, and Contact (email and LinkedIn)
- **Eight project pages** under `projects/`, each with a summary, a facts box (context, date, role, tools), the problem, what I did, results, what I learned, and links:
  1. Detecting Stress in Reddit Posts: LIWC vs. Full-Text Models
  2. Career Trade-off Data Warehouse
  3. College-Town Home Sales Explorer
  4. Sign Talker: AI Sign Language Learning Platform and Pilot Study
  5. Introducing Scrum to an IP Team
  6. Automating a Monthly Patent Review Workbook with VBA
  7. The Lost Flying Stone: A Story-Based Drone Workshop
  8. Sign Language Performance Club

## How it's built

- Plain HTML, CSS, and JavaScript, with no build step or framework
- One shared stylesheet (`css/site.css`) and one shared script (`js/site.js`: mobile menu, header, and the "Top" button)
- Works from 360px phones to desktops; tables scroll inside their own box on small screens
- Self-hosted fonts in `fonts/` (Mrs Saint Delafield, Instrument Serif, Inter), all under the SIL Open Font License 1.1; license files are included
- Images in `assets/`
- Hosted on GitHub Pages from the `main` branch
- Built with a coding agent (Claude Code on the web, Opus 5.5) over several rounds; every session is recorded in [AGENT_LOG.md](AGENT_LOG.md)

## Design rounds

1. First version: clean layout with one accent color
2. Design round 1: editorial style, inspired by hardholy.com (found on siteinspire.com)
3. Design round 2: full-color photos, baby-blue accents, numbered work list, and split project pages with a sticky main image (layout inspired by hardholy.com)
4. Home hero simplified to a row of monthly life collages (photo layout inspired by fume-studio.com, found on siteinspire.com)

## Credits

- Team projects name the team and state which part was mine on each project page
- Data sources are cited on the project pages (for example, the Dreaddit dataset by Turcan and McKeown, 2019)
- Use of AI tools is disclosed on the project pages where they were used

## Project structure

```
index.html        Home page
projects/         One page per work item
css/site.css      Shared styles for every page
js/site.js        Shared script (menu, header, Top button)
assets/           Photos, charts, slides, and other project media
fonts/            Self-hosted fonts and their licenses
AGENT_LOG.md      Record of coding agent sessions
```
