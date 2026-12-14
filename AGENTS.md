# AGENTS.md

## Scaffolding follows react-native-fs

The project scaffolding (root tooling configs and devDependencies, Yarn and Node versions, the example app's React Native template files) follows [`@dr.pogodin/react-native-fs`](https://github.com/birdofpreyru/react-native-fs). For each React Native version, react-native-fs resets its scaffolding with `create-react-native-library` (commits titled "Scaffolding reset"), usually followed by "iOS updates" / "Misc updates" commits up to the next release tag.

Currently synced to: **react-native-fs `bca99db`** (v2.38.2, React Native 0.85).

### When upgrading React Native

1. Find the react-native-fs release whose example app uses the new React Native version. Take the whole range from the commit above to that release (the reset plus its follow-up commits).
2. Diff only the scaffolding files:

   ```sh
   git clone https://github.com/birdofpreyru/react-native-fs.git && cd react-native-fs
   git log --oneline bca99db..<target>
   git diff bca99db..<target> -- . ':!src' ':!ios' ':!android/src' ':!windows' \
     ':!example/src' ':!yarn.lock' ':!*/*/Podfile.lock' ':!.yarn/releases' ':!.README' ':!CHANGELOG.md'
   ```

   If react-native-fs has no scaffolding reset for a version, use the React Native Upgrade Helper diff for the example app instead.

3. Port the changes as one commit per concern (a Yarn bump, a Node bump, one group of related dependencies, one config file), keeping the deliberate differences listed below.
4. Before every commit, verify:
   - `yarn install --immutable`, `yarn lint` (output unchanged from before the change unless the commit intends otherwise), `yarn typescript`, `yarn test`
   - `yarn prepare` (bob build), then diff `lib/` against the previous build. Every difference must be explained by the commit.
   - For changes affecting the example app: release bundles for both platforms and both entry points (`index.js` and the share extension's `index.share.js`), iOS simulator and Android debug builds, and a manual smoke test: share text and an image from another app into the example app on iOS (share extension) and Android.

   If a check fails, fix it within that commit or stop and ask. A tooling bump that forces a code change (for example, a prettier reformat) goes into its own commit before the bump.

5. Update the reference commit above in the same PR.

### Deliberate differences from react-native-fs

- Plain native module (no TurboModule codegen, no `codegenConfig`); bob builds only the `module` and `typescript` targets.
- No Windows target, so none of the react-native-windows parts of the example's Metro, Babel and `react-native.config.js` setup.
- CI is `.github/workflows/ci.yml`, adapted from `vision-camera-plugin-inatvision`: lint and typecheck, Jest, and the bob build, on pull requests to `master` and pushes to it. `yarn check` runs the first three locally. No pre-commit hooks.
- `.prettierrc.js` has no `arrowParens: 'avoid'`.
- The example app keeps its own devDependency list (only versions are aligned). The root keeps Jest unit tests, release-it, pod-install and the `start`/`ios`/`android`/`pods` scripts. The typecheck script is `typescript` and `test` runs Jest.
- `react-native-builder-bob` and `react-native-monorepo-config` are root devDependencies only.
- No `del-cli` and no `clean` script.
- `tsconfig.json` extends `@react-native/typescript-config` instead of inlining the options.

### Notes

- Keep `eslint-plugin-ft-flow` as a root devDependency even though nothing uses Flow. `@react-native/eslint-config` references it, and the root ESLint config resolves plugins from the root `node_modules`. Without the explicit dependency, lint only works while Yarn happens to hoist it there.
