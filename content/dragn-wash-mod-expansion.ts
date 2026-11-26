import type { SeoPageDefinition } from "@/config/types";

/** Independent, source-linked guides reviewed November 26, 2026. */
export const modExpansionPages: SeoPageDefinition[] = [
  {
    "enabled": true,
    "slug": "drag-n-wash-endless-mod",
    "pageType": "guide",
    "navLabel": "Endless Mod",
    "title": "Drag'n Wash Endless Mod: Install & Save Fix",
    "description": "Install the Drag'n Wash Endless Mod, understand its post-ending loop and save repair, check requirements, configure levels, and troubleshoot safely.",
    "keywords": [
      "Drag'n Wash endless mod",
      "Endless Mod guide"
    ],
    "primaryKeyword": "Drag'n Wash endless mod",
    "secondaryKeywords": [
      "Dragn Wash endless mod"
    ],
    "searchIntent": "Drag'n Wash Endless Mod is hackysama's unofficial Windows add-on for continuing after the story and attempting to reopen a finished save. It requires BepInEx 5 for Mono; it is a community project, not an official endless mode.",
    "priority": "P1",
    "navVisible": false,
    "factsStatus": "verified",
    "sourceNotes": [
      "Reviewed November 26, 2026; source links and limitations are shown on the page."
    ],
    "hero": {
      "eyebrow": "Community mod",
      "heading": "Drag'n Wash Endless Mod Guide",
      "lead": "Drag'n Wash Endless Mod is hackysama's unofficial Windows add-on for continuing after the story and attempting to reopen a finished save. It requires BepInEx 5 for Mono; it is a community project, not an official endless mode."
    },
    "sections": [
      {
        "id": "status",
        "heading": "Current Status and Compatibility",
        "paragraphs": [
          "Last reviewed: November 26, 2026. Start with a compatibility check before installing: randomcat4's current VR release page warns that EndlessWash 0.6.1 is incompatible with the November game update. That warning names a specific build; it does not establish that every package on hackysama's page works on the updated game.",
          "The Endless author listing shows version 1.0.0 dated October 14, 2026. Its description predates the November maintenance patch and does not give a tested game-build matrix. Treat the save-repair and loop descriptions below as the author's intended behavior, and check the release page again before changing your installation."
        ],
        "table": {
          "caption": "Endless Mod release checklist",
          "columns": [
            "Field",
            "Author listing / current caution"
          ],
          "rows": [
            [
              "Author",
              "hackysama"
            ],
            [
              "Platform",
              "Windows"
            ],
            [
              "Loader",
              "BepInEx 5, Mono"
            ],
            [
              "Listed package",
              "Version 1.0.0; October 14, 2026"
            ],
            [
              "Official mode?",
              "No; independently maintained community mod"
            ],
            [
              "Reviewed",
              "November 26, 2026"
            ],
            [
              "November update",
              "Check author compatibility notes before installing"
            ]
          ]
        },
        "externalLinks": [
          {
            "label": "Open the Endless Mod author release page",
            "url": "https://hackysama.itch.io/dragn-wash-endless-mod"
          },
          {
            "label": "Read the current VR compatibility warning",
            "url": "https://randomcat4.itch.io/dragn-wash-vr-mod"
          }
        ]
      },
      {
        "id": "before-installing",
        "heading": "Before Installing or Repairing a Save",
        "paragraphs": [
          "Own a legitimate copy of the game and launch it without mods first. Note your platform, game build, storefront and existing loader. A game that already fails to start needs base-game troubleshooting before an extra plugin is introduced. Keep your working installation separate from an experimental setup if you have room for both.",
          "Close the game before copying saves. Keep a dated backup outside the live save location, and verify that it contains the files you intended to protect. Do not overwrite your only pre-ending slot to test a repair. A backup is useful only if you can identify which playthrough it belongs to and restore it after closing the game.",
          "Use the author's release page rather than a reuploaded ZIP or a direct-file link from a comment. If the archive's instructions do not match your loader or game build, stop at that point. The general mod checklist explains how to keep a small record of every file changed."
        ],
        "links": [
          {
            "label": "General mod setup and backup checklist",
            "slug": "mods"
          }
        ]
      },
      {
        "id": "installation",
        "heading": "Installation: Follow the Package Instructions",
        "paragraphs": [
          "The public Endless description specifies BepInEx 5 (Mono), but does not publish a complete extraction path or plugin filename. Use the instructions included with the author's current package for placement. Do not borrow a MelonLoader folder from Extras or assume that the VR package's installation steps are interchangeable."
        ],
        "steps": [
          {
            "heading": "Record the clean baseline",
            "description": "Close the game after a successful unmodified launch. Back up saves and note any plugins already installed so you can return to this state."
          },
          {
            "heading": "Check the author release and loader",
            "description": "Open the release page, read its current requirements and inspect the package instructions. Confirm BepInEx 5 Mono and a game build the author supports."
          },
          {
            "heading": "Install only as documented",
            "description": "Follow the included loader and plugin placement instructions. If the package provides no usable instructions for your build, ask the author before copying files into guessed folders."
          },
          {
            "heading": "Test a disposable copy",
            "description": "Start with other optional plugins disabled. Check startup, a visit and save/load on a copied slot before testing a finished save. Stop if new errors appear."
          }
        ]
      },
      {
        "id": "changes",
        "heading": "What the Post-Ending Loop Changes",
        "paragraphs": [
          "The author describes moving from the final story level into rotating visits involving Ryan, Conrad and Alexander, avoiding consecutive repeats of the same dragon. Story dialogue is suppressed and the visit objective changes. This is a replay loop using existing scenes, rather than a new official story route.",
          "The stated default is to activate after the story ends. Optional configuration can start the loop earlier. Keep those two uses distinct when testing: a first-level override deliberately changes an ordinary run, while a post-ending setup is intended to leave story progression alone until completion.",
          "Do not use an endless test slot as your sole record of a route. Keep a separate story save, especially if you still want to see an ending normally. The maintenance patch changed save versioning, so successful loading on one historical build is not a guarantee that the same plugin will interpret a newer save correctly."
        ]
      },
      {
        "id": "save-repair",
        "heading": "Save Repair: Work on a Copy",
        "paragraphs": [
          "Hackysama attributes finished-save loading failures to a level index beyond the available scenes. The advertised repair clamps that value into a valid range when loading. It is a targeted repair claim, not a guarantee for corrupt files, missing saves or incompatible save formats.",
          "First preserve the failed slot untouched. Test a duplicate with a compatible game and mod combination, then check whether the visit loads and whether a new save can be reopened. A menu appearing successfully is only the first check; it does not prove all later progression has been repaired.",
          "If the copied slot still fails, close the game and return to your backup. Avoid cycling several repair tools against the same live file. Record the game build and the point at which loading stops so the author can distinguish a level-selection issue from a loader failure."
        ]
      },
      {
        "id": "configuration",
        "heading": "Configuration and Level Selection",
        "paragraphs": [
          "The author documents F7 as a way to dismiss the current dragon and move on. Configuration includes enabling or disabling the mod, starting endless play from level one, restoring the cleanliness requirement, and excluding levels by number. The public description does not name the config file, so use the file generated or documented by your installed package.",
          "Change one option between tests and keep a copy of the original configuration. An exclude-list change can affect which visits are eligible, so write down the level number rather than relying only on the displayed dragon name. Do not interpret a skipped scene as missing installation files until you have checked the selected level list.",
          "F7 belongs to this community mod. It is not a base-game control or an official way to unlock story content. If another plugin captures the same key, test Endless alone before changing key settings elsewhere."
        ]
      },
      {
        "id": "known-issues",
        "heading": "Known Limits and Recovery",
        "paragraphs": [
          "The author selects nine of fifteen scenes by default, warns about a Ryan picnic basket softlock, and notes that scenery flags can leave incorrect props. Re-enabling excluded scenes can therefore restore a known problem rather than unlock a supported visit. Keep exclusions intact for your first test.",
          "If a prop is wrong, note the scene number and whether the problem also occurs without mods. A broken scene transition and a misplaced object are different symptoms. Avoid repeatedly saving over a good slot while trying to force a scene to advance.",
          "For a game update, disable the plugin first and test the clean game with a separate save. Reintroduce one plugin at a time only after checking the author notes. To uninstall, close the game and remove the Endless files identified in its package instructions or your install record; keep shared loader files until you know whether other plugins still need them.",
          "Removing a plugin does not undo changes already written to a save. Restore the dated backup when you need the original progression state. If a clean launch still fails, compare against your clean install record rather than deleting every mod-related folder at once."
        ],
        "links": [
          {
            "label": "Compare Extras and its different loader",
            "slug": "dragon-wash-extras-mod"
          },
          {
            "label": "VR setup and version caveats",
            "slug": "vr-mod"
          },
          {
            "label": "Check game update notes",
            "slug": "updates"
          }
        ]
      }
    ],
    "faq": [
      {
        "question": "Is Endless Mod official?",
        "answer": "No. It is hackysama's community mod and is not an official game mode or developer-supported repair tool."
      },
      {
        "question": "Does it use BepInEx or MelonLoader?",
        "answer": "The author specifies BepInEx 5 for Mono. Do not substitute Extras' MelonLoader instructions."
      },
      {
        "question": "Will it repair every finished save?",
        "answer": "No. It advertises a repair for an out-of-range level index. Back up first; other causes of save failure may remain."
      },
      {
        "question": "Can I combine it with the VR mod?",
        "answer": "Do not assume so. The VR page warns against EndlessWash 0.6.1 on the November update. Confirm your exact game and plugin versions with both authors."
      },
      {
        "question": "What if it stops working after an update?",
        "answer": "Disable it, test the unmodified game using a separate slot, and check the author release notes before reinstalling."
      },
      {
        "question": "How do I uninstall it?",
        "answer": "Close the game, remove only its documented files, and restore your pre-mod save if needed. Keep shared loader files needed by other plugins."
      }
    ],
    "relatedSlugs": [
      "mods",
      "vr-mod",
      "dragon-wash-extras-mod",
      "updates"
    ],
    "lastReviewed": "2026-11-26"
  },
  {
    "enabled": true,
    "slug": "dragon-wash-extras-mod",
    "pageType": "guide",
    "navLabel": "Extras Mod",
    "title": "Dragon Wash Extras Mod: Install & Troubleshoot",
    "description": "See what the Dragon Wash Extras Mod adds, verify its loader requirements, install it from the author page, and fix common compatibility problems.",
    "keywords": [
      "Dragon Wash Extras mod",
      "Extras Mod guide"
    ],
    "primaryKeyword": "Dragon Wash Extras mod",
    "secondaryKeywords": [
      "Dragon Wash Extras mod"
    ],
    "searchIntent": "Dragon Wash Extras is Behemoth115's unofficial customization and reaction mod. Its current author listing describes release 4.0.0 for the Windows Steam game using MelonLoader, with configurable looks, colours and sounds. It is not official custom-dragon or Workshop support.",
    "priority": "P1",
    "navVisible": false,
    "factsStatus": "verified",
    "sourceNotes": [
      "Reviewed November 26, 2026; source links and limitations are shown on the page."
    ],
    "hero": {
      "eyebrow": "Community mod",
      "heading": "Dragon Wash Extras Mod Guide",
      "lead": "Dragon Wash Extras is Behemoth115's unofficial customization and reaction mod. Its current author listing describes release 4.0.0 for the Windows Steam game using MelonLoader, with configurable looks, colours and sounds. It is not official custom-dragon or Workshop support."
    },
    "sections": [
      {
        "id": "status",
        "heading": "Current Release and Requirements",
        "paragraphs": [
          "Last reviewed: November 26, 2026. The author listing was updated November 21 and labels the project in development. Read it again before downloading: release availability and game compatibility can change independently of this guide.",
          "The direct page intermittently returned an access error during review; the indexed author listing supplied the release instructions below. If the live page is unavailable or asks for a download key, contact the author rather than substituting an unofficial mirror. No files are hosted here."
        ],
        "table": {
          "caption": "Extras requirements from the author listing",
          "columns": [
            "Item",
            "Current listing"
          ],
          "rows": [
            [
              "Author",
              "Behemoth115"
            ],
            [
              "Release",
              "4.0.0; listing updated November 21, 2026"
            ],
            [
              "Platform",
              "Windows, Steam edition"
            ],
            [
              "Loader",
              "MelonLoader; author tested 0.7.3, Mono"
            ],
            [
              "Status",
              "Community mod, in development"
            ],
            [
              "Reviewed",
              "November 26, 2026"
            ]
          ]
        },
        "externalLinks": [
          {
            "label": "Read the Extras author listing and download terms",
            "url": "https://behemoth115.itch.io/dragon-wash-extras-dragn-wash-mod"
          }
        ]
      },
      {
        "id": "features",
        "heading": "Features: Looks, Colours and Sound",
        "paragraphs": [
          "The author describes live appearance selection for Ryan, Conrad and Alexander in the F2 Models tab, plus recolouring, PNG skins and configurable sound and reaction settings. Some looks add parts that may clip in extreme poses. Experimental drawing features remain unfinished. Use the original appearance when testing visual problems.",
          "For a first session, choose one visual change and leave the more experimental options alone. Check the same dragon standing and moving so you can tell whether a visual problem depends on a pose. A setting that looks right in the menu may need another check during a visit.",
          "A skin, a recolour and a replacement look are different kinds of customization. Start with the author's supplied choices before preparing your own assets. Use only artwork and audio you have permission to use; installing a mod does not transfer ownership of its characters or resources to you."
        ]
      },
      {
        "id": "installation",
        "heading": "Safe Installation and File Verification",
        "paragraphs": [
          "Before setup, close the game and preserve a dated save backup plus a record of your current installation. Run the unmodified Steam game once. Existing problems should be reproduced there first, rather than attributed to a plugin you have not yet installed."
        ],
        "steps": [
          {
            "heading": "Install the listed loader",
            "description": "The author tests MelonLoader 0.7.3 with the Mono game. Select DragNWash.exe in its installer, then launch and close the game to create Mods and UserData."
          },
          {
            "heading": "Merge the release folders",
            "description": "Extract the 4.0.0 package into the game folder, merging Mods and UserData. Check Mods/DragonWashExtras.dll and UserData/DragonWashExtras. Remove an older WasserFarbe.dll copy if present."
          },
          {
            "heading": "Use the author launch recommendation",
            "description": "The listing recommends -force-d3d11 in Steam Launch Options. Wait briefly on the title screen before testing F2 in a level."
          }
        ]
      },
      {
        "id": "first-test",
        "heading": "First Launch: Check One Feature at a Time",
        "paragraphs": [
          "Treat the first launch as a short check, using a disposable save. Confirm that the main menu opens, a visit loads, the settings menu responds and a new save reopens. If the game fails before the title screen, changing an appearance option will not solve the startup problem; inspect the loader stage first.",
          "Keep a record of the package name, download date, game build and loader version. That small record makes a later update much easier to diagnose. It also helps distinguish an older archive still in your downloads folder from the package currently installed.",
          "If a setting does not apply, try the original look and then one supplied alternative on the appropriate dragon. Do not keep adding new skins to solve an unrelated loading problem. Close the game before manually restoring a configuration backup so the running process does not overwrite it on exit."
        ]
      },
      {
        "id": "updates",
        "heading": "Updating After a Game Patch",
        "paragraphs": [
          "A game patch can change code that a community plugin calls. A loader may start correctly while one feature still breaks, so successful startup alone is not a compatibility certificate. Check both the author notes and a short visit before returning to a long playthrough.",
          "First test the game with optional mods disabled and a separate save. Then restore the loader and one plugin at a time. Keep the last known working configuration until the new setup has passed startup, visit and save/load checks. If the clean game fails too, follow official support rather than repeatedly reinstalling Extras.",
          "Avoid replacing loader files with a different mod's bundled versions. Endless and VR currently name BepInEx, while Extras uses MelonLoader. Shared game hooks and keyboard shortcuts can conflict even when the plugins affect different features. A mixed-loader setup needs explicit author guidance for those exact versions."
        ],
        "links": [
          {
            "label": "General mod compatibility checklist",
            "slug": "mods"
          },
          {
            "label": "Endless mode requirements",
            "slug": "drag-n-wash-endless-mod"
          },
          {
            "label": "VR guide and separate setup",
            "slug": "vr-mod"
          },
          {
            "label": "Official update overview",
            "slug": "updates"
          }
        ]
      },
      {
        "id": "troubleshooting",
        "heading": "Troubleshooting by Symptom",
        "paragraphs": [
          "Use the earliest failing step as your starting point. A missing plugin entry points toward installation or loader setup. A crash only when opening settings points toward a later interaction. A model problem on a single dragon is narrower than a game that cannot launch at all.",
          "Avoid sending an entire game folder to a support forum. A short description of the action that fails, your versions and a relevant error excerpt is more useful. Include whether the failure happens without the mod and whether it started immediately after an update.",
          "Read any diagnostic file before sharing it. Remove Steam IDs, account names, local usernames, private paths and tokens from logs or screenshots. The author requests a crash report for crashes and warns that the full loader log can contain your Steam ID. Automatic filtering is helpful, but review the final text yourself."
        ],
        "table": {
          "caption": "A practical isolation order",
          "columns": [
            "Symptom",
            "First check",
            "Next useful test"
          ],
          "rows": [
            [
              "No plugin loads",
              "Check the active game folder and loader startup",
              "Look for an extra nested archive folder or duplicate DLL"
            ],
            [
              "Startup crash",
              "Remove the newest change and retest",
              "Compare with a clean launch using a separate save"
            ],
            [
              "Settings cause a crash",
              "Check author launch recommendation",
              "Test the mod alone before restoring other plugins"
            ],
            [
              "A look clips or does not appear",
              "Select the original appearance",
              "Test one supplied look on its intended dragon"
            ],
            [
              "Several mods fail together",
              "Return to one working plugin",
              "Add one change between launches"
            ]
          ]
        }
      },
      {
        "id": "rollback",
        "heading": "Uninstall, Roll Back and Report Problems",
        "paragraphs": [
          "The author's removal instruction is to delete Mods/DragonWashExtras.dll. Optional cleanup removes UserData/DragonWashExtras and the DragonWashExtras section of UserData/MelonPreferences.cfg. Close the game and back up configuration before editing it; leave unrelated preferences intact.",
          "After removing the plugin, launch using a separate save and confirm that the symptom is gone. If you need your original progression, restore the pre-mod save rather than expecting uninstalling to reverse every saved change. Keep a copy of the experimental slot until you know the restoration worked.",
          "For a rollback, use an older package only if the author still provides it and identifies it as suitable for your game build. A familiar version number is not enough. Restoring an old DLL alongside new assets can create a mixed installation that neither release supports.",
          "Report reproducible issues on the author page, with the exact game and loader versions and the shortest sequence that causes the problem. For a key-required download error, ask the author about access. Do not seek keys from strangers or use repackaged files presented as a workaround."
        ]
      }
    ],
    "faq": [
      {
        "question": "Is Dragon Wash Extras official?",
        "answer": "No. It is an independent fan mod by Behemoth115, with its own support and release terms."
      },
      {
        "question": "Is the download free?",
        "answer": "The listing offers downloads, but access can change and players have reported a key requirement. Check the author's live download terms rather than assuming access."
      },
      {
        "question": "Which loader does it need?",
        "answer": "The current author instructions use MelonLoader, tested with 0.7.3, for the Windows Steam Mono game."
      },
      {
        "question": "Does it support the latest game build?",
        "answer": "Check the live author notes for your exact build. A listing update date does not establish compatibility with every game update."
      },
      {
        "question": "Can it run with other mods?",
        "answer": "Test it alone first. Different loaders, shared hooks and shortcuts can conflict; there is no universal compatibility guarantee."
      },
      {
        "question": "Where should I report a bug?",
        "answer": "Use the author release page. Include versions and a short reproduction, and remove personal identifiers before posting diagnostics."
      }
    ],
    "relatedSlugs": [
      "mods",
      "vr-mod",
      "drag-n-wash-endless-mod",
      "updates"
    ],
    "lastReviewed": "2026-11-26"
  },
  {
    "enabled": true,
    "slug": "drag-n-wash-mount-guide",
    "pageType": "guide",
    "navLabel": "Mount Guide",
    "title": "Drag'n Wash Mount Guide: Unlock, Use & Fix Problems",
    "description": "Learn when the Drag'n Wash mount appears, how to place and use it, which prompts matter, and how to recover from common level and softlock problems.",
    "keywords": [
      "Drag'n Wash mount",
      "Mount Guide guide"
    ],
    "primaryKeyword": "Drag'n Wash mount",
    "secondaryKeywords": [
      "Dragn Wash mount"
    ],
    "searchIntent": "The mount is a placeable object used during prompted dragon visits. Official hotfix notes confirm Conrad interactions on levels 8 and 14, but do not establish a universal first-unlock level. Follow the current visit's request and let placement finish before picking it up again.",
    "priority": "P1",
    "navVisible": false,
    "factsStatus": "verified",
    "sourceNotes": [
      "Reviewed November 26, 2026; source links and limitations are shown on the page."
    ],
    "hero": {
      "eyebrow": "Player guide",
      "heading": "Drag'n Wash Mount Guide",
      "lead": "The mount is a placeable object used during prompted dragon visits. Official hotfix notes confirm Conrad interactions on levels 8 and 14, but do not establish a universal first-unlock level. Follow the current visit's request and let placement finish before picking it up again."
    },
    "sections": [
      {
        "id": "appearance",
        "heading": "Where the Mount Appears",
        "paragraphs": [
          "Last reviewed: November 26, 2026. Level numbers below identify cases in the official patch notes, rather than a complete unlock schedule. If you are still in an earlier wash visit, the absence of the mount alone does not mean your save is broken.",
          "Use the task currently shown in your game as the immediate guide. Availability may depend on the visit and the build you are playing. There is no published threshold in the sources here that turns comfort into a guaranteed mount unlock, so do not grind an invented percentage or restart a route just because a guide promises an exact number."
        ],
        "table": {
          "caption": "Mount appearances supported by patch notes",
          "columns": [
            "Visit / level",
            "Character",
            "What is established",
            "Evidence"
          ],
          "rows": [
            [
              "Level 8",
              "Conrad",
              "Placement, arrival and request-order bugs were fixed",
              "Official Kobold Hotfix, September 13"
            ],
            [
              "Level 14",
              "Conrad",
              "A mount-related texture swap was fixed",
              "Official Kobold Hotfix, September 13"
            ],
            [
              "November build",
              "All dragons",
              "Mount and dismount animations were added",
              "Official Maintenance Update, November 5"
            ],
            [
              "First unlock",
              "Not specified",
              "Use the live visit prompt; no universal unlock table published",
              "Site guidance"
            ]
          ]
        },
        "externalLinks": [
          {
            "label": "Official patch announcements",
            "url": "https://steamcommunity.com/app/4739660/allnews/"
          },
          {
            "label": "November maintenance notes reproduced by SteamDB",
            "url": "https://steamdb.info/patchnotes/26443382/"
          }
        ]
      },
      {
        "id": "use",
        "heading": "How to Use the Mount During a Visit",
        "paragraphs": [
          "These are practical prompt-following steps, not a fixed sequence of hidden button combinations. Keep the current request visible and allow the scene to finish each transition. Use the control labels shown for your own input device rather than assuming a keyboard binding from a different version."
        ],
        "steps": [
          {
            "heading": "Read the active request",
            "description": "Finish the current dialogue and check which action the visit is asking for. Do not jump to a later task because you remember it from a previous run."
          },
          {
            "heading": "Place when the game allows it",
            "description": "Use the available placement interaction and the current valid location or prompt. If placement is refused, check positioning and the active task before repeatedly trying the same action."
          },
          {
            "heading": "Wait for the response",
            "description": "Let the dragon arrive or change position. Avoid immediately picking the object back up; rapid placement and pickup was involved in the historical level-8 arrival bug."
          },
          {
            "heading": "Complete the requested interaction",
            "description": "Respond to the current highlighted request, then wait for the task to advance. Only retrieve or move the object when the scene permits it."
          }
        ],
        "links": [
          {
            "label": "Input and tool overview",
            "slug": "controls-and-tools"
          }
        ]
      },
      {
        "id": "prompt-order",
        "heading": "Why Prompt Order Matters",
        "paragraphs": [
          "The September Kobold Hotfix addressed a Conrad level-8 softlock caused by completing another personal interaction before the mount step. That is a specific historical ordering bug. It does not establish a secret route requirement, and it should not be used as proof that every modern ordering difference will break a save.",
          "A useful habit is to finish one highlighted request and wait for acknowledgement before starting another. When dialogue or animation is still running, pause your inputs briefly. Repeatedly switching tools or moving the prop can make it harder to tell whether the original request actually completed.",
          "If the task does not move forward, note the exact request still on screen. Compare what it asks with the action you just performed. A full cleaning bar, a placed object and a completed personal request are separate checks; one does not necessarily substitute for another.",
          "This page focuses on the mount task. General cleaning coverage and comfort progression are covered elsewhere, so you can return to the broader visit loop when the mount-specific step is finished."
        ],
        "links": [
          {
            "label": "Understand the wider visit loop",
            "slug": "gameplay"
          }
        ]
      },
      {
        "id": "historical-fixes",
        "heading": "Conrad Levels 8 and 14: Historical Fixes",
        "paragraphs": [
          "For level 8, the official hotfix lists both a request-order softlock and Conrad failing to come to the window after very rapid placement and pickup. For level 14, it lists an unexpected Conrad texture change during a mount interaction. These are different failures: arrival, task progression and appearance need different observations.",
          "The November 5 maintenance notes additionally describe proper mount and dismount animations for every dragon. An animation fix is not a promise that every old save or modded scene will behave identically. Check your installed build before comparing a current scene with a video recorded before that patch.",
          "If a texture changes but the request still progresses, preserve a screenshot and continue on a separate save if you wish. If arrival or progression stops, avoid overwriting your last good slot. Your report should say which of those symptoms happened, rather than calling all three a mount softlock."
        ]
      },
      {
        "id": "not-working",
        "heading": "Mount Not Working: An Ordered Checklist",
        "paragraphs": [
          "Start with the simplest visible cause and change one thing at a time. If you are using mods, repeat the scene without them on a separate save before treating it as a base-game regression. A custom loop may select a visit with different assumptions from a normal story run.",
          "If you suspect a missed cleaning spot, inspect the visible dragon from another angle rather than continually moving the mount. If the player is physically trapped, treat movement recovery separately from task progression. That distinction prevents a tool aimed at the player's position from being mistaken for a repair to the scene's request state."
        ],
        "table": {
          "caption": "Match the symptom to the next check",
          "columns": [
            "Problem",
            "Check first",
            "Then try"
          ],
          "rows": [
            [
              "Mount not available",
              "Is this visit asking for it?",
              "Continue the current request; do not assume an unlock bug"
            ],
            [
              "Placement refused",
              "Active prompt and valid position",
              "Reposition once, then reread the request"
            ],
            [
              "Dragon not responding",
              "Dialogue or animation still running",
              "Wait; avoid rapid pickup and replacement"
            ],
            [
              "Task will not advance",
              "The highlighted request and completed actions",
              "Reload a separate pre-task slot if the sequence stays blocked"
            ],
            [
              "Player trapped",
              "Can you move independently of the task?",
              "Use Unstick Kobold during active play"
            ],
            [
              "Only a visual issue",
              "Does the task continue?",
              "Record the build, scene and screenshot"
            ]
          ]
        }
      },
      {
        "id": "recover",
        "heading": "Unstick, Reload or Restore a Backup",
        "paragraphs": [
          "Unstick Kobold is an official game-menu option introduced in the Kobold Hotfix. During active play it is the first recovery to consider when the player is caught in geometry. It is not documented as a way to rewrite visit objectives or repair an incompatible save.",
          "Use it once for a movement problem, then check whether you can return to the active request. If you can move but the request remains blocked, reload a separate save from before the placement sequence. Repeating Unstick cannot be assumed to reset the dragon or advance the task.",
          "Avoid using recovery controls during credits or ending transitions. Existing player reports warn about credits softlocks, and those transitions are not the same as being trapped during a wash. Keep a named pre-late-visit save so recovery does not require starting the whole game again.",
          "Before restoring a backup, close the game and preserve the failing slot separately. Confirm that the replacement belongs to the correct playthrough and build. Test loading before deleting either copy. If an update changes the save format, follow official instructions rather than manually editing fields based on an old tutorial."
        ],
        "links": [
          {
            "label": "Recovery and escape options",
            "slug": "how-to-escape"
          }
        ]
      },
      {
        "id": "versions",
        "heading": "Version Checks and Useful Bug Reports",
        "paragraphs": [
          "Compare your game build with the official announcements, and check whether optional mods were installed before or after the latest patch. Steam and itch distributions can update on different schedules. The storefront name alone does not tell another player which code or save version you are using.",
          "For a repeatable failure, record platform, game build, character, level number, active request, and the last action before it stopped. Include whether you placed and immediately retrieved the object. A short reproduction is more useful than a long list of unrelated controls you tried afterward.",
          "If the problem happens on an unmodified current build, report it through official channels. If it appears only with a mod, take the same reproduction to that author first. Do not post your full save publicly unless you have reviewed what it contains and are comfortable sharing it."
        ],
        "links": [
          {
            "label": "Check the game update overview",
            "slug": "updates"
          }
        ]
      }
    ],
    "faq": [
      {
        "question": "When does the mount unlock?",
        "answer": "Official notes establish Conrad interactions on levels 8 and 14, not a universal first unlock. Follow the request shown in your installed version."
      },
      {
        "question": "Which dragon uses it first?",
        "answer": "The cited notes name Conrad but do not establish the first user in every route. Treat the current visit as your guide."
      },
      {
        "question": "Why can I not place it?",
        "answer": "Check that the active request permits placement, that the location is valid and that dialogue or animation has finished. Avoid rapid placement and pickup."
      },
      {
        "question": "Is using it a hidden ending condition?",
        "answer": "The cited patch notes describe visit mechanics and fixes, not a hidden ending condition or a numerical comfort threshold."
      },
      {
        "question": "Do I have to restart if it gets stuck?",
        "answer": "Try movement recovery for geometry problems or reload a pre-task save for a blocked request. Preserve your current slot before restoring backups."
      },
      {
        "question": "Does Unstick Kobold reset the task?",
        "answer": "It is a movement recovery option, not a documented objective reset. If the task remains blocked, return to a separate pre-task save."
      }
    ],
    "relatedSlugs": [
      "controls-and-tools",
      "how-to-escape",
      "gameplay",
      "updates"
    ],
    "lastReviewed": "2026-11-26"
  },
  {
    "enabled": true,
    "slug": "drag-n-wash-steam-workshop",
    "pageType": "guide",
    "navLabel": "Steam Workshop",
    "title": "Drag'n Wash Steam Workshop: Status & Plans",
    "description": "Check the current Drag'n Wash Steam Workshop status, what the developer has officially announced, what remains unconfirmed, and how mods work today.",
    "keywords": [
      "Drag'n Wash Steam Workshop",
      "Steam Workshop guide"
    ],
    "primaryKeyword": "Drag'n Wash Steam Workshop",
    "secondaryKeywords": [
      "Dragn Wash Steam Workshop"
    ],
    "searchIntent": "As of November 26, 2026, Steam Workshop is announced as a development priority, with no confirmed release date in the announcements reviewed. A public Workshop launch could not be established through the accessible official pages. Current community downloads should not be treated as Workshop subscriptions.",
    "priority": "P1",
    "navVisible": false,
    "factsStatus": "verified",
    "sourceNotes": [
      "Reviewed November 26, 2026; source links and limitations are shown on the page."
    ],
    "hero": {
      "eyebrow": "Player guide",
      "heading": "Drag'n Wash Steam Workshop Status",
      "lead": "As of November 26, 2026, Steam Workshop is announced as a development priority, with no confirmed release date in the announcements reviewed. A public Workshop launch could not be established through the accessible official pages. Current community downloads should not be treated as Workshop subscriptions."
    },
    "sections": [
      {
        "id": "status",
        "heading": "Workshop Status: Announced, Launch Not Confirmed",
        "paragraphs": [
          "Last reviewed: November 26, 2026. The official Future of Drag'n Wash announcement places Workshop support first among development priorities. The November maintenance notes describe polish, animations and save-system changes, without announcing a Workshop launch or a release date.",
          "The Steam store and Community Hub can require an adult account login. The official Steam news API was also checked and returned the November maintenance post as its newest announcement, with no Workshop launch notice. This page reports the announced plan and no confirmed date; check your signed-in Steam view for any newer availability."
        ],
        "table": {
          "caption": "Current status at a glance",
          "columns": [
            "Question",
            "Status on November 26, 2026"
          ],
          "rows": [
            [
              "Official support plan?",
              "Yes; Workshop named a priority"
            ],
            [
              "Public launch verified?",
              "No launch confirmed in the accessible announcements reviewed"
            ],
            [
              "Confirmed release date?",
              "None in the reviewed announcements"
            ],
            [
              "Current mod route",
              "Independent author releases with their own loaders"
            ],
            [
              "Next check",
              "Signed-in Steam store, Community Hub and official news"
            ]
          ]
        },
        "externalLinks": [
          {
            "label": "Open the official Steam store",
            "url": "https://store.steampowered.com/app/4739660/Dragn_Wash/"
          },
          {
            "label": "Read Steam announcements",
            "url": "https://steamcommunity.com/app/4739660/allnews/"
          },
          {
            "label": "Check the developer itch.io page",
            "url": "https://gatordragongames.itch.io/dragnwash"
          }
        ]
      },
      {
        "id": "timeline",
        "heading": "Official Announcement Timeline",
        "paragraphs": [
          "Keep announcements separate from expectations. A stated priority tells you what the team intends to work on; it does not give an installation method, a delivery date or a promise that existing plugins will become compatible automatically.",
          "The September statement also places later content plans after the Workshop update, without specifying their exact nature. Do not turn that order into a calendar date or a confirmed list of new characters. The maintenance post's reference to larger work is similarly not a schedule.",
          "The November notes matter to existing mod users because the underlying game and save system changed. A plugin published before that update needs its own compatibility check even while Workshop remains a future-facing announcement."
        ],
        "externalLinks": [
          {
            "label": "Maintenance Update notes and original Steam link",
            "url": "https://steamdb.info/patchnotes/26443382/"
          }
        ],
        "table": {
          "caption": "Announcements relevant to mod support",
          "columns": [
            "Date",
            "Announcement",
            "What it establishes"
          ],
          "rows": [
            [
              "September 15, 2026 (Steam display; September 16 UTC)",
              "Future of Drag'n Wash",
              "Workshop support is the first priority and requires development work"
            ],
            [
              "November 5, 2026",
              "Maintenance Update",
              "Polish, bug fixes, animations and save versioning changes; no Workshop release date stated"
            ],
            [
              "November 26, 2026",
              "This status review",
              "Check the live official channels for any newer launch notice"
            ]
          ]
        }
      },
      {
        "id": "confirmed",
        "heading": "Confirmed Plans and Open Questions",
        "paragraphs": [
          "The practical distinction is between the goal of making modding easier and the tools players can use today. A future support plan does not define a file format. An author distributing a custom appearance today does not demonstrate that an official uploader or character editor has shipped.",
          "For planning, keep your current installation reversible. If you want to create assets, keep editable originals and a clear record of permissions. Waiting for official format documentation is more useful than building a package around an assumed uploader that may work differently."
        ],
        "table": {
          "caption": "Read the plan without filling in missing details",
          "columns": [
            "Topic",
            "Established",
            "Still unspecified in reviewed announcements"
          ],
          "rows": [
            [
              "Priority",
              "Workshop support is a stated development priority",
              "Delivery date and rollout stages"
            ],
            [
              "Modding goal",
              "The developer wants the game easier to mod",
              "Exact API, loader integration and supported file formats"
            ],
            [
              "Custom dragons",
              "Community customization projects exist",
              "Official creation and upload workflow"
            ],
            [
              "Distribution",
              "Workshop support is planned",
              "Submission, moderation and approval rules"
            ],
            [
              "Existing mods",
              "Independent author releases are available",
              "Automatic migration or compatibility promises"
            ]
          ]
        }
      },
      {
        "id": "mods-now",
        "heading": "How Mods Work Today",
        "paragraphs": [
          "Current community projects are obtained from their authors, with requirements chosen by those authors. Downloading an itch.io archive, installing a loader and checking a plugin is a different workflow from subscribing to a Steam Workshop item. Steam ownership alone does not install those independent projects.",
          "Endless focuses on post-story replay and a targeted save-repair claim. Extras focuses on configurable appearance and reaction features. VR changes headset interaction. Each has a separate release history, so read the exact project's notes instead of treating a general mod roundup as its installer manual.",
          "The loader distinction matters: the Endless author specifies BepInEx 5 Mono, Extras lists MelonLoader, and the current VR page also has its own BepInEx-based package requirements. Different loaders and game hooks mean that combining these projects requires more than placing all downloads together."
        ],
        "links": [
          {
            "label": "General community mod checklist",
            "slug": "mods"
          },
          {
            "label": "Post-ending Endless Mod guide",
            "slug": "drag-n-wash-endless-mod"
          },
          {
            "label": "Extras features and setup",
            "slug": "dragon-wash-extras-mod"
          },
          {
            "label": "Separate VR installation guide",
            "slug": "vr-mod"
          }
        ]
      },
      {
        "id": "could-change",
        "heading": "What Workshop Could Change",
        "paragraphs": [
          "In games that implement it, Workshop can provide a central place to browse community items and manage subscriptions. Those are general distribution possibilities, not confirmed Drag'n Wash features. The game developer still determines which kinds of item the game understands and how they are loaded.",
          "Even after a Workshop launch, a supported item would still need to match the game's accepted format and current version. A code plugin, a texture package and an authored scene may have different requirements. Do not assume that a desktop DLL can be uploaded unchanged or that a Workshop item can replace every external loader.",
          "Automatic delivery also differs from automatic compatibility. A downloaded update can still change behavior or require a new save. Continue keeping backups and reading item notes if official support arrives; a centralized distribution channel does not remove the need to understand what a modification changes."
        ]
      },
      {
        "id": "check-status",
        "heading": "How to Check the Live Status",
        "paragraphs": [
          "Use your own signed-in Steam view when the public browser shows a login gate. Check the exact game's app ID, 4739660, so a similarly named game or a generic Workshop landing page is not mistaken for this game's support."
        ],
        "steps": [
          {
            "heading": "Open the game on Steam",
            "description": "Check its store and Community Hub navigation for a game-specific Workshop entry. If access requires login, use your own account and preferences; a sign-in screen does not settle the release status."
          },
          {
            "heading": "Read the newest official announcement",
            "description": "Look for an explicit released or available statement and instructions tied to this game. Distinguish a development update from a launch announcement."
          },
          {
            "heading": "Verify an actual supported workflow",
            "description": "If a launch is announced, follow the official game-specific instructions. Until then, use author installation notes for external mods rather than looking for a subscription button on an itch archive."
          },
          {
            "heading": "Cross-check the developer page",
            "description": "Review official itch.io updates and game version details. Keep a note of the date and announcement you used, especially if Steam and itch builds differ."
          }
        ]
      },
      {
        "id": "safety",
        "heading": "Use Current Mods Safely While Waiting",
        "paragraphs": [
          "Download from trusted author releases, own the game and keep a save backup outside the live folder. Record the files and launch options you change. Test each plugin on a disposable slot before returning to a route you care about.",
          "After a game update, start with the clean game and restore one compatible mod at a time. If the loader starts but a feature fails, check that feature separately. Save-system changes deserve particular care: restoring the same plugin DLL does not prove an older repair routine understands a newer save.",
          "Avoid sites that offer a Workshop unlocker, a guaranteed release-date download or a converted plugin without the author's explanation. An official announcement will identify the supported process. A community project's presence on a popular host does not make it endorsed by the developer.",
          "If Workshop eventually launches, wait for each author to explain whether their project moves there, stays external or needs replacement. There is no confirmed automatic migration process in the reviewed plan. Keep your original install notes until the new workflow is working."
        ],
        "links": [
          {
            "label": "Game patches and update context",
            "slug": "updates"
          }
        ]
      }
    ],
    "faq": [
      {
        "question": "Is Drag'n Wash Steam Workshop released?",
        "answer": "The reviewed announcements establish a plan, but no public launch was confirmed during this review. Check the signed-in official Steam pages for a newer release notice."
      },
      {
        "question": "What is the Workshop release date?",
        "answer": "No confirmed date appears in the announcements reviewed as of November 26, 2026. Priority language is not a release schedule."
      },
      {
        "question": "Can I subscribe to the current itch.io mods?",
        "answer": "An itch.io download is not a Workshop subscription. Follow each author's loader and installation instructions."
      },
      {
        "question": "Does the plan confirm custom dragons?",
        "answer": "It does not specify an official custom-dragon creation or upload workflow. Extras' community appearance features are separate."
      },
      {
        "question": "Will existing mods move automatically?",
        "answer": "No automatic migration is confirmed. Each author will need to explain whether and how their project uses official support."
      },
      {
        "question": "Where should I look for official updates?",
        "answer": "Use the game's Steam store, Community Hub announcements and the developer's itch.io page. Read a launch notice before following subscription instructions."
      }
    ],
    "relatedSlugs": [
      "updates",
      "mods",
      "drag-n-wash-endless-mod",
      "dragon-wash-extras-mod"
    ],
    "lastReviewed": "2026-11-26"
  }
];
