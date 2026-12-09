import type { SeoPageDefinition } from "@/config/types";

/**
 * December 2026 guides: save location / recovery and the community localization mod.
 * Facts checked December 9, 2026 against the official Steam news feed and store data,
 * Unity's persistentDataPath documentation, and the TomXV GitHub README, releases and
 * ModFramework source. Keep these pages separate from frozen traffic pages.
 */
export const decemberGuidePages: SeoPageDefinition[] = [
  {
    enabled: true,
    slug: "drag-n-wash-save-location",
    pageType: "guide",
    navLabel: "Save Location & Fixes",
    title: "Drag N Wash Save Location, Backup & Corrupted Save Fix",
    description:
      "Find the Drag N Wash save location, back up your files safely, and troubleshoot corrupted saves or launch problems without risking your progress.",
    keywords: [
      "drag n wash save location",
      "drag'n wash save location",
      "drag n wash save file",
      "drag n wash save backup",
      "drag n wash corrupted save fix",
      "drag n wash game won't launch",
    ],
    primaryKeyword: "drag n wash save location",
    secondaryKeywords: [
      "drag'n wash save location",
      "drag n wash save file",
      "drag n wash save backup",
      "drag n wash corrupted save fix",
      "drag n wash game won't launch",
    ],
    searchIntent:
      "Find the local save files, back them up first, and troubleshoot a corrupted save or a game that will not launch without losing progress",
    priority: "P1",
    navVisible: false,
    factsStatus: "verified",
    sourceNotes: [
      "Checked December 9, 2026: Steam news Small Hotfix (Dec 3, 2026), Steam store data (Steam Cloud listed), Unity persistentDataPath docs, Drag'n Wash ModFramework GameSaves.cs.",
    ],
    hero: {
      eyebrow: "Saves & troubleshooting",
      heading: "Drag N Wash Save Location, Backup and Corrupted Save Fix",
      lead: "This guide shows the Drag N Wash save location on your PC, how to make a complete backup, and a safe order of checks for a corrupted save or a game that won't launch, so you never test a fix on your only copy.",
    },
    sections: [
      {
        id: "quick-answer",
        heading: "Quick Answer: Where Drag'n Wash Keeps Your Saves",
        paragraphs: [
          "Last checked: December 2026. Drag'n Wash is built with Unity, and it writes each save slot as a file named savegame.dgn in Unity's per-user data folder, not in the Steam install folder. Since the game update of September 14, 2026, each slot sits in its own folder inside a folder named after your numeric Steam ID: for example <Steam ID>\\slot1\\savegame.dgn.",
          "On Windows, Unity keeps that per-user data under %USERPROFILE%\\AppData\\LocalLow, inside a folder for the developer and then one for the game. The exact developer and game folder names used by Drag'n Wash are not listed in any official source we reviewed, and the path can vary with the platform, the store you installed from, and the game version. The steps in the next section find the real folder on your PC instead of relying on a guessed path.",
        ],
        callout:
          "Back up before you change anything. Close the game and copy the whole save folder to a location outside it before you move, rename, edit or delete a single file.",
        table: {
          caption: "Drag'n Wash save file layout (checked December 2026)",
          columns: ["Item", "What to look for", "Notes"],
          rows: [
            ["Save file", "savegame.dgn", "One file per slot; the game overwrites it each time it saves."],
            [
              "Windows base folder",
              "%USERPROFILE%\\AppData\\LocalLow\\<developer>\\<game>\\",
              "Unity's standard per-user data location; confirm the two folder names on your own PC.",
            ],
            [
              "Current slot layout",
              "<Steam ID>\\slot1\\savegame.dgn",
              "Used since the September 14, 2026 update; slot2 and slot3 follow the same pattern.",
            ],
            [
              "Older slot layout",
              "<Steam ID>_slot1\\savegame.dgn",
              "From earlier builds; the game reads it only when a slot has no newer save.",
            ],
            [
              "Steam Deck / Linux",
              "~/.config/unity3d/<developer>/<game>/",
              "Unity's standard Linux location for the native build.",
            ],
            [
              "macOS",
              "~/Library/Application Support/<developer>/<game>/",
              "Unity's standard macOS location.",
            ],
          ],
        },
        externalLinks: [
          {
            label: "Unity documentation: Application.persistentDataPath",
            url: "https://docs.unity3d.com/ScriptReference/Application-persistentDataPath.html",
            description: "Where Unity games store per-user data on Windows, macOS and Linux.",
          },
          {
            label: "Drag'n Wash ModFramework save reader (source code)",
            url: "https://github.com/TomXV/dragnwash-modframework/blob/main/src/DragNWash.ModFramework.Saves/GameSaves.cs",
            description: "Community framework code documenting the savegame.dgn slot layout before and after the September 14 update.",
          },
        ],
      },
      {
        id: "find-save-folder",
        heading: "How to Find the Drag'n Wash Save File on Windows",
        intro: "These steps only open and read folders. Nothing is moved or deleted.",
        steps: [
          {
            heading: "Quit the game completely",
            description:
              "Exit to the desktop rather than stopping at the title screen, and let Steam finish any cloud sync it shows. A running game can rewrite the save while you look at it.",
          },
          {
            heading: "Open the LocalLow folder",
            description:
              "Press Windows + R, paste %USERPROFILE%\\AppData\\LocalLow and press Enter. AppData is hidden in File Explorer by default, but the Run box opens it directly.",
          },
          {
            heading: "Open the developer and game folders",
            description:
              "Look for a folder named after the developer, Gator Dragon Games, or after the game, then open it until you reach a folder whose name is a long number. That number is your Steam ID.",
          },
          {
            heading: "Search for savegame.dgn if you are unsure",
            description:
              "With LocalLow open, type savegame.dgn into the File Explorer search box. Each result's parent folder is one save slot, and its location shows you the full path.",
          },
          {
            heading: "Match slots to your progress",
            description:
              "Compare the modified date of each slot's savegame.dgn with the last time you played. The most recent file is usually the run you care about.",
          },
        ],
        paragraphs: [
          "Do not confuse the save folder with the install folder that Steam opens through Manage → Browse local files. The install folder holds the game executable and, if you use mods, the BepInEx folder. Steam's file verification checks the installed game files; it is not a save backup tool.",
          "If you use Drag'n Wash ModFramework, which the localization mod installs, it also keeps automatic copies of each slot in BepInEx\\SaveHistory inside the game's install folder, 30 versions per slot by default. Those copies are a useful extra safety net, not a replacement for your own backup.",
        ],
      },
      {
        id: "back-up-save",
        heading: "How to Back Up Your Drag'n Wash Save",
        steps: [
          {
            heading: "Close the game",
            description: "Make sure Drag'n Wash is not running, including in the background, before you copy anything.",
          },
          {
            heading: "Copy the whole save folder",
            description:
              "Copy the game's folder from LocalLow, the one that contains your Steam ID folder, rather than a single savegame.dgn. That keeps every slot together with its folder structure.",
          },
          {
            heading: "Name the copy with a date",
            description:
              "Paste it somewhere outside LocalLow, such as another drive or a personal backup folder, and rename it with the date, for example DragnWash-save-backup-2026-12-09.",
          },
          {
            heading: "Check the copy",
            description:
              "Open the backup and confirm the slot folders and savegame.dgn files are there with the dates you expect. A backup you have not checked may be incomplete.",
          },
          {
            heading: "Never test fixes on the original",
            description:
              "Keep one untouched backup, and make a second copy for any experiment. If a test goes wrong, you can always return to the dated original.",
          },
        ],
        paragraphs: [
          "The Steam store lists Steam Cloud for Drag'n Wash. Cloud sync is convenient when you change PCs, but it uploads whatever file is current, so it cannot be relied on to protect you from a save that is already damaged. Keep your own dated copy as well.",
          "When you restore a backup, close the game first, move the current files aside rather than overwriting them, then copy the backup into the same location. If Steam reports a cloud conflict on the next launch, read the dates of both versions carefully before choosing which one to keep.",
        ],
      },
      {
        id: "corrupted-save-checklist",
        heading: "Corrupted Save or Game Won't Launch: Safe Checklist",
        intro:
          "Work through these checks in order. Each one can be undone, and none of them is guaranteed to recover a damaged save, which is why the backup comes first.",
        steps: [
          {
            heading: "Back up before anything else",
            description:
              "Copy the whole save folder with a date in its name, as described above. Every later step works on the live files, so this copy is your way back.",
          },
          {
            heading: "Install the latest update",
            description:
              "Let Steam finish updating the game, then restart Steam and try again. The December 3, 2026 hotfix specifically targets corrupted saves that stop the game from launching.",
          },
          {
            heading: "Verify the game files",
            description:
              "In your Steam Library, right-click Drag'n Wash → Properties → Installed Files → Verify integrity of game files. This repairs the game's own files; it is not designed to remove mod loaders you added.",
          },
          {
            heading: "Test without mods",
            description:
              "If you use BepInEx-based mods, disable or uninstall them using each mod's documented method, then try a clean launch. Note what you changed so you can put it back later.",
          },
          {
            heading: "Move the save folder aside to diagnose",
            description:
              "Move, do not delete, the game's save folder to your desktop and start the game. If it now reaches the title screen, the save data is the likely cause rather than the installation.",
          },
          {
            heading: "Return slots one at a time",
            description:
              "Put the folders back one slot at a time, launching after each, until the problem returns. That isolates the slot that triggers it while the others keep working.",
          },
          {
            heading: "Keep the problem file",
            description:
              "Store the failing slot in your backup folder instead of deleting it. A later update or an older backup copy may still let you recover the run.",
          },
        ],
        table: {
          caption: "What each result usually tells you",
          columns: ["What you see", "What it suggests", "Next safe step"],
          rows: [
            [
              "Game starts once the save folder is moved away",
              "Save data is likely involved",
              "Return slots one at a time; keep the failing slot in your backup",
            ],
            [
              "Game still fails with saves moved away and no mods",
              "Installation or system issue",
              "Verify game files, update GPU drivers, check official Steam news",
            ],
            [
              "Works without mods, fails with them",
              "Mod or loader not compatible with this build",
              "Check each mod's release notes for the current game version",
            ],
            [
              "A finished slot drops you back into the credits",
              "Completed-run state, not necessarily corruption",
              "Load an earlier named save; see the endings guide",
            ],
          ],
        },
        links: [
          {
            label: "Endings guide: save strategy",
            slug: "endings-guide",
            description: "Named save slots and pre-credits backups for every route.",
          },
          {
            label: "How to escape stuck states",
            slug: "how-to-escape",
            description: "In-game softlocks and Unstick Kobold, when the problem is not the save itself.",
          },
        ],
      },
      {
        id: "december-2026-hotfix",
        heading: "December 2026 Hotfix Context",
        paragraphs: [
          "On December 3, 2026, Gator Dragon Games posted a Small Hotfix on the game's Steam news feed, addressing bugs found after its maintenance patch. One of its three fixes is for corrupted saves preventing the game from launching; the others fix Alexander's and Conrad's dialogue face poses and Conrad's mount enter and exit animations.",
          "The note does not explain what caused the corruption, whether existing damaged saves are repaired automatically, or anything about Steam Cloud. If the game still will not start after you update, use the checklist above rather than assuming the hotfix has repaired your file.",
        ],
        externalLinks: [
          {
            label: "Steam news: Small Hotfix (December 3, 2026)",
            url: "https://store.steampowered.com/news/app/4739660/view/681894639300510541",
            description: "Official patch note including the fix for corrupted saves preventing launch.",
          },
        ],
        links: [
          {
            label: "Drag'n Wash update history",
            slug: "updates",
            description: "Earlier official hotfixes and what to check before updating.",
          },
        ],
      },
      {
        id: "mods-and-save-safety",
        heading: "Mods and Save Safety",
        paragraphs: [
          "Back up your saves before you install, update or remove any mod. Plugins run inside the game, and some deliberately work with save data: the community Endless Mod advertises a repair for finished saves, and Drag'n Wash ModFramework keeps save-history copies and includes a progress editor.",
          "After every game update, check that each mod lists support for the current build before you load a save you care about. If something breaks, restore your dated backup instead of layering more repair attempts onto the same file.",
          "A translation mod changes on-screen text rather than your progress, but it still installs a loader and a framework. Follow the same back-up-first routine when you add one.",
        ],
        links: [
          {
            label: "General mod setup and safety checklist",
            slug: "mods",
            description: "Install one change at a time and keep a clean baseline.",
          },
          {
            label: "Install the translation mod safely",
            slug: "drag-n-wash-localization-mod",
            description: "Languages, BepInEx and ModFramework setup, updates and uninstalling.",
          },
          {
            label: "Endless Mod save repair notes",
            slug: "drag-n-wash-endless-mod",
            description: "What its finished-save repair claims to do, and how to test it on a copy.",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Where is the Drag N Wash save file?",
        answer:
          "Each slot is a file named savegame.dgn. On Windows it is under %USERPROFILE%\\AppData\\LocalLow, inside the developer and game folders, then a folder named after your Steam ID and a slot folder such as slot1. Folder names can vary, so search LocalLow for savegame.dgn if you cannot see it.",
      },
      {
        question: "Can I move a Drag N Wash save to another PC?",
        answer:
          "The Steam store lists Steam Cloud for the game, so signing in to the same Steam account is the simplest route. To copy manually, close the game on both PCs, back up the destination first, and place the save folder in the same location. The folder is named after your Steam ID, and the developer has not documented moving saves between different accounts.",
      },
      {
        question: "What should I do if Drag N Wash will not launch after an update?",
        answer:
          "Back up the save folder, let Steam finish updating, verify the game files, and try a launch without mods. If it still fails, move the save folder aside temporarily to see whether the save is the cause. The December 3, 2026 hotfix fixed one known case of corrupted saves preventing launch.",
      },
      {
        question: "Can mods corrupt a save?",
        answer:
          "They can affect it. Mods that edit progress or repair saves write to the file, and a plugin that does not support the current build can misbehave after a game update. Back up before installing, updating or removing mods, and test on a copy.",
      },
      {
        question: "Is it safe to delete a corrupted save?",
        answer:
          "Deleting is permanent and should not be the first step. Move the file into a backup folder instead; if the game starts without it, you can still try older copies later. Delete it only once you have a working save and are sure you no longer need the old one.",
      },
    ],
    relatedSlugs: ["drag-n-wash-localization-mod", "mods", "updates", "how-to-escape"],
    densityTargets: [{ term: "save location", min: 0.1, max: 2 }],
    lastReviewed: "2026-12-09",
  },
  {
    enabled: true,
    slug: "drag-n-wash-localization-mod",
    pageType: "guide",
    navLabel: "Localization Mod",
    title: "Drag N Wash Localization Mod & Translation Install Guide",
    description:
      "Learn how to install the Drag N Wash localization mod, check supported languages, update ModFramework, and fix common translation problems.",
    keywords: [
      "drag n wash localization mod",
      "drag n wash translation mod",
      "drag n wash language mod",
      "how to mod drag n wash",
      "drag n wash modframework",
      "drag n wash Chinese translation",
      "drag n wash Japanese translation",
    ],
    primaryKeyword: "drag n wash localization mod",
    secondaryKeywords: [
      "drag n wash translation mod",
      "drag n wash language mod",
      "how to mod drag n wash",
      "drag n wash modframework",
      "drag n wash Chinese translation",
      "drag n wash Japanese translation",
    ],
    searchIntent:
      "Install the community localization mod, understand its BepInEx and ModFramework dependencies and supported languages, and update, uninstall or troubleshoot it",
    priority: "P1",
    navVisible: false,
    factsStatus: "verified",
    sourceNotes: [
      "Checked December 9, 2026: TomXV/dragnwash-localization README and Releases (latest v1.6.0, Sept 26, 2026), dragnwash-modframework, Steam store data (official language: English).",
    ],
    hero: {
      eyebrow: "Community translation mod",
      heading: "Drag N Wash Localization Mod and Translation Guide",
      lead: "The Drag N Wash localization mod is an unofficial, fan-made plugin that shows the game's text in Japanese, Chinese, Korean and many other languages. This guide covers what it needs, which languages are ready, how to install, switch, update and remove it, and how to fix common problems.",
    },
    sections: [
      {
        id: "quick-answer",
        heading: "Quick Answer: Check the Version and Dependencies First",
        paragraphs: [
          "Last checked: December 2026. Drag'n Wash Localization is a free, open-source community project by TomXV, published on GitHub under the MIT license. It is not an official translation: the Steam store lists English as the game's only supported language, and Gator Dragon Games is not involved in the mod.",
          "The latest release is v1.6.0, published September 26, 2026. It runs on BepInEx 5 and on Drag'n Wash ModFramework, a shared community library that the installer downloads for you. The game has since received a maintenance patch and a December 3, 2026 hotfix, and no newer mod release had been published when this page was checked, so read the latest release notes and open issues before you install.",
        ],
        callout:
          "Before installing: note your game version, back up your saves, close the game, and download only from the project's own GitHub Releases page. This site does not host or mirror mod files.",
        table: {
          caption: "Drag'n Wash Localization at a glance (checked December 2026)",
          columns: ["Field", "Details"],
          rows: [
            ["Project", "Drag'n Wash Localization by TomXV (unofficial fan project)"],
            ["Latest release", "v1.6.0, September 26, 2026"],
            ["Price and license", "Free; MIT license for the plugin code and translations"],
            ["Mod loader", "BepInEx 5 (Mono); the installer fetches version 5.4.23.5"],
            ["Required framework", "Drag'n Wash ModFramework; v1.6.0 installers fetch ModFramework 1.6.0"],
            ["Installer", "Install.exe on Windows; install-steamdeck.sh on Steam Deck and Linux"],
            ["Verified platforms", "Windows, Windows on ARM, Steam Deck / Linux; macOS is experimental only"],
            ["Game files", "Not modified; BepInEx loads the plugin while the game runs"],
            ["Download", "DragNWashLocalization-<version>.zip from GitHub Releases"],
          ],
        },
        externalLinks: [
          {
            label: "Drag'n Wash Localization on GitHub",
            url: "https://github.com/TomXV/dragnwash-localization",
            description: "Project README with install steps, language table and known issues.",
          },
          {
            label: "Localization mod releases",
            url: "https://github.com/TomXV/dragnwash-localization/releases",
            description: "The only official download location, with release notes and SHA-256 checksums.",
          },
        ],
      },
      {
        id: "what-it-does",
        heading: "What the Localization Mod Does",
        paragraphs: [
          "The mod swaps the game's English text, including menus and dialogue, for the language you choose while the game is running. It does not add story content, change gameplay or edit the game's own files. According to the project's design notes, a few labels drawn as images, such as Back, Save and the OPTIONS heading, stay in English.",
          "It helps to keep three layers apart when you read instructions or bug reports:",
        ],
        subsections: [
          {
            heading: "The official game",
            paragraphs: [
              "Drag'n Wash is sold by Gator Dragon Games on Steam and itch.io, and its Steam page lists English only. Bugs in the base game belong with the developer's official channels.",
            ],
          },
          {
            heading: "The localization mod",
            paragraphs: [
              "TomXV's plugin and its translation files. Language quality, missing lines and installer problems belong on the project's GitHub issue tracker.",
            ],
          },
          {
            heading: "BepInEx and ModFramework",
            paragraphs: [
              "BepInEx 5 is a general-purpose Unity mod loader. Drag'n Wash ModFramework is a community library that provides the Options → Mods screen, the Language (Mod) row, the F1 tool window and save-history copies, so other mods can share it too.",
            ],
          },
        ],
        links: [
          {
            label: "Why this mod is not on Steam Workshop",
            slug: "drag-n-wash-steam-workshop",
            description: "Current Workshop status and how external mods are installed today.",
          },
        ],
      },
      {
        id: "supported-languages",
        heading: "Supported Languages",
        intro: "Status as listed in the project README for the v1.6.0 release, checked December 2026.",
        table: {
          caption: "Drag'n Wash Localization language packs",
          columns: ["Language", "Locale code", "Status", "Notes"],
          rows: [
            ["Japanese (日本語)", "ja", "Supervised by the author", "One of two packs the author supervised"],
            ["Simplified Chinese (简体中文)", "zh-Hans", "Supervised by the author", "One of two packs the author supervised"],
            ["Korean (한국어)", "ko", "Proofread by a native speaker", "Lines the game does not use were left as they were"],
            ["Turkish (Türkçe)", "tr", "Translated by a native speaker", "Added in v1.6.0"],
            ["Traditional Chinese (繁體中文)", "zh-Hant", "Provisional", "Converted from Simplified Chinese with Taiwan wording"],
            ["German, French, Spanish", "de, fr, es", "Provisional", "Not yet reviewed by a native speaker"],
            ["Brazilian Portuguese", "pt-BR", "Provisional", "Not yet reviewed by a native speaker"],
            ["Russian, Polish, Ukrainian", "ru, pl, uk", "Provisional", "Not yet reviewed by a native speaker"],
            ["Hebrew", "he", "Provisional", "Drawn right to left"],
            ["Thai, Vietnamese", "th, vi", "Provisional", "Not yet reviewed by a native speaker"],
            ["Esperanto, Toki Pona", "eo, tok", "Provisional", "Included for fun"],
            ["English", "en", "Original game text", "Mod stays installed but translates nothing"],
          ],
        },
        paragraphs: [
          "Provisional packs are complete enough to play, but no native speaker has reviewed them yet, so some lines may sound odd or miss a joke. If you want the most polished experience, Japanese and Simplified Chinese are the packs the author supervised directly.",
          "Spoiler note from the project: the translation files contain every conversation in story order, so avoid opening them before you finish the game.",
        ],
      },
      {
        id: "before-you-install",
        heading: "Before You Install",
        paragraphs: [
          "Back up your saves first. The mod is designed not to change game files, but it installs a loader and a framework that run inside the game, and a fresh backup makes any problem reversible.",
          "Note your game version and the date of your last update, then compare it with the newest release notes and open issues on GitHub. Close the game completely before you copy or run anything.",
          "Download only the file named DragNWashLocalization-<version>.zip from the project's Releases page. The two Source code archives GitHub adds automatically cannot be installed, and reuploads on other sites cannot be checked against the published SHA-256.",
          "If you previously used a translation that overwrote files in the game's data folder, restore the original files first with Steam's Verify integrity of game files. Otherwise the English text the mod needs may be missing.",
        ],
        links: [
          {
            label: "Find and back up your save files",
            slug: "drag-n-wash-save-location",
            description: "Where savegame.dgn lives and how to make a dated backup.",
          },
        ],
      },
      {
        id: "installation-steps",
        heading: "Installation Steps",
        intro: "The quick installer is recommended on Windows. Use either the installer or the manual route, not both.",
        steps: [
          {
            heading: "Download and extract the release zip",
            description:
              "Get DragNWashLocalization-<version>.zip from GitHub Releases and extract it to any folder.",
          },
          {
            heading: "Run Install.exe",
            description:
              "Double-click Install.exe. It is unsigned, so Windows SmartScreen may show a warning; after confirming the zip came from the Releases page, choose More info → Run anyway.",
          },
          {
            heading: "Pick a language and click Install",
            description:
              "The installer finds the game through Steam or lets you choose its folder. It asks before downloading BepInEx 5.4.23.5 and ModFramework, and checks their SHA-256 hashes.",
          },
          {
            heading: "Start the game from Steam",
            description:
              "Launch Drag'n Wash normally. The game should open in the language you picked; you can change it later from Options.",
          },
        ],
        subsections: [
          {
            heading: "Steam Deck and Linux",
            paragraphs: [
              "In Desktop Mode, extract the release zip, right-click inside the folder, choose Open Terminal Here and run: bash install-steamdeck.sh. Choose Install / Update and pick a language.",
              "The script finds the game in your Steam libraries, including an SD card, installs the Linux build of BepInEx and ModFramework, and adds ./run_bepinex.sh %command% to the game's launch options while keeping any options you already had. It asks before briefly closing Steam to change that setting.",
            ],
          },
          {
            heading: "Manual installation on Windows",
            paragraphs: [
              "Use this route if you prefer not to run the installer. The project README lists the exact files for each release.",
            ],
            bullets: [
              "Open the game folder: in Steam, right-click Drag'n Wash → Manage → Browse local files.",
              "Extract BepInEx 5 for Windows x64 (Mono) into that folder so winhttp.dll, doorstop_config.ini and the BepInEx folder sit next to the game's .exe. Start the game once to the title screen, close it, and check that BepInEx\\LogOutput.log exists.",
              "Extract the mod zip into the same folder and merge its BepInEx folder. The plugin should end up at BepInEx\\plugins\\DragNWashLocalization\\DragNWashLocalization.dll.",
              "Download ModFramework from its own GitHub Releases page (the version named in the mod zip's mod-install.json, or newer) and copy its plugin folders and preloader into the same game folder. Keep newer framework files if another mod already installed them.",
              "Start the game. A manual install starts in Japanese until you choose another language.",
            ],
          },
          {
            heading: "macOS and Windows on ARM",
            paragraphs: [
              "On macOS the mod only runs through an experimental script that is not included in the release zip, because of loader issues with the game's Unity version. Wait for an official release unless you are comfortable with experimental setups.",
              "Windows on ARM laptops work with the normal installer, but the game needs the Steam launch option -force-d3d11 there to render correctly, with or without the mod.",
            ],
          },
        ],
        externalLinks: [
          {
            label: "Drag'n Wash ModFramework releases",
            url: "https://github.com/TomXV/dragnwash-modframework/releases",
            description: "Framework packages for manual installs, with release notes.",
          },
        ],
      },
      {
        id: "change-language",
        heading: "How to Change Language",
        paragraphs: [
          "In current releases, open Options and use Language (Mod) at the end of the Gameplay section. The game switches as soon as you pick a language; press Save to keep it or Back to return to the saved one. It works with a mouse or a controller, including on Steam Deck.",
          "You can also press F1 to open the shared tool window and switch from its Translation tab, which saves your choice immediately. To pick English again without uninstalling, choose English (en): the mod stays installed but shows the original text.",
          "To set the language by hand, close the game, open BepInEx\\config\\com.tomxv.dragnwash.localization.cfg and change TargetLocale under [General] to a locale code from the table above, such as ja or zh-Hans. The Options menu entry was added in v0.5.0, so very old installs only offer the F1 window and the config file; updating is the better fix.",
        ],
      },
      {
        id: "update-uninstall",
        heading: "Update or Uninstall Safely",
        paragraphs: [
          "Back up your saves before updating. Since v1.1.0 the title screen shows an update notice when a newer mod or framework release exists, and Options → Mods links to its release page. With ModFramework 1.6.0, the launcher that runs before the game can also offer Update now.",
          "To update manually, download the new release and run Install.exe again; the button reads Update when the mod is already installed. On Steam Deck, run the same script and choose Install / Update.",
          "To uninstall, use the Uninstall button in Install.exe, or Options → Mods → Drag'n Wash Localization → Uninstall in the game; the mod is removed the next time the game starts. The installer keeps save-history copies unless you choose otherwise, and removes BepInEx only if you ask and no other mod needs it.",
          "Never delete the whole game folder or anything in the LocalLow save folder to remove a mod. If the game misbehaves after uninstalling, run Steam's Verify integrity of game files.",
        ],
      },
      {
        id: "troubleshooting",
        heading: "Troubleshooting Table",
        table: {
          caption: "Common localization mod problems",
          columns: ["Problem", "Likely cause", "Safe fix"],
          rows: [
            [
              "Translation does not appear",
              "The mod is not loading, or the language is set to English",
              "Check Options → Language (Mod). Confirm the plugin path, then search BepInEx\\LogOutput.log for a DragNWashLocalization entry",
            ],
            [
              "Game launches in English",
              "TargetLocale is en, or BepInEx is not starting",
              "Pick a language and press Save. If the Language (Mod) row is missing, the loader or framework is not running",
            ],
            [
              "Mod stops working after a game update",
              "The game changed in a way the current framework does not handle yet",
              "Check Releases and open issues for a newer mod or ModFramework, run Install.exe to update, and confirm the base game starts without mods",
            ],
            [
              "BepInEx / ModFramework not loading",
              "Files extracted into a subfolder, a missing framework, or the wrong BepInEx build",
              "Put winhttp.dll, doorstop_config.ini and BepInEx next to the game .exe; no LogOutput.log means BepInEx itself is not loading",
            ],
            [
              "Missing or garbled characters",
              "Font not ready yet, a provisional pack, or the Steam Deck F1 menu font",
              "Restart after switching languages. On Deck the F1 menu shows locale codes for Korean and Hebrew, which is expected; report wrong lines on GitHub",
            ],
            [
              "Crash when opening Options on Windows",
              "A known Unity DirectX 12 rendering bug",
              "Add -force-d3d11 to the game's Steam launch options",
            ],
            [
              "Install.exe missing or flagged by Windows Security",
              "A false positive on a new unsigned file",
              "Compare the zip's SHA-256 with the Releases page, then allow only that file, or use the manual install",
            ],
          ],
        },
        paragraphs: [
          "When reporting a problem, include your game version, the mod version shown in the F1 About tab, and the relevant lines from BepInEx\\LogOutput.log. That separates a translation issue from a loader or base-game issue quickly.",
        ],
        links: [
          {
            label: "General mod troubleshooting habits",
            slug: "mods",
            description: "Clean-boot tests and one-change-at-a-time installs.",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Does Drag N Wash have an official Chinese/Japanese translation?",
        answer:
          "No. As of December 2026 the Steam store lists English as the only supported language. Chinese, Japanese and other languages come from the unofficial community localization mod.",
      },
      {
        question: "Is the localization mod free?",
        answer:
          "Yes. It is free and open source under the MIT license. The author has an optional GitHub Sponsors page, but nothing needs to be bought, so avoid anyone selling a copy.",
      },
      {
        question: "Does it work with the current game version?",
        answer:
          "The latest release, v1.6.0, came out on September 26, 2026, before the November maintenance patch and the December 3 hotfix, and no newer release existed when this page was checked. ModFramework is designed to absorb game updates, but check the release notes and open issues, and test with a save backup.",
      },
      {
        question: "Will it affect my save?",
        answer:
          "Translation itself does not change your save. ModFramework keeps automatic save-history copies, and its F1 Saves tab can restore or edit progress, which does write to the save, so only use those tools on purpose. Back up before installing either way.",
      },
      {
        question: "Where should I download the latest release?",
        answer:
          "From the Releases page of TomXV/dragnwash-localization on GitHub. Download the file named DragNWashLocalization-<version>.zip, not the Source code archives or a reupload from another site.",
      },
    ],
    relatedSlugs: ["mods", "drag-n-wash-save-location", "drag-n-wash-steam-workshop", "vr-mod"],
    densityTargets: [{ term: "localization mod", min: 0.1, max: 2 }],
    lastReviewed: "2026-12-09",
  },
];
