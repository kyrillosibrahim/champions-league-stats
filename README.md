# Goal Pulse ⚽

A multi-page football stats dashboard showing live standings, top scorers and match results for major competitions.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=flat-square&logo=bootstrap&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=flat-square&logo=axios&logoColor=white)

## Features ✨

- Four competition pages: UEFA Champions League, La Liga, Premier League and World Cup.
- League tables with position, crest, played games, goals for/against, goal difference, points and W/D/L.
- Top scorers list with nationality, team and goals (penalties in brackets).
- Matches grouped by date and stage.
- Navigation bar between competitions, loading indicator and a scroll-to-top button.
- Data fetched live from the [football-data.org](https://www.football-data.org/) v4 API.

## Tech Stack

- HTML5, CSS3, vanilla JavaScript
- Bootstrap and Font Awesome (bundled locally)
- Axios (loaded from CDN)

## Getting Started 🚀

1. Clone the repository and open the folder.
2. Add your API token (see Configuration).
3. Open `index.html` in your browser.

## Configuration

Get a free API token from [football-data.org](https://www.football-data.org/client/register), then replace the placeholder `YOUR_FOOTBALL_DATA_TOKEN` with it in each of these files:

- `js/main.js`
- `LaLiga/js/main.js`
- `Primieer-Liga/js/main.js`
- `World_Cup/js/main.js`

```js
const token = "YOUR_FOOTBALL_DATA_TOKEN";
```

Notes:

- The token is sent from the browser, so do not publish a personal or paid token. Use a free-tier key.
- The match requests use fixed date ranges (e.g. `dateFrom`/`dateTo`) inside each `main.js`; adjust them for the season you want.
- The navigation currently redirects with absolute `file:///` paths in each `main.js` and `index.html`; update them to your local path (or relative links) for the competition switcher to work.

## Project Structure

```
champions-league-stats/
├── index.html          # Champions League
├── css/  js/  images/  webfonts/
├── LaLiga/             # La Liga page
├── Primieer-Liga/      # Premier League page
└── World_Cup/          # World Cup page
```

## Author

**Kyrillos Ibrahim** — Front-End Developer

- GitHub: [@kyrillosibrahim](https://github.com/kyrillosibrahim)
- LinkedIn: [Kyrillos Ibrahim](https://www.linkedin.com/in/kyrillos-ibrahim-259217255/)
