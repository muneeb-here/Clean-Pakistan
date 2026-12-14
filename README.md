# Clean Pakistan

Clean Pakistan is a free, browser-only academic prototype for a municipal issue
reporting portal. It is designed for a class presentation and is **not** an
official government service.

## Live app

After GitHub Pages is enabled from the `gh-pages` branch, the class can open:

**https://muneeb-here.github.io/Clean-Pakistan/**

The app stores demo changes in the browser's local storage. It does not send
real reports to any server.

## Presentation modules

Use these as **presentation responsibilities**, not as a claim that each person
independently wrote the code. The project is AI-assisted and should be explained
honestly.

| Student name | Module | What to demonstrate |
| --- | --- | --- |
| Student 1 | Citizen reporting | Submit a complaint, add an image, pin a location and open "My reports" |
| Student 2 | Dispatcher review | Select a complaint, review a duplicate candidate, set priority and assign a department |
| Student 3 | Officer and public services | Mark work complete, open the public map/notices and explain analytics |

Replace `Student 1`, `Student 2` and `Student 3` with the actual team member
names before the presentation.

## Run locally

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Demo flow

1. Open the app and leave the role on **Citizen**.
2. Choose a category, write a short description, add a nearby address and click
   the map to place a pin.
3. Submit the complaint. Open **My reports** to show the status timeline.
4. Switch to **Dispatcher**.
5. Select a complaint, choose a priority and department, then assign it.
6. Switch to **Officer / Public**.
7. Open **Work**, mark a complaint complete and show the updated status.
8. Open **Public** for the map and notices, then **Analytics** for the chart.

## Project structure

```text
src/
  components/MapView.tsx
  modules/
    citizen/CitizenModule.tsx
    dispatcher/DispatcherModule.tsx
    officer/OfficerModule.tsx
  App.tsx
  data.ts
  styles.css
```

## Important limitations

- This is a static prototype; authentication and server authorization are not
  implemented.
- Data is stored only in the current browser.
- Uploaded images are previewed locally and are not uploaded to a server.
- The public map uses OpenStreetMap tiles and requires internet access.
- The app uses fictional seed data and must not be presented as a real
  government complaint channel.

## Free deployment

The repository includes a `gh-pages` branch containing the production build.
In the repository's GitHub Pages settings, choose:

- Source: **Deploy from a branch**
- Branch: **gh-pages**
- Folder: **/(root)**

Save the settings and wait one or two minutes for the URL to become available.
