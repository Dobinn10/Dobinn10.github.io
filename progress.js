// ─────────────────────────────────────────────────────────────
//  Rimal progress board — THE ONLY FILE YOU NEED TO EDIT
//  (Rimal was called Barycenter until version 0.7)
// ─────────────────────────────────────────────────────────────
//  How to update:
//   • Move a milestone between columns by changing its `status`:
//       "done"  ·  "in-progress"  ·  "planned"
//   • Tick a single feature by putting  ✓  in front of it, e.g.
//       "✓ Tables you can tab through"
//     (features without ✓ show as not done yet)
//   • Change `updated` to today's date, and `currentVersion` to the newest
//     released version (shown on the front page and in the board's stats).
//     `testingVersion` is the build being tested right now; write "" when
//     nothing is being tested.
//   • `seraiVersion` is the newest version of Serai, the Android app.
//     `seraiWindowsVersion` is the newest version of Serai for Windows;
//     `seraiWindowsTesting` is true while that version is still being tested.
//   • Swedish: write the Swedish text after a " | " on the same line, e.g.
//       "✓ Tables you can tab through | Tabeller där Tab hoppar mellan cellerna"
//     (if there's no " | ", the English text is shown in Swedish too)
//  Keep the commas and quote marks as they are.
//  This file is public: list features only, never personal notes.
// ─────────────────────────────────────────────────────────────

window.RIMAL = {
  updated: "1 December 2026 | 1 december 2026",
  currentVersion: "0.7.8",
  testingVersion: "0.8.2",
  seraiVersion: "1.0.13",
  seraiWindowsVersion: "1.2.3",
  seraiWindowsTesting: true,

  milestones: [
    // ── Done ─────────────────────────────────────────────────
    {
      status: "done",
      version: "v0.1",
      title: "Foundations | Grunden",
      summary: "A real Windows app for plain markdown notes. | En riktig Windows-app för vanliga markdown-anteckningar.",
      features: [
        "✓ Windows app that only ever touches the notes folder you pick | Windows-app som bara rör mappen med anteckningar som du väljer",
        "✓ Markdown editor with live preview | Markdown-redigerare med direkt förhandsvisning",
        "✓ Search across every note | Sök i alla anteckningar",
        "✓ A short daily check-in, saved as a journal note | En kort daglig incheckning, sparad som en dagboksanteckning",
        "✓ Light and dark mode | Ljust och mörkt läge",
        "✓ Deleted notes go to the Recycle Bin | Raderade anteckningar hamnar i papperskorgen",
        "✓ Windows-style shortcuts for headings, lists and formatting | Kortkommandon som i Windows för rubriker, listor och formatering",
        "✓ Installer built automatically on every update | Installationsprogrammet byggs automatiskt vid varje uppdatering",
      ],
    },
    {
      status: "done",
      version: "v0.2",
      title: "Polish | Finputs",
      summary: "Word-like lists, a big search box and colour schemes. | Listor som i Word, en stor sökruta och färgteman.",
      features: [
        "✓ Ctrl+P opens a large centred search with highlighted matches | Ctrl+P öppnar en stor sökruta mitt på skärmen, med träffarna markerade",
        "✓ Status line: saved state, word and character count | Statusrad som visar om allt är sparat, och antal ord och tecken",
        "✓ Lists that behave like Word (1, 1.1, 1.2 …, Tab and Shift+Tab) | Listor som fungerar som i Word (1, 1.1, 1.2 …, Tab och Shift+Tab)",
        "✓ Web links, edited with Ctrl+K | Webblänkar som redigeras med Ctrl+K",
        "✓ Colour schemes: Cream, Paper, Graphite and Space | Färgteman: Cream, Paper, Graphite och Space",
        "✓ App size and note text size controls | Inställningar för appens storlek och textstorleken",
      ],
    },
    {
      status: "done",
      version: "v0.3",
      title: "Tags instead of folders | Taggar i stället för mappar",
      summary: "Notes are grouped by tags and connected by links. | Anteckningar grupperas med taggar och kopplas ihop med länkar.",
      features: [
        "✓ Info panel on every note: + adds a tag, @ adds a link | Infopanel på varje anteckning: + lägger till en tagg, @ lägger till en länk",
        "✓ Tag families with subtags, like +school/physics | Taggfamiljer med undertaggar, till exempel +skola/fysik",
        "✓ Sidebar tag tree with icons, colours and an Inbox | Taggträd i sidofältet med ikoner, färger och en inkorg",
        "✓ Rename, move, merge and delete tags everywhere at once | Byt namn på, flytta, slå ihop och radera taggar överallt på en gång",
        "✓ Search filters: +tag, edited:7d, created:2026-03, untagged | Sökfilter: +tagg, edited:7d, created:2026-03, untagged",
        "✓ Backlinks: see which notes link to the one you're reading | Bakåtlänkar: se vilka anteckningar som länkar till den du läser",
        "✓ Select several notes or tags and act on them together | Markera flera anteckningar eller taggar och hantera dem på en gång",
        "✓ Note width: narrow, medium or wide | Anteckningsbredd: smal, mellan eller bred",
        "✓ The Ringed B logo as the app's icon | Den ringade B-logotypen som appens ikon",
        "✓ Sandstone colour scheme, the new default | Färgtemat Sandstone, det nya standardtemat",
      ],
    },

    {
      status: "done",
      version: "v0.3.1–0.3.10",
      title: "Fine-tuning and extras | Finjustering och extra",
      summary: "Ten rounds of fixes and small extras from testing. | Tio omgångar med rättningar och små extrafunktioner efter testning.",
      features: [
        "✓ Tags that start with a number | Taggar som börjar med en siffra",
        "✓ Merge several tags into one | Slå ihop flera taggar till en",
        "✓ Rename the notes folder | Byt namn på mappen med anteckningar",
        "✓ Check-in history shows mood and energy, not just answers | Tidigare incheckningar visar humör och energi, inte bara svaren",
        "✓ Sleep hours only accept sensible values | Antal sovtimmar tar bara emot rimliga värden",
        "✓ Recycle Bin inside the app | Papperskorg inne i appen",
        "✓ Sidebar you can resize or hide (Ctrl+\\) | Sidofält som går att göra bredare, smalare eller dölja (Ctrl+\\)",
        "✓ Keyboard control in the sidebar: arrow keys, Enter, F2 and Delete | Styr sidofältet med tangentbordet: piltangenter, Enter, F2 och Delete",
        "✓ Undo notice after deleting notes or changing tags | Ångra-ruta efter att du raderat anteckningar eller ändrat taggar",
        "✓ New colour schemes Sage and Nebula, with matching headings | Nya färgteman, Sage och Nebula, med rubriker i matchande färger",
        "✓ Duplicate a note | Duplicera en anteckning",
        "✓ Slim scrollbars in the colour scheme's colours | Smala rullningslister i färgtemats färger",
        "✓ Smoother keyboard moves in the sidebar | Smidigare tangentbordsstyrning i sidofältet",
        "✓ Scrollbars fade away when you stop scrolling | Rullningslister som tonar bort när du slutar rulla",
        "✓ The keyboard works again right after menus and windows close | Tangentbordet fungerar direkt igen när menyer och fönster stängs",
      ],
    },

    {
      status: "done",
      version: "v0.4 · Phase 1 | v0.4 · Fas 1",
      title: "Ribbon and shortcuts | Menyband och kortkommandon",
      summary: "Everything one click or one shortcut away. Released as 0.4.6. | Allt bara ett klick eller ett kortkommando bort. Släppt som 0.4.6.",
      features: [
        "✓ Ribbon at the top like Word, with Home, Insert and View tabs | Menyband högst upp som i Word, med flikarna Start, Infoga och Visa",
        "✓ Hide the ribbon with Ctrl+F1, from the View tab or in settings | Dölj menybandet med Ctrl+F1, från fliken Visa eller i inställningarna",
        "✓ A shortcut for every button, shown when you hover over it | Ett kortkommando för varje knapp, som visas när du håller muspekaren över den",
        "✓ Command search with Ctrl+Shift+P | Sök bland kommandon med Ctrl+Shift+P",
        "✓ Alt key tips like Word (Alt, H, 1 for bold) | Bokstavstips med Alt som i Word (Alt, H, 1 för fetstil)",
        "✓ Bold, italic and more across several lines or list items | Fetstil, kursiv med mera över flera rader eller listpunkter",
        "✓ Smoother checkboxes, quotes, numbered lists and find bar | Smidigare kryssrutor, citat, numrerade listor och sökfält",
      ],
    },

    {
      status: "done",
      version: "v0.4 · Phase 2 | v0.4 · Fas 2",
      title: "View modes and a ribbon that adapts | Visningslägen och ett menyband som anpassar sig",
      summary: "Choose how a note looks while you work. | Välj hur en anteckning ser ut medan du arbetar.",
      features: [
        "✓ Three view modes: Source, Live preview and Reading | Tre visningslägen: källkod, direktvisning och läsläge",
        "✓ Switch from the View tab or with a shortcut, remembered after restart | Växla från fliken Visa eller med ett kortkommando, och valet sparas",
        "✓ Show spaces and line ends in Source | Visa mellanslag och radslut i källkodsläget",
        "✓ Reading mode locks the text, but checkboxes still tick | Läsläget låser texten, men kryssrutor går fortfarande att bocka i",
        "✓ The ribbon folds into menus in narrow windows, like Word | Menybandet fälls ihop till menyer i smala fönster, som i Word",
      ],
    },

    {
      status: "done",
      version: "v0.4 · Phase 3 | v0.4 · Fas 3",
      title: "Formatting selected text | Formatera markerad text",
      summary: "Quick formatting right where you select. Released as 0.4.16. | Snabb formatering precis där du markerar. Släppt som 0.4.16.",
      features: [
        "✓ A small toolbar next to selected text, with more tools under … | Ett litet verktygsfält bredvid markerad text, med fler verktyg under …",
        "✓ Text size for selected words, like Word's sizes | Textstorlek för markerade ord, med Words storlekar",
        "✓ Align text left, centre or right | Justera text till vänster, mitten eller höger",
        "✓ Type / for a menu of every command | Skriv / för en meny med alla kommandon",
        "✓ Choose in settings which of these tools you want | Välj i inställningarna vilka av verktygen du vill ha",
      ],
    },

    {
      status: "done",
      version: "v0.4 · Phase 4 | v0.4 · Fas 4",
      title: "Learning the keys | Lär dig tangenterna",
      summary: "A built-in manual for everything Barycenter can do. Released as 0.4.17. | En inbyggd manual för allt Barycenter kan. Släppt som 0.4.17.",
      features: [
        "✓ Manual with every shortcut and short how-tos, opened with F1 | Manual med alla kortkommandon och korta guider, öppnas med F1",
        "✓ A tidy list of the most useful shortcuts on the start screen | En prydlig lista med de mest användbara kortkommandona på startskärmen",
      ],
    },

    {
      status: "done",
      version: "v0.5 · Phase 1 | v0.5 · Fas 1",
      title: "Links and footnotes in the text | Länkar och fotnoter i texten",
      summary: "Connect notes right where you write, and cite your sources. Released as 0.5.4. | Koppla ihop anteckningar precis där du skriver, och ange dina källor. Släppt som 0.5.4.",
      features: [
        "✓ Link words in the text to a note with Ctrl+K or by typing [[ | Länka ord i texten till en anteckning med Ctrl+K eller genom att skriva [[",
        "✓ Footnotes for sources, numbered automatically | Fotnoter för källor, som numreras automatiskt",
        "✓ An APA 7 box that writes the reference for you | En APA 7-ruta som skriver referensen åt dig",
        "✓ A References tab on the ribbon | En Referenser-flik i menybandet",
        "✓ A warning before deleting a note other notes link to | En varning innan du raderar en anteckning som andra länkar till",
      ],
    },

    {
      status: "done",
      version: "v0.5 · Phase 2 | v0.5 · Fas 2",
      title: "Images | Bilder",
      summary: "Pictures inside your notes, handled like in Word. Released as 0.5.10. | Bilder i dina anteckningar, som i Word. Släppt som 0.5.10.",
      features: [
        "✓ Paste or drag in images, resize, align and crop them | Klistra in eller dra in bilder, ändra storlek, justera och beskär",
        "✓ Captions that follow the image's alignment and can be links | Bildtexter som följer bildens justering och kan vara länkar",
        "✓ A clean-up button for images no note uses | En rensningsknapp för bilder som ingen anteckning använder",
      ],
    },
    {
      status: "done",
      version: "v0.5 · Phase 3 | v0.5 · Fas 3",
      title: "Link cards and videos | Länkkort och videor",
      summary: "Live previews of web pages inside notes. Released as 0.5.10. | Levande förhandsvisningar av webbsidor i anteckningarna. Släppt som 0.5.10.",
      features: [
        "✓ Web links shown as preview cards, with the site's logo | Webblänkar som förhandsvisningskort, med webbplatsens logga",
        "✓ YouTube videos that play inside a note | YouTube-videor som spelas upp i anteckningen",
        "✓ Paste a link as a link, a card or a video | Klistra in en länk som länk, kort eller video",
      ],
    },
    {
      status: "done",
      version: "v0.5 · Phase 4 | v0.5 · Fas 4",
      title: "Tables | Tabeller",
      summary: "Tables that feel like Word. Released as 0.5.19. | Tabeller som känns som i Word. Släppt som 0.5.19.",
      features: [
        "✓ Insert a table by size, Tab between cells | Infoga en tabell i vald storlek, hoppa mellan celler med Tab",
        "✓ Add or remove rows and columns, and switch the header row on or off | Lägg till eller ta bort rader och kolumner, och slå på eller av rubrikraden",
        "✓ Paste cells straight from Excel | Klistra in celler direkt från Excel",
        "✓ Drag column widths; wide tables scroll sideways | Dra i kolumnbredderna; breda tabeller rullar i sidled",
        "✓ Pictures, formatting and text sizes inside cells | Bilder, formatering och textstorlekar i cellerna",
        "✓ Line up each cell's text with a 3 × 3 grid | Placera texten i varje cell med ett rutnät på 3 × 3",
      ],
    },
    {
      status: "done",
      version: "v0.5 · Phase 5 | v0.5 · Fas 5",
      title: "Maths | Matematik",
      summary: "Formulas and calculations, written like in Word. Released as 0.5.29. | Formler och uträkningar, skrivna som i Word. Släppt som 0.5.29.",
      features: [
        "✓ Maths with LaTeX, shown as finished formulas | Matematik med LaTeX, som visas som färdiga formler",
        "✓ Calculations lined up on the = sign, like Word | Uträkningar uppställda efter likhetstecknet, som i Word",
        "✓ An Equation tab with common symbols and structures (Alt+=) | En ekvationsflik med vanliga symboler och uppställningar (Alt+=)",
        "✓ Shortcuts like \\alpha for α, right in normal text | Genvägar som \\alpha för α, direkt i vanlig text",
        "✓ A live preview right under the equation you're writing | En direkt förhandsvisning precis under ekvationen du skriver",
        "✓ Time left on the start screen: a life in weeks | Tid kvar på startskärmen: ett liv i veckor",
      ],
    },
    {
      status: "done",
      version: "v0.5.30 · Pages | v0.5.30 · Sidor",
      title: "Habits and time | Vanor och tid",
      summary: "Two new pages next to the notes, switched with Alt+1, 2 and 3. | Två nya sidor bredvid anteckningarna, som du växlar mellan med Alt+1, 2 och 3.",
      features: [
        "✓ A page bar on the left: Notes, Habits and Time | Ett sidfält till vänster: Anteckningar, Vanor och Tid",
        "✓ Habits as yes / no, counts, minutes or your own unit, with daily or weekly goals | Vanor som ja / nej, antal, minuter eller egen enhet, med mål per dag eller vecka",
        "✓ A calm “This week” board, a year heatmap and progress graphs | En lugn tavla för ”Den här veckan”, en värmekarta över året och grafer över framstegen",
        "✓ Time tracking with your own categories, colours and icons | Tidsregistrering med egna kategorier, färger och ikoner",
        "✓ Start and stop timers, or add time afterwards by hand | Starta och stoppa timers, eller lägg till tid i efterhand",
        "✓ A 24-hour day view, plus week, month and year bar charts | En dygnsvy på 24 timmar, plus stapeldiagram för vecka, månad och år",
        "✓ Saved as their own files in the notes folder | Sparas som egna filer i mappen med anteckningar",
      ],
    },
    {
      status: "done",
      version: "v0.5.31 · Check-up | v0.5.31 · Genomgång",
      title: "A big code review | En stor kodgranskning",
      summary: "The whole app read through and made sturdier. Looks and works as before. | Hela appen genomläst och gjord stabilare. Ser ut och fungerar som förut.",
      features: [
        "✓ Closing the window saves your last words first | När fönstret stängs sparas dina sista ord först",
        "✓ Safer saving: a note is fully on the disk before it replaces the old one | Säkrare sparande: en anteckning ligger helt på disken innan den ersätter den gamla",
        "✓ The browser's own keys, like F5, no longer do anything odd | Webbläsarens egna tangenter, som F5, gör inte längre något konstigt",
        "✓ Enter in a box presses the button you're on | Enter i en ruta trycker på knappen du står på",
        "✓ Fixes for tables, footnotes and link cards | Rättningar för tabeller, fotnoter och länkkort",
        "✓ 233 automatic checks, and 78 screens compared pixel by pixel | 233 automatiska kontroller, och 78 skärmbilder som jämförs pixel för pixel",
      ],
    },

    {
      status: "done",
      version: "v0.5.32–0.5.34 · Before 0.6 | v0.5.32–0.5.34 · Före 0.6",
      title: "Focus mode and small wishes | Fokusläge och små önskemål",
      summary: "A batch of wishes before the big 0.6. Released as 0.5.34. | En omgång önskemål före den stora 0.6. Släppt som 0.5.34.",
      features: [
        "✓ Focus mode: focus rounds and rests, logged as tracked time | Fokusläge: fokusomgångar och pauser, som sparas som registrerad tid",
        "✓ Soft sounds when a round ends, with a volume control | Mjuka ljud när en omgång tar slut, med volymreglage",
        "✓ A small timer in the top corner on every page | En liten timer i hörnet uppe till höger på varje sida",
        "✓ The start screen can count down to a goal instead of a life | Startskärmen kan räkna ner till ett mål i stället för ett liv",
        "✓ Habits get descriptions, and a right-click menu | Vanor får beskrivningar och en högerklicksmeny",
        "✓ Faint guide lines in the week, month and year charts | Svaga stödlinjer i diagrammen för vecka, månad och år",
        "✓ Zoom in on the Time page's day view | Zooma in i dagsvyn på sidan Tid",
        "✓ Ctrl+Z undoes adding or removing a tag or link | Ctrl+Z ångrar när du lägger till eller tar bort en tagg eller länk",
        "✓ Deleting a note goes back to the one you had open before | När du raderar en anteckning går du tillbaka till den du hade öppen innan",
      ],
    },
    {
      status: "done",
      version: "v0.6 · Phase 1 | v0.6 · Fas 1",
      title: "Templates | Mallar",
      summary: "Start new notes from ready-made layouts. Released in 0.6.10. | Börja nya anteckningar från färdiga upplägg. Släppt i 0.6.10.",
      features: [
        "✓ A Templates folder, and New note from template with Ctrl+Shift+N | En mallmapp, och Ny anteckning från mall med Ctrl+Shift+N",
        "✓ Starter templates, like a book or a movie review | Färdiga mallar, till exempel för en bok- eller filmrecension",
        "✓ Placeholders like today's date fill themselves in | Platshållare som dagens datum fylls i av sig själva",
      ],
    },
    {
      status: "done",
      version: "v0.6 · Phase 2 | v0.6 · Fas 2",
      title: "Note layouts | Anteckningslayouter",
      summary: "Some notes get a layout of their own. Released in 0.6.10. | Vissa anteckningar får en egen layout. Släppt i 0.6.10.",
      features: [
        "✓ Review layout with a cover, a rating, the release date and the genre | Recensionslayout med omslag, betyg, utgivningsdatum och genre",
        "✓ Person layout for the people in your notes | Personlayout för människorna i dina anteckningar",
        "✓ Switch a note's layout from the View tab | Byt en antecknings layout från fliken Visa",
        "✓ Search by layout, type or rating | Sök efter layout, typ eller betyg",
      ],
    },
    {
      status: "done",
      version: "v0.6 · Phase 3 | v0.6 · Fas 3",
      title: "Card overview | Kortöversikt",
      summary: "A start screen with tags and notes as cards. Released in 0.6.10. | En startskärm med taggar och anteckningar som kort. Släppt i 0.6.10.",
      features: [
        "✓ Tag cards with icon, colour and note count | Taggkort med ikon, färg och antal anteckningar",
        "✓ Recently edited notes as cards, with a preview | Senast ändrade anteckningar som kort, med förhandsvisning",
        "✓ A page per tag, with its subtags and sorting | En sida per tagg, med undertaggar och sortering",
        "✓ Back to the overview with Alt+Home or from the sidebar | Tillbaka till översikten med Alt+Home eller från sidofältet",
      ],
    },
    {
      status: "done",
      version: "v0.6 · Phase 4 | v0.6 · Fas 4",
      title: "Check-in chart | Diagram över incheckningar",
      summary: "See how the days add up. Released in 0.6.10. | Se hur dagarna hänger ihop. Släppt i 0.6.10.",
      features: [
        "✓ A chart over 7, 30 or 90 days, or dates you pick | Ett diagram över 7, 30 eller 90 dagar, eller datum du väljer",
        "✓ Track your own metrics in the check-in | Följ dina egna mätvärden i incheckningen",
        "✓ Switch each line on and off | Slå på och av varje linje",
        "✓ Coloured dots that show how good a value is | Färgade prickar som visar hur bra ett värde är",
      ],
    },
    {
      status: "done",
      version: "v0.6 · Phase 5 | v0.6 · Fas 5",
      title: "Tabs and split view | Flikar och delad vy",
      summary: "Several notes open at once. Released in 0.6.10. | Flera anteckningar öppna samtidigt. Släppt i 0.6.10.",
      features: [
        "✓ Open notes as tabs along the top | Öppna anteckningar som flikar längst upp",
        "✓ Two notes side by side (Ctrl+Shift+K) | Två anteckningar sida vid sida (Ctrl+Shift+K)",
        "✓ Ctrl+Shift+T reopens a tab you closed | Ctrl+Shift+T öppnar en flik du stängt",
        "✓ An outline of the note's headings beside it, to jump around | En översikt över anteckningens rubriker bredvid, för att hoppa runt",
      ],
    },
    {
      status: "done",
      version: "v0.6.10 · Extras | v0.6.10 · Extra",
      title: "Backups and quick notes | Säkerhetskopior och snabbanteckningar",
      summary: "Built on the side and released together with 0.6. | Byggt vid sidan om och släppt tillsammans med 0.6.",
      features: [
        "✓ Daily backups to a folder you pick, kept for days, weeks and months | Dagliga säkerhetskopior till en mapp du väljer, sparade i dagar, veckor och månader",
        "✓ Routine habits with steps, ticked one at a time | Rutinvanor med steg som bockas av ett i taget",
        "✓ Quick notes from a key that works anywhere in Windows | Snabbanteckningar från en tangent som fungerar överallt i Windows",
        "✓ Search for notes that still have unticked boxes | Sök efter anteckningar som fortfarande har tomma kryssrutor",
      ],
    },

    {
      status: "done",
      version: "v0.7 · New look and name | v0.7 · Nytt utseende och namn",
      title: "Desert glass, and the name Rimal | Ökenglas, och namnet Rimal",
      summary: "The whole app restyled in the desert look of this website, and renamed Rimal. Released as 0.7.8. | Hela appen fick ökenutseendet från den här webbplatsen och bytte namn till Rimal. Släppt som 0.7.8.",
      features: [
        "✓ Six desert colour schemes, each by day and by night, with Moonlit Dunes as the default | Sex färgteman från öknen, vart och ett för dag och natt, med Moonlit Dunes som standard",
        "✓ Frosted glass panels over the desert (Mirage), or solid ones (Mesa) | Frostade glaspaneler över öknen (Mirage), eller täckande (Mesa)",
        "✓ New fonts in six title and text pairs, and the note on a calm sheet so the text stays sharp | Nya typsnitt i sex par för rubrik och text, och anteckningen på ett lugnt blad så att texten förblir skarp",
        "✓ Popups, menus, buttons and a new settings box in the new look | Popuprutor, menyer, knappar och en ny inställningsruta i det nya utseendet",
        "✓ The start screen, Habits and Time in the new look, with a still night sky of your notes | Startskärmen, Vanor och Tid i det nya utseendet, med en stilla natthimmel av dina anteckningar",
        "✓ Gentle, gliding motion that you can switch off | Mjuka, glidande rörelser som går att stänga av",
        "✓ The new name Rimal and the star-and-dune logo in moonlit blue | Det nya namnet Rimal och loggan med stjärnan och dynen i månljust blått",
        "✓ Desert names: Sunrise (check-in), Campfire (journal), Pebble (quick note), Drift (bin) and Sols (the check-in chart) | Ökennamn: Sunrise (incheckning), Campfire (dagbok), Pebble (snabbanteckning), Drift (papperskorg) och Sols (incheckningsdiagrammet)",
      ],
    },

    // ── In progress ──────────────────────────────────────────
    {
      status: "in-progress",
      version: "v0.8 | v0.8",
      title: "Sunrise and Sundown | Sunrise och Sundown",
      summary: "A morning and an evening check-in, a new chart, desert colours and a paper notebook. 0.8.2 is being tested. | En incheckning på morgonen och en på kvällen, ett nytt diagram, ökenfärger och ett pappersblock. 0.8.2 testas just nu.",
      features: [
        "✓ Every day is a sol: “910 sols left”, “Every sol” | Varje dag är en sol: ”910 sols kvar”, ”Varje sol”",
        "✓ A window without the Windows title bar, with its own quiet buttons | Ett fönster utan Windows titelrad, med egna lugna knappar",
        "✓ Sunrise in the morning: sleep and the one thing that would make the sol good | Sunrise på morgonen: sömn och det enda som skulle göra solen bra",
        "✓ Sundown in the evening, with a reminder: mood, habits and questions | Sundown på kvällen, med en påminnelse: humör, vanor och frågor",
        "✓ Both on the same sol's Campfire note, as two parts | Båda i samma sols Campfire-anteckning, som två delar",
        "A new, calmer Sols chart | Ett nytt, lugnare Sols-diagram",
        "Colours that fit the desert for tags, habits and time | Färger som passar öknen för taggar, vanor och tid",
        "A paper notebook: scanned pages inside a note that you flip like a book | Ett pappersblock: skannade sidor i en anteckning som du bläddrar i som en bok",
      ],
    },

    // ── Planned ──────────────────────────────────────────────
    {
      status: "planned",
      version: "v0.9 | v0.9",
      title: "Goals | Mål",
      summary: "Goals get their own place at the heart of the start screen. Built on the side while 0.8 is made. | Målen får en egen plats mitt på startskärmen. Byggs vid sidan om medan 0.8 görs.",
      features: [
        "Goals with deadlines, details and progress | Mål med slutdatum, detaljer och framsteg",
        "A clear, visual view of them on the start screen | En tydlig, visuell vy över dem på startskärmen",
        "The time-left countdown moves here | Nedräkningen av tiden som är kvar flyttar hit",
      ],
    },
    {
      status: "planned",
      version: "v0.10 | v0.10",
      title: "Qanat: flashcards | Qanat: minneskort",
      summary: "An own page for learning by heart, like Anki but easier to use. | En egen sida för att lära sig utantill, som Anki men enklare att använda.",
      features: [
        "Spaced repetition: each card comes back just before you'd forget it | Repetition med mellanrum: varje kort kommer tillbaka precis innan du skulle glömma det",
        "Paste hundreds of cards at once, for example written by an AI | Klistra in hundratals kort på en gång, till exempel skrivna av en AI",
        "Make a card from a line in a note, linked back to it | Gör ett kort av en rad i en anteckning, länkat tillbaka till den",
        "Hide part of a formula or cover parts of a picture | Dölj en del av en formel eller täck delar av en bild",
        "Bring in old Anki decks | Ta med gamla Anki-kortlekar",
      ],
    },
    {
      status: "planned",
      version: "v0.11 | v0.11",
      title: "Spreadsheets | Kalkylblad",
      summary: "A mini Excel inside your notes, with Notion-style views. | Ett litet Excel i dina anteckningar, med vyer som i Notion.",
      features: [
        "A big spreadsheet window with Excel keys and Alt key tips | Ett stort kalkylbladsfönster med Excels tangenter och Alt-tangenttips",
        "Formulas like SUM, AVERAGE and COUNT that update by themselves | Formler som SUMMA, MEDEL och ANTAL som räknar om sig själva",
        "Several sheets, a formula bar and fill by dragging a corner | Flera blad, ett formelfält och fyll i genom att dra i ett hörn",
        "Column types: text, number, date, dropdown, checkbox, note link | Kolumntyper: text, tal, datum, rullgardinslista, kryssruta, anteckningslänk",
        "Filters, sorting, hidden columns and saved views | Filter, sortering, dolda kolumner och sparade vyer",
      ],
    },

    // ── After 0.11 ──
    {
      status: "planned",
      version: "Later · Graph | Senare · Graf",
      title: "The graph | Grafen",
      summary: "A calm map of how your notes connect. | En lugn karta över hur dina anteckningar hänger ihop.",
      features: [
        "A 2D map of notes and their links that stays still | En 2D-karta över anteckningar och deras länkar som ligger still",
        "A 3D view to explore | En 3D-vy att utforska",
      ],
    },
    {
      status: "planned",
      version: "Later · Canvas | Senare · Arbetsyta",
      title: "Canvas | Arbetsyta",
      summary: "An endless board for note cards and images. | En oändlig tavla för anteckningskort och bilder.",
      features: [
        "Note cards you can arrange and connect | Anteckningskort som du kan ordna och koppla ihop",
        "Paste images straight onto the board | Klistra in bilder direkt på tavlan",
      ],
    },
    {
      status: "planned",
      version: "Later · Home | Senare · Hem",
      title: "Home screen | Startskärm",
      summary: "Your day at a glance. | Din dag på ett ögonkast.",
      features: [
        "Calendar and mail at a glance | Kalender och mejl på ett ögonkast",
        "Today's habits and tracked time | Dagens vanor och registrerad tid",
        "Words written today | Antal ord du skrivit i dag",
      ],
    },
    {
      status: "planned",
      version: "Later · Agents | Senare · Agenter",
      title: "AI helpers | AI-assistenter",
      summary: "Helpers that suggest, and you decide. | Assistenter som föreslår, och du bestämmer.",
      features: [
        "A check-in coach | En coach för incheckningen",
        "A morning brief and a plan for the day | En morgonöversikt och en plan för dagen",
        "A weekly review of time, habits, mood and sleep | En veckogenomgång av tid, vanor, humör och sömn",
        "A Learn page with an AI study coach | En studiesida med en AI-studiecoach",
        "Search by meaning, run on your own PC | Sökning efter betydelse, som körs på din egen dator",
      ],
    },
    {
      status: "planned",
      version: "Later · With Serai | Senare · Med Serai",
      title: "Habits that unlock apps | Vanor som låser upp appar",
      summary: "Serai keeps chosen apps locked until the day's habits are done. | Serai håller valda appar låsta tills dagens vanor är gjorda.",
      features: [
        "Serai reads which of today's habits are ticked | Serai ser vilka av dagens vanor som är avbockade",
        "Habits that tick themselves, starting with Anki | Vanor som bockar av sig själva, först med Anki",
      ],
    },
    {
      status: "planned",
      version: "Later · Phone | Senare · Mobil",
      title: "Rimal on Android | Rimal på Android",
      summary: "Notes and habits in your pocket, synced with the PC. | Anteckningar och vanor i fickan, synkade med datorn.",
      features: [
        "Read your notes on the phone | Läs dina anteckningar i mobilen",
        "Tick habits and log time on the go | Bocka av vanor och registrera tid när du är ute",
      ],
    },
  ],
};
