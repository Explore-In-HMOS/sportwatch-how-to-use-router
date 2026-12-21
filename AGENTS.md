# How To Use Router

SportWatch codelab that moves between two pages with `@system.router`. The home page has a button to the second page, and the second page has a button back. Page titles come from the i18n files. Part of the [Explore-In-HMOS sample catalog](https://github.com/Explore-In-HMOS/hmos-index).

## Project

| | |
|---|---|
| Platform | SportWatch, `deviceType: ["liteWearable"]` in `config.json` |
| Language | JavaScript with HML and CSS (lite JS framework, FA model). Not ArkTS: there is no `.ets` code and no `module.json5` |
| SDK | Compatible 5.0.0(12); no target set (`build-profile.json5`) |
| System modules | `@system.router`: `replace` |
| Permissions | None |
| Supported devices (README) | Huawei Watch GT 4/5/6, GT 4/5 Pro, Watch Fit 3/4, Watch D2, Watch Ultimate |

## Layout

| Path | Role |
|---|---|
| `entry/src/main/config.json` | App and module config: bundle name, device type, ability, page list |
| `entry/src/main/js/MainAbility/pages/index/index.js` | Home page: title and `gotoSecondPage()` |
| `entry/src/main/js/MainAbility/pages/index/index.hml`, `index.css` | Layout and style |
| `entry/src/main/js/MainAbility/pages/secondpage/secondpage.js` | Second page: title and `gotoHomePage()` |
| `entry/src/main/js/MainAbility/pages/secondpage/secondpage.hml`, `secondpage.css` | Layout and style |
| `entry/src/main/js/MainAbility/i18n/` | `en-US.json`, `zh-CN.json`: `home_page` and `second_page` titles (the Chinese file still has English text) |

## How navigation works

- `router.replace({ uri })` destroys the current page and opens the target; there is no back stack, so going back is another `replace`.
- Page state is lost on each move. Pass data with `params` or store it elsewhere.
- The `uri` has no leading slash and must match an entry in the `pages` list, for example `pages/secondpage/secondpage`. The first entry is the start page.

## Build and run

1. Open the repository root in DevEco Studio 5.1.0 or later (`modelVersion` 5.1.0 in `hvigor/hvigor-config.json5`) and let it sync.
2. UI work: open `pages/index/index.hml` and use the Previewer. Page navigation can be checked there too.
3. `signingConfigs` is empty in `build-profile.json5`; set up signing locally before installing on a watch. Device setup: [Run on a SportWatch](https://github.com/Explore-In-HMOS/hmos-index/blob/main/docs/GETTING_STARTED.md#6-run-on-a-sportwatch).
4. Build: Build > Build Hap(s), or `hvigorw assembleHap --mode module -p product=default` with the DevEco command line tools. There are no tests in the repo.

## Conventions

- Lite JS only: `@system.*` modules, no `@kit.*` imports, no ArkUI components.
- Add new titles to both i18n files and read them with `this.$t('strings.<key>')` in `onInit`.
- A new page needs its `.hml`, `.css` and `.js` files plus an entry in `module.js[0].pages` of `config.json`.
- Write "SportWatch" in this repo, not the older platform name. Keep `liteWearable` in `config.json` and `lite_wearable` in the bundle name: they are identifiers.
- Write "HarmonyOS", with no suffix and no space.
- The first line of `README.md` is the catalog index note; keep it first. Title-case "How To ..." in every word.
- Never commit signing material (`*.p12`, `*.cer`, `*.p7b`).
- License: MIT, `Copyright (c) <year> Explore-In-HMOS`.
