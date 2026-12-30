# Hero Timer

Workout timer (For Time, AMRAP, EMOM and Tabata) with 254 CrossFit Hero WODs, plus history and personal records for each one.

Runs on Android, iOS and the web. Built with React Native, Expo SDK 58, Expo Router and TypeScript. Data stays on the device: no login, no server.

## Getting started

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `w` to open the web version.

## Scripts

| Command             | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm run web`       | Runs the web version in development           |
| `npm run build:web` | Exports the web version to `dist/`            |
| `npm test`          | Tests workout data, timer, records and backup |
| `npm run lint`      | Runs ESLint with the Expo config              |
| `npm run typecheck` | Checks types                                  |
| `npm run format`    | Formats the code with Prettier                |

`dist/` is a single-page app: configure the host to serve `index.html` for unknown paths.

## Store builds

```bash
npx eas-cli@latest build --platform all
```

The app identifier is `dev.julianosirtori.herotimer`, set in `app.json`. It cannot be changed after the first store release.

## Project structure

| Folder           | Responsibility                                          |
| ---------------- | ------------------------------------------------------- |
| `src/app`        | Routes and screens (Expo Router)                        |
| `src/components` | Reusable UI                                             |
| `src/hooks`      | React hooks, including the running timer                |
| `src/domain`     | Business rules as pure functions: timer, records, dates |
| `src/data`       | Hero workouts and their parser                          |
| `src/services`   | Device access: sounds, haptics and backup files         |
| `src/state`      | Persisted app state and dialogs                         |
| `src/i18n`       | User-facing strings (pt-BR)                             |

## Editing workouts

Workouts live in `src/data/heroWorkoutsSource.ts`, one per line, with the format documented at the top. The equipment filter and the easier versions are derived from that text, in `equipment.ts` and `scaling.ts`: check both when adding a movement.

Hero ids are derived from names, so renaming a hero detaches the results already saved for it.

## Workout sources

- Workouts and movements: crossfit.com/heroes
- Loads: forgetheflow.com and fitnesshq.com. Sources disagree on some kettlebells; Hansen, Arnie and Lumberjack 20 use 2 pood.

Heroes without a published load in those sources show only the movement.

## License

[MIT](LICENSE). This project is not affiliated with or endorsed by CrossFit, LLC.
