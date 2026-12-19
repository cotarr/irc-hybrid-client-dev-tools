# Changelog

All notable changes to this project will be documented in this file.

## [v3.0.19](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v3.0.19) 2026-12-19

- Run npm audit fix to clear npm audit warning
- Fix error is test message.

## [v3.0.18](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v3.0.18) 2026-12-05

In response to an npm audit warning, npm package updates were installed using `npm audit` and `npm audit fix`. This resulted in installation of npm package terser@5.51.4. Terser version 5.51.4 introduced changes in the way Gulp with gulp-uglify-es and terser generate minified javascript in the production build image.

This impacts javascript arrow functions where the input parameter to the arrow function is a javascript variable name wrapped in parenthesis. In previous version, the javascript was parsed and regenerated in a manner where the parenthesis were re-positioned to wrap the entire arrow function instead of wrapping the input parameter. After updating terser@5.51.4, the parenthesis are remove entirely.

The impact of this change is assessed and documented in the CHANGELOG.md of the irc-hybrid-client Version v2.3.3 2026-12-05.

## [v3.0.17](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v3.0.17) 2026-11-08

Update tests to include socks5 proxy test:

- Refactor debug/basic-functions.js to connect two ways using both direct connection to IRC server, and socks5 proxy server between irc-hybrid-client and the IRC server.
- Add testing variable TESTENV_COOKIE_REQ_EXP_TEST so that debug/cookie-tests.js will always require cookie expiration testing, else throw an error.

## [v3.0.16](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v3.0.16) 2026-11-04

- Bump minimatch@11.0.4 to clear npm audit warning
- Npm dependency major revision update gulp-html-minifier-terser@8.0.0
- Npm dependency major revision update  del@9.0.1
- Confirm gulp reproduces same source to minified bundled deployment image.

## [v3.0.15](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v3.0.15) 2026-11-01

- To support irc-hybrid-client 2.2.12 which replaced CSRF middleware with `csrf-sync` middleware. Tests were refactored to accommodate the alternate middleware.
  - debug/modules/test-utils - Added function to generate random CSRF token in csrf-sync format.
  - debug/user-auth-login.js - Update tests for invalid CSRF token.
  - debug/user-auth-count.js - Removed import of csrf middleware module, was not used.

## [v3.0.14](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v3.0.14) 2026-09-30

- Run npm audit fix to clear npm audit warning

## [v3.0.13](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v3.0.13) 2026-08-18

- Run npm audit fix to clear npm audit warning

## [v3.0.12](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v3.0.12) 2026-07-22

- Run npm audit fix to clear npm audit warning

## [v3.0.11](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v3.0.11) 2026-07-21

- Run npm audit fix to clear npm audit warning

## [v3.0.10](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v3.0.10) 2026-06-16

- debug/websocket-auth.js - Refactored and extended tests to address addition of an allow list for websocket request Origin header URL host info.
- debug/csrf-routes.js - Added CSRF test for POST /irc/wsauth.
- debug/runner.sh - Added environment variable to define websocket Origin allow list.
- debug/README.ms - Updated to address websocket Origin allow list.
- debug/modules/managed-fetch.js - Fixed syntax error, parenthesis location, generating new expiration date. Error did not break test.
- Update .gitignore

## [v3.0.9](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v3.0.9) 2026-05-20

- Run npm audit fix to clear npm audit warning

## [v3.0.8](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v3.0.8) 2026-03-28

- Run npm audit fix to clear npm audit warning

Update to tests:

In my development environment, I am not running a port 113 ident server for my IRC client. For some reason, the ident lookup is taking longer to time out on the ngricd server. The delay for IRC client to register has been increased from 5 to 15 seconds to address a test issue in basic-functions.js test 105.

- Change in debug/README.md, TESTENV_IRC_REGISTERDELAY=15 (Previously 5 seconds)

## [v3.0.7](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v3.0.7) 2026-03-13

- Run npm audit fix to bump minimatch to clear GitHub dependabot warning.

## [v3.0.6](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v3.0.6) 2026-02-21

- Bump outdated npm packages: del, gulp-rename
- Update package-lock.json to update minimatch@10.2.2 to clear npm audit warning, dependency of gulp-order3.

## [v3.0.5](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v3.0.5) 2025-06-14

- Run npm audit fix to clear GitHub dependabot audit warning for dev dependency

## [v3.0.4](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v3.0.4) 2025-06-02

- Update npm dev dependencies: gulp@5.0.1, del@8.0.0
- Update test scripts to accommodate npm dependency updates in irc-hybrid-client.

## [v3.0.3](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v3.0.3) 2025-02-04

Change: This change includes addition of new irc-hybrid-client tests to the
irc-hybrid-client-dev-tools repository.

- This change does not include any code changes to the GulpJs bundle and minify build tools.

Motivation: The ThunderClient tests included in the irc-hybrid-client
repository are no longer available because free features of ThunderClient
VSCode extension have become pay-walled.

### Part 1 NodeJs JavaScript Test Scripts

Using the Node.js assertion library and the NodeJs native fetch AIP,
tests of the web server API routes have been developed. The intention
is that these tests may be run from the irc-hybrid-client repository by 
installing a symbolic link to the /debug/ folder in this repository.

Documentation can be found in the /debug/README.md file.

### Part 2 Bruno API Test Scripts

Using the Bruno API test client, a series of ThunderClient requests have been
converted to Bruno requests. These have been stored in the
irc-hybrid-client-dev-tools repository in the bruno/irc-hybrid-client folder.

Documentation can be found in the /bruno/README.md file.

## [v3.0.2](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v3.0.2) 2024-09-26

### Dependency update

- Run npm audit fix to resolve npm audit warning.
- Upgrade npm dependency gulp-order3:^1.0.4

## [v3.0.1](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v3.0.1) 2024-06-30

- Upgrade npm dependency braces to v3.0.3 to address github dependabot security notification.
- Update gulp-order3 to v1.0.3

## [v3.0.0](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v3.0.0) 2024-04-24

Recently the gulp project has released Gulp v5 to replace Gulp v4. 
My thanks to the gulp team for the new release.
The previous Gulp v4 release had been idle for many year leading to 
deprecated dependencies that were no longer maintained.
In addition, the gulp-htmlmin module was recently flagged 
with a GitHub dependabot security alert.

To address this, the full set of Gulp npm packages have been upgraded to current.
The Gulpfile.js has been upgraded to address breaking 
changes introduced by the replacement packages.

### Breaking Change

- Upgrade gulp package from v4 to v5.0.0 (Breaking Change)
- Converted Gulpfile.js from CommonJs Require() to ESM import() modules, with new filename Gulpfile.mjs
- Upgrade del from v6 to 7.1.0 (Breaking change, CommonJS to ESM version)
- Replace gulp-htmlmin with gulp-html-minifier-terser to address npm audit warning in unmaintained gulp-htmlmin.
- Replace gulp-minify with gulp-uglify-es to address unmaintained dependencies in gulp-minify.
- Added gulp-order3 because gulp v5 does not preserve order of src() to pipe like gulp v4 (Breaking change).
- Removed package gulp-cli, not needed, dependency of gulp5
- Upgraded options passed to several functions to align with the new versions.

Deleted "node-modules" folder. Deleted "package-lock.json". Performed clean `npm install`. 
This produced a clean install with no deprecated package warning or security audit warning.

Results:

When running the gulp runner, the contents bundled html and css files were not changed.

When running the gulp runner, the contents of bundled javascript files 
show minor changes due to replacement of the minify library.
The changes appear to be limited to minor optimization variations, 
such as optimization of extraneous parenthesis () and braces {}.
The goal of the configuration is to remove white space and comments.
Deeper minify capabilities involving mangling and compressing are disabled 
in the options, so no major variations were expected.

## [v2.0.1](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v2.0.1) 2024-03-13

Update npm dependency es5-ext to v0.10.64 to address npm audit warning.

## [v2.0.0](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v2.0.0) 2023-09-12

Replacement Gulpfile.js to bundle irc-hybrid-client v2.0.0 and higher

### Breaking Change

This is a breaking change. 

To bundle the older version irc-hybrid-client Version v0.2.53 or Version v1.0.0
roll this repository back to irc-hybrid-client-dev-tools 
Version v0.0.8 (2023-01-15, commit hash 73a9185)

### Changes

- Rewrite Gulpfile.js to accommodate web component version of irc-hybrid-client
- Added NPM package: gulp-rename
- Update NPM dependencies
- Requires `npm install`
- Update README.md with new instructions

New folder structure:

| Command                |  build-dev/...              |  build-prod/...   |
| --------------------   | --------------------------- | ----------------- |
|  npx gulp cleanDev     | Remove Files                |                   |
|  npx gulp cleanProd    |                             | Remove Files      |
|  npx gulp cleanAll     | Remove files                | Remove Files      |
|  npx gulp dev          | Build dev files for debug   |                   |
|  npx gulp dist         | Temp use, then remove files | Bundle and Minify |
|  npx gulp              | Monitor for source changes  |                   |


## [v0.0.8](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v0.0.8) 2023-01-15

- Gulpfile.js - Update /secure/sounds rules to exclude custom sound files.
- Remove eslint from project
- Regenerate a new package-lock.json

## [v0.0.7](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v0.0.7) 2022-12-30

- package-lock.json -Bump decode-uri-component v0.2.0 to v0.2.2 to address npm audit security alert.

## [v0.0.6](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v0.0.6) 2022-11-13

### Changed

- package-lock.json - Bump minimatch 3.0.4 to 3.1.2 to address github dependabot alert

## [v0.0.5](https://github.com/cotarr/irc-hybrid-client-dev-tools/releases/tag/v0.0.5) 2022-07-31

### Changed

- package-lock.json - Manually edited package-lock.json to bump glob-parent@5.1.2 to address github dependabot alert. Glob-parent is a dependency in 4 packages.
- package-lock.json - Manually edited package-lock.json to bump terser@4.8.1 to address github dependabot alert. Terser is a dependency of gulp-minify.
- The terser version upgrade caused some minor differences in the minified javascript code. The terser compress options have been modified due to the version change. This has resulted in some minor changes in the minified javascript in webclient.js and serverlist.js in the irc-hybrid-client repository.

## v0.0.4 2022-07-30

### Changed

- Update some package dependencies

## v0.0.3 2022-07-30

### Changed

- Gulpfile.js - Add second bundled file set for serverlist.html, serverlist.js and serverlist.css to use with 
web page to edit list of IRC server definitions at /irc/serverlist.html. This is a separate web page from the
IRC web client.
