# @jchptf/minesweeper-contract

The request and reply shapes exchanged by the minesweeper game server
(cruise-interview, NestJS) and its web client (cruise-frontend, Angular).
Both apps install this package instead of keeping their own copies.

- The server's validated DTO classes `implements` these interfaces, so when the
  contract and a class disagree, the server stops compiling.
- The client uses the interfaces to type what HttpClient returns, and the two
  enums at runtime.

## What belongs here

Only interfaces and enums: no classes, decorators or dependencies. Validation
rules belong to the server and are noted here only as doc comments.

The build uses **TypeScript 3.1.8**, the client's compiler, so the generated
`.d.ts` files are always readable by the client. Upgrade it only together with
the client's TypeScript. The output is ES5 CommonJS because Angular 7's build
does not transpile `node_modules`.

## Using it

There is no registry. Releases are git tags, and each app depends on a tag range:

    "@jchptf/minesweeper-contract": "github:jheinnic/minesweeper-contract#semver:^0.1.0"

At install time npm and yarn clone the tagged commit, run `prepare` (which
builds `dist/`), and record the commit in the lockfile.

## Versions

A version number describes compatibility on the wire, between a deployed client
and a deployed server:

- **Breaking**: renaming or removing a field, changing a field's type, making a
  request field required, or changing an enum's members.
- **Compatible**: adding a reply field, adding an optional request field, or
  adding shapes for a new endpoint.
- **Docs only**: comments, README.

While the version is 0.x, npm treats every 0.MINOR step as breaking
(`^0.1.0` never takes 0.2.0). So: breaking change = next 0.MINOR, anything
else = next PATCH. Move to 1.0.0 once the API settles.

To make a breaking change between apps that deploy separately: add the new
field alongside the old one in a compatible release, move the client to it,
then remove the old field in a breaking release.

## Releasing

    npm version patch|minor|major   # bumps package.json, commits, tags vX.Y.Z (needs a clean tree)
    git push --follow-tags

Add an entry to CHANGELOG.md first. Never move or delete a released tag: the
apps' lockfiles record its commit. Then, in each app:

    npm install "github:jheinnic/minesweeper-contract#semver:^X.Y.Z"   # client
    yarn add "github:jheinnic/minesweeper-contract#semver:^X.Y.Z"      # server

Fix whatever the compiler reports, then commit.

## Unfinished changes

Rebuild on every save with `npm run watch` here, and link an app to this
working copy. Links change neither `package.json` nor the lockfile, and plain
installs keep them, so undo them before building or committing anything you
intend to keep.

| App | Link | Undo |
|---|---|---|
| client (npm) | `npm install --no-save ../minesweeper-contract` | `rm node_modules/@jchptf/minesweeper-contract && npm install` |
| server (yarn) | `yarn link` here, then `yarn link @jchptf/minesweeper-contract` there | `yarn unlink @jchptf/minesweeper-contract && yarn install --check-files` |

To share unfinished work or keep it on an app's feature branch, point that
branch at either of these:

- a contract branch, `#feature/x`. The lockfile keeps the commit from install
  time. Pick up later commits with `npm install <spec>` or
  `yarn upgrade @jchptf/minesweeper-contract`.
- a prerelease tag, such as `v0.2.0-alpha.1` used as `#semver:^0.2.0-alpha.1`.
  It never changes, and normal ranges such as `^0.1.0` never select it.

An app's main branch should only ever name a released range.
