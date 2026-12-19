# Field Notes · Arsalan Khan

[Audio budget planner](docs/audio.mdx) · [Worked example and source](docs/method.md) · [React component](Planner.jsx) · [Calculation](static/audio.mjs)

This Docusaurus site translates an NVIDIA research finding into a practical decision for developers processing interviews. It also includes a separate publishing simulation.

## Ember Field Guide


A Docusaurus documentation sample by Arsalan A. Khan. Edit a ferry notice, publish a correction and compare the two revisions. This branch contains the standalone guide. The upstream Docusaurus framework remains on main.

[Start with the walkthrough](docs/start.mdx) · [Data reference](docs/contract.md) · [Design decisions](docs/design.md)

## Run locally

Use Node 22 and npm on the ember-guide branch.

```sh
npm test
npm install
npm start
```

Open the printed local URL under /docusaurus/. Run `npm run build` to check links and generate the static site in build/. To try just the editor without installing dependencies, run `python3 -m http.server 8080 --directory static` and open http://localhost:8080/bulletin.html.

The example uses fictional schedules and in-memory state. It does not connect to a CMS.