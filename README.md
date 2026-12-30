# Hero Timer

Workout timer (For Time, AMRAP, EMOM and Tabata) with 254 CrossFit Hero WODs, plus history and personal records for each one. Heroes can be filtered by the equipment available and scaled to two easier levels.

Runs on Android, iOS and the web. Built with React Native, Expo SDK 58, Expo Router and TypeScript. Data stays on the device: no login, no server. The interface is available in Portuguese and English.

## Getting started

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `w` to open the web version.

## Scripts

| Command             | What it does                                                |
| ------------------- | ----------------------------------------------------------- |
| `npm run web`       | Runs the web version in development                         |
| `npm run build:web` | Exports the web version to `dist/`                          |
| `npm test`          | Tests workout data, translations, timer, records and backup |
| `npm run lint`      | Runs ESLint with the Expo config                            |
| `npm run typecheck` | Checks types                                                |
| `npm run format`    | Formats the code with Prettier                              |

GitHub Actions runs formatting, lint, types and tests on every push to `main` and pull request.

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
| `src/data`       | Hero workouts, equipment, filters and scaled levels     |
| `src/services`   | Device access: sounds, haptics and backup files         |
| `src/state`      | Persisted app state and dialogs                         |
| `src/i18n`       | User-facing strings and workout translation (pt-BR, en) |

## Editing workouts

Workouts live in `src/data/heroWorkoutsSource.ts`, in English, one per line, with the format documented at the top. Three things are derived from that text, so check them when adding a movement:

- the equipment filter, in `src/data/equipment.ts`
- the easier levels, in `src/data/scaling.ts`
- the Portuguese translation, in `src/i18n/workoutText.ts`

## Adding a language

1. Add its code to `Language` and its strings to `TRANSLATIONS`, in `src/i18n/translations.ts`. TypeScript reports any missing string.
2. Add its rules to `src/i18n/workoutText.ts`, which currently only knows Portuguese.
3. Add it to the options in `src/app/(tabs)/settings.tsx`.

Hero ids are derived from names, so renaming a hero detaches the results already saved for it.

## Workout sources

- Workouts and movements: crossfit.com/heroes
- Loads: forgetheflow.com and fitnesshq.com. Sources disagree on some kettlebells; Hansen, Arnie and Lumberjack 20 use 2 pood.

Heroes without a published load in those sources show only the movement.

## License

[MIT](LICENSE). This project is not affiliated with or endorsed by CrossFit, LLC.
