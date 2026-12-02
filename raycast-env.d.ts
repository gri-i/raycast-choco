/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** Chocolatey Executable Path - Custom path to choco.exe. Leave empty to auto-detect via ChocolateyInstall or PATH. */
  "chocoPath"?: string,
  /** Elevation Method - How administrative Chocolatey commands (install, upgrade, uninstall, pin, sources) are executed. */
  "elevationMethod": "uac" | "gsudo" | "terminal" | "none",
  /** undefined - Pass -y to install, upgrade, and uninstall commands. When disabled, commands open in an interactive terminal window so you can answer prompts. */
  "confirmAutomatically": boolean,
  /** undefined - Fetch rich package metadata, icons, and download counts quickly from community.chocolatey.org. Disable to query local/private sources via choco search. */
  "useCommunityApi": boolean,
  /** undefined - Include prerelease package versions in search results. */
  "includePrerelease": boolean,
  /** undefined - Display package icons from Chocolatey repository metadata. */
  "showPackageIcons": boolean
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `search` command */
  export type Search = ExtensionPreferences & {}
  /** Preferences accessible in the `installed` command */
  export type Installed = ExtensionPreferences & {}
  /** Preferences accessible in the `upgrades` command */
  export type Upgrades = ExtensionPreferences & {}
  /** Preferences accessible in the `upgrade-all` command */
  export type UpgradeAll = ExtensionPreferences & {}
  /** Preferences accessible in the `sources` command */
  export type Sources = ExtensionPreferences & {}
  /** Preferences accessible in the `export` command */
  export type Export = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `search` command */
  export type Search = {}
  /** Arguments passed to the `installed` command */
  export type Installed = {}
  /** Arguments passed to the `upgrades` command */
  export type Upgrades = {}
  /** Arguments passed to the `upgrade-all` command */
  export type UpgradeAll = {}
  /** Arguments passed to the `sources` command */
  export type Sources = {}
  /** Arguments passed to the `export` command */
  export type Export = {}
}

