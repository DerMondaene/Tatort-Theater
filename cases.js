// 50 Kriminalfälle für Greenrock Village: Tatort Theater
const CRIMINAL_CASES = [
  {
    "id": 1,
    "title": "Fall #01: Der letzte Vorhang in Greenrock",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Sir Reginald Blackwood, den wohlhabenden Hausherrn, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Sir Reginald Blackwood",
    "suspects": [
      {
        "name": "Lady Victoria Vance",
        "role": "Die gefeierte Operndiva",
        "bio": "Raucht parfümierte Zigaretten und trägt eine Brosche aus Smaragden."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      },
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      },
      {
        "name": "Lord Arthur Pendelton",
        "role": "Der verarmte Gutsherr",
        "bio": "Trägt stets einen silbernen Siegelring und hinkt leicht am linken Bein."
      }
    ],
    "weaponOptions": [
      "Schwerer Messing-Kerzenleuchter",
      "Kristall-Karaffe",
      "Injektionsspritze mit Digitalis",
      "Vergifteter Rotwein (Arsen)"
    ],
    "motiveOptions": [
      "Veruntreuung von Stiftungsgeldern",
      "Eifersucht und verschmähte Liebe",
      "Streit um ein gefälschtes Testament",
      "Erpressung wegen eines alten Skandals"
    ],
    "solution": {
      "culprit": "Major Richard Thorne",
      "weapon": "Vergifteter Rotwein (Arsen)",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Major Richard Thorne (Der Großwildjäger) ermordete Sir Reginald Blackwood mit 'Vergifteter Rotwein (Arsen)'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Major Richard Thorne hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Kratzer am Türrahmen, verursacht durch eine schwere Gürtelschnalle.",
            "icon": "🔍",
            "id": "c1"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein kleiner Messingknopf einer alten Jagduniform.",
            "icon": "🔍",
            "id": "c2"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Lady Victoria Vance befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c4"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Die Weinflasche auf dem Servierwagen zeigt feine Kristallablagerungen am Flaschenhals.",
            "icon": "🗡️",
            "id": "c5"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c7"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c8"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein starker Geruch nach torfigem Single Malt Whisky aus einem umgestoßenen Glas.",
            "icon": "🔍",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Gräfin Eleonore von Hohenberg führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c10"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Lord Arthur Pendelton hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c11"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Ein umgestürztes Kristallglas mit einem weißlichen, bitter riechenden Bodensatz.",
            "icon": "🗡️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 2,
    "title": "Fall #02: Mord im Rampenlicht",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Direktor Julius Weber, den Leiter des Stadttheaters, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Direktor Julius Weber",
    "suspects": [
      {
        "name": "Clara Sterling",
        "role": "Die scharfsinnige Privatsekretärin",
        "bio": "Kennt jedes Geheimnis der Gäste und trägt eine goldene Taschenuhr."
      },
      {
        "name": "Professor Gustav Lindner",
        "role": "Der Botaniker & Giftkundler",
        "bio": "Hat erdverschmierte Fingernägel und züchtet exotische Nachtschattengewächse."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      },
      {
        "name": "Elena Rostova",
        "role": "Die ehemalige Primaballerina",
        "bio": "Bewegt sich lautlos und trägt einen Schal aus roter Kaschmirwolle."
      }
    ],
    "weaponOptions": [
      "Injektionsspritze mit Digitalis",
      "Schwerer Messing-Kerzenleuchter",
      "Seidenschal",
      "Antiker Brieföffner"
    ],
    "motiveOptions": [
      "Streit um ein gefälschtes Testament",
      "Erpressung wegen eines alten Skandals",
      "Rache für einen ruinierten Ruf",
      "Vertuschung eines Kunstraubs"
    ],
    "solution": {
      "culprit": "Elena Rostova",
      "weapon": "Antiker Brieföffner",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Elena Rostova (Die ehemalige Primaballerina) ermordete Direktor Julius Weber mit 'Antiker Brieföffner'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Elena Rostova hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c1"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein feiner roter Kaschmirfaden hat sich am Stuhlbein verfangen.",
            "icon": "🔍",
            "id": "c2"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Auf dem Schreibtisch fehlt der wertvolle silberne Brieföffner aus seiner Lederhülle.",
            "icon": "🗡️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Eine Haarnadel mit einer kleinen schwarzen Perle lag auf dem Boden.",
            "icon": "🔍",
            "id": "c4"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Clara Sterling befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c5"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Gräfin Eleonore von Hohenberg führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c7"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Eine schmale, präzise Stichspur im Polster des Sessels deutet auf eine dünne Klinge hin.",
            "icon": "🗡️",
            "id": "c8"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c10"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Kaum sichtbare Schleifspuren von weichen Tanzschuhen auf dem gewachsten Boden.",
            "icon": "🔍",
            "id": "c11"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Professor Gustav Lindner hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 3,
    "title": "Fall #03: Das Geheimnis der roten Loge",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Kommerzienrat Friedrich Bäcker, den einflussreichen Industriellen, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Kommerzienrat Friedrich Bäcker",
    "suspects": [
      {
        "name": "Lady Victoria Vance",
        "role": "Die gefeierte Operndiva",
        "bio": "Raucht parfümierte Zigaretten und trägt eine Brosche aus Smaragden."
      },
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      },
      {
        "name": "Inspektor a.D. Heinrich Falk",
        "role": "Der pensionierte Ermittler",
        "bio": "Notiert alles in ein kleines rotes Notizbuch und trägt Tweed."
      }
    ],
    "weaponOptions": [
      "Injektionsspritze mit Digitalis",
      "Seltener Schierling-Extrakt",
      "Schwerer Messing-Kerzenleuchter",
      "Seidenschal"
    ],
    "motiveOptions": [
      "Rache für einen ruinierten Ruf",
      "Erpressung wegen eines alten Skandals",
      "Veruntreuung von Stiftungsgeldern",
      "Vertuschung eines Kunstraubs"
    ],
    "solution": {
      "culprit": "Gräfin Eleonore von Hohenberg",
      "weapon": "Schwerer Messing-Kerzenleuchter",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Gräfin Eleonore von Hohenberg (Die Kunstsammlerin) ermordete Kommerzienrat Friedrich Bäcker mit 'Schwerer Messing-Kerzenleuchter'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Gräfin Eleonore von Hohenberg hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c1"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein zerrissener weißer Seidenhandschuh lag halb verborgen unter dem Sofa.",
            "icon": "🔍",
            "id": "c2"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Kerzenwachs ist über den Boden verspritzt, als wäre der Leuchter hastig geschwungen worden.",
            "icon": "🗡️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c4"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c5"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Lady Victoria Vance befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein Auktionskatalog von Sotheby's mit handschriftlichen Anmerkungen am Rand.",
            "icon": "🔍",
            "id": "c7"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Der linke Kerzenleuchter vom Kaminsims ist verbogen und weist dunkle Flecken am Sockel auf.",
            "icon": "🗡️",
            "id": "c8"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Inspektor a.D. Heinrich Falk hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein verlorener Perlmuttknopf von einem teuren Abendkleid.",
            "icon": "🔍",
            "id": "c10"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c11"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Major Richard Thorne führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 4,
    "title": "Fall #04: Tödlicher Applaus",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Madame Hortense Dubois, die berühmte Theaterkritikerin, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Madame Hortense Dubois",
    "suspects": [
      {
        "name": "Professor Gustav Lindner",
        "role": "Der Botaniker & Giftkundler",
        "bio": "Hat erdverschmierte Fingernägel und züchtet exotische Nachtschattengewächse."
      },
      {
        "name": "Clara Sterling",
        "role": "Die scharfsinnige Privatsekretärin",
        "bio": "Kennt jedes Geheimnis der Gäste und trägt eine goldene Taschenuhr."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      },
      {
        "name": "Lord Arthur Pendelton",
        "role": "Der verarmte Gutsherr",
        "bio": "Trägt stets einen silbernen Siegelring und hinkt leicht am linken Bein."
      }
    ],
    "weaponOptions": [
      "Kaminzange aus Schmiedeeisen",
      "Vergifteter Rotwein (Arsen)",
      "Seidenschal",
      "Antiker Brieföffner"
    ],
    "motiveOptions": [
      "Eifersucht und verschmähte Liebe",
      "Erpressung wegen eines alten Skandals",
      "Rache für einen ruinierten Ruf",
      "Veruntreuung von Stiftungsgeldern"
    ],
    "solution": {
      "culprit": "Lord Arthur Pendelton",
      "weapon": "Seidenschal",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Lord Arthur Pendelton (Der verarmte Gutsherr) ermordete Madame Hortense Dubois mit 'Seidenschal'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Lord Arthur Pendelton hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Professor Gustav Lindner befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c1"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c2"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein tiefer Abdruck eines silbernen Siegelrings im weichen Wachs auf dem Beistelltisch.",
            "icon": "🔍",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ungleichmäßige Fußspuren im Staub: Der linke Absatz ist deutlich stärker abgenutzt als der rechte.",
            "icon": "🔍",
            "id": "c4"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein monogrammiertes Taschentuch mit den Initialen 'A.P.' lag hinter dem Samtvorhang.",
            "icon": "🔍",
            "id": "c5"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Ein langer, reißfester Schal wurde hastig hinter eine Kommode gestopft.",
            "icon": "🗡️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Gräfin Eleonore von Hohenberg führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c7"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c8"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Feine Seidenfasern fanden sich am Kragen des Opfers.",
            "icon": "🗡️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c10"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Clara Sterling hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c11"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 5,
    "title": "Fall #05: Die Nacht der schwarzen Masken",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Notar Dr. Albrecht Richter, den Verwalter der Familienvermögen, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Notar Dr. Albrecht Richter",
    "suspects": [
      {
        "name": "Clara Sterling",
        "role": "Die scharfsinnige Privatsekretärin",
        "bio": "Kennt jedes Geheimnis der Gäste und trägt eine goldene Taschenuhr."
      },
      {
        "name": "Dr. Maximilian von Stein",
        "role": "Der exzentrische Hausarzt",
        "bio": "Hat stets seine schwarze Ledertasche dabei und riecht nach Äther."
      },
      {
        "name": "Elena Rostova",
        "role": "Die ehemalige Primaballerina",
        "bio": "Bewegt sich lautlos und trägt einen Schal aus roter Kaschmirwolle."
      },
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      }
    ],
    "weaponOptions": [
      "Seltener Schierling-Extrakt",
      "Kaminzange aus Schmiedeeisen",
      "Vergifteter Rotwein (Arsen)",
      "Seidenschal"
    ],
    "motiveOptions": [
      "Veruntreuung von Stiftungsgeldern",
      "Eifersucht und verschmähte Liebe",
      "Rache für einen ruinierten Ruf",
      "Erpressung wegen eines alten Skandals"
    ],
    "solution": {
      "culprit": "Dr. Maximilian von Stein",
      "weapon": "Seltener Schierling-Extrakt",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Dr. Maximilian von Stein (Der exzentrische Hausarzt) ermordete Notar Dr. Albrecht Richter mit 'Seltener Schierling-Extrakt'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Dr. Maximilian von Stein hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c1"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Clara Sterling führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c2"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein deutlicher Geruch nach medizinischem Äther hängt noch immer in der Luft.",
            "icon": "🔍",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c4"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Major Richard Thorne befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c5"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Ein winziges, leeres Apothekerfläschchen mit einem Totenkopf-Etikett rollte unter den Schrank.",
            "icon": "🗡️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Rezeptblock-Zettel mit der lateinischen Notiz 'Cave dosis!' lag unter dem Sessel.",
            "icon": "🔍",
            "id": "c7"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein abgerissener schwarzer Lederriemen, wie er an alten Arzttaschen verwendet wird.",
            "icon": "🔍",
            "id": "c8"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Ein eigentümlicher, mäuseartiger Geruch nach Schierling entströmt der Teetasse des Opfers.",
            "icon": "🗡️",
            "id": "c10"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Elena Rostova hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c11"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 6,
    "title": "Fall #06: Ein Glas zu viel im Salon",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Antiquitätenhändler Samuel Klein, den Experten für seltene Schätze, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Antiquitätenhändler Samuel Klein",
    "suspects": [
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      },
      {
        "name": "Madame Sophie Moreau",
        "role": "Die französische Modeschöpferin",
        "bio": "Verwendet ein unverwechselbares Lavendel-Parfüm und führt eine silberne Schere."
      },
      {
        "name": "Inspektor a.D. Heinrich Falk",
        "role": "Der pensionierte Ermittler",
        "bio": "Notiert alles in ein kleines rotes Notizbuch und trägt Tweed."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      }
    ],
    "weaponOptions": [
      "Injektionsspritze mit Digitalis",
      "Antiker Brieföffner",
      "Schwerer Messing-Kerzenleuchter",
      "Kaminzange aus Schmiedeeisen"
    ],
    "motiveOptions": [
      "Veruntreuung von Stiftungsgeldern",
      "Rache für einen ruinierten Ruf",
      "Eifersucht und verschmähte Liebe",
      "Erpressung wegen eines alten Skandals"
    ],
    "solution": {
      "culprit": "Major Richard Thorne",
      "weapon": "Kaminzange aus Schmiedeeisen",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Major Richard Thorne (Der Großwildjäger) ermordete Antiquitätenhändler Samuel Klein mit 'Kaminzange aus Schmiedeeisen'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Major Richard Thorne hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Kratzer am Türrahmen, verursacht durch eine schwere Gürtelschnalle.",
            "icon": "🔍",
            "id": "c1"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c2"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Schwarze Rußabdrücke befinden sich am Ärmel des Opfers.",
            "icon": "🗡️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Gräfin Eleonore von Hohenberg befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c4"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c5"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c7"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Madame Sophie Moreau hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c8"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein kleiner Messingknopf einer alten Jagduniform.",
            "icon": "🔍",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Inspektor a.D. Heinrich Falk führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c10"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Die schmiedeeiserne Kaminzange liegt nicht an ihrem Platz, sondern wurde mit Rußspuren unter das Sofa geschoben.",
            "icon": "🗡️",
            "id": "c11"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein starker Geruch nach torfigem Single Malt Whisky aus einem umgestoßenen Glas.",
            "icon": "🔍",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 7,
    "title": "Fall #07: Der Fluch des Smaragd-Colliers",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Baronin Mathilde von Greif, die Mäzenin der Künste, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Baronin Mathilde von Greif",
    "suspects": [
      {
        "name": "Madame Sophie Moreau",
        "role": "Die französische Modeschöpferin",
        "bio": "Verwendet ein unverwechselbares Lavendel-Parfüm und führt eine silberne Schere."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      },
      {
        "name": "Inspektor a.D. Heinrich Falk",
        "role": "Der pensionierte Ermittler",
        "bio": "Notiert alles in ein kleines rotes Notizbuch und trägt Tweed."
      },
      {
        "name": "Elena Rostova",
        "role": "Die ehemalige Primaballerina",
        "bio": "Bewegt sich lautlos und trägt einen Schal aus roter Kaschmirwolle."
      }
    ],
    "weaponOptions": [
      "Kristall-Karaffe",
      "Seidenschal",
      "Kaminzange aus Schmiedeeisen",
      "Schwerer Messing-Kerzenleuchter"
    ],
    "motiveOptions": [
      "Vertuschung eines Kunstraubs",
      "Veruntreuung von Stiftungsgeldern",
      "Streit um ein gefälschtes Testament",
      "Erpressung wegen eines alten Skandals"
    ],
    "solution": {
      "culprit": "Inspektor a.D. Heinrich Falk",
      "weapon": "Kristall-Karaffe",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Inspektor a.D. Heinrich Falk (Der pensionierte Ermittler) ermordete Baronin Mathilde von Greif mit 'Kristall-Karaffe'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Inspektor a.D. Heinrich Falk hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c1"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Der Geruch von Pfeifentabak der Sorte 'Old England' liegt schwer im Raum.",
            "icon": "🔍",
            "id": "c2"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Der schwere Glasstopfen einer Karaffe lag blutverschmiert neben dem Tatort.",
            "icon": "🗡️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Eine herausgerissene Seite aus einem kleinen roten Notizbuch mit stenografischen Zeichen.",
            "icon": "🔍",
            "id": "c4"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c5"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Madame Sophie Moreau befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c7"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein einzelner Faden aus braunem schottischem Tweed hing an der Türklinke.",
            "icon": "🔍",
            "id": "c8"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Scherben aus schwerem Bleikristall liegen verstreut auf dem Teppich – doch es roch nicht nach Alkohol.",
            "icon": "🗡️",
            "id": "c10"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Elena Rostova hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c11"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Gräfin Eleonore von Hohenberg führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 8,
    "title": "Fall #08: Schatten über der Bibliothek",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Kapitän Henrik Lindholm, den weitgereisten Abenteurer, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Kapitän Henrik Lindholm",
    "suspects": [
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      },
      {
        "name": "Baron Viktor von Krolock",
        "role": "Der undurchsichtige Bankier",
        "bio": "Raucht schwere Havanna-Zigarren und trägt Manschettenknöpfe aus Onyx."
      },
      {
        "name": "Inspektor a.D. Heinrich Falk",
        "role": "Der pensionierte Ermittler",
        "bio": "Notiert alles in ein kleines rotes Notizbuch und trägt Tweed."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      }
    ],
    "weaponOptions": [
      "Antiker Brieföffner",
      "Seltener Schierling-Extrakt",
      "Injektionsspritze mit Digitalis",
      "Kristall-Karaffe"
    ],
    "motiveOptions": [
      "Erpressung wegen eines alten Skandals",
      "Eifersucht und verschmähte Liebe",
      "Streit um ein gefälschtes Testament",
      "Rache für einen ruinierten Ruf"
    ],
    "solution": {
      "culprit": "Gräfin Eleonore von Hohenberg",
      "weapon": "Injektionsspritze mit Digitalis",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Gräfin Eleonore von Hohenberg (Die Kunstsammlerin) ermordete Kapitän Henrik Lindholm mit 'Injektionsspritze mit Digitalis'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Gräfin Eleonore von Hohenberg hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Eine zerbrochene Glasspritze lag im Papierkorb, versteckt unter alten Zeitungen.",
            "icon": "🗡️",
            "id": "c1"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein verlorener Perlmuttknopf von einem teuren Abendkleid.",
            "icon": "🔍",
            "id": "c2"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein Auktionskatalog von Sotheby's mit handschriftlichen Anmerkungen am Rand.",
            "icon": "🔍",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Eine winzige Einstichstelle am Handgelenk des Opfers wurde mit einem Pflaster überklebt.",
            "icon": "🗡️",
            "id": "c4"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Baron Viktor von Krolock hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c5"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Inspektor a.D. Heinrich Falk führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c7"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein zerrissener weißer Seidenhandschuh lag halb verborgen unter dem Sofa.",
            "icon": "🔍",
            "id": "c8"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Major Richard Thorne befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c10"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c11"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 9,
    "title": "Fall #09: Die letzte Generalprobe",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Bankier Oswald Goldmann, den Geldgeber des Ensembles, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Bankier Oswald Goldmann",
    "suspects": [
      {
        "name": "Inspektor a.D. Heinrich Falk",
        "role": "Der pensionierte Ermittler",
        "bio": "Notiert alles in ein kleines rotes Notizbuch und trägt Tweed."
      },
      {
        "name": "Baron Viktor von Krolock",
        "role": "Der undurchsichtige Bankier",
        "bio": "Raucht schwere Havanna-Zigarren und trägt Manschettenknöpfe aus Onyx."
      },
      {
        "name": "Madame Sophie Moreau",
        "role": "Die französische Modeschöpferin",
        "bio": "Verwendet ein unverwechselbares Lavendel-Parfüm und führt eine silberne Schere."
      },
      {
        "name": "Dr. Maximilian von Stein",
        "role": "Der exzentrische Hausarzt",
        "bio": "Hat stets seine schwarze Ledertasche dabei und riecht nach Äther."
      }
    ],
    "weaponOptions": [
      "Seltener Schierling-Extrakt",
      "Schwerer Messing-Kerzenleuchter",
      "Vergifteter Rotwein (Arsen)",
      "Seidenschal"
    ],
    "motiveOptions": [
      "Eifersucht und verschmähte Liebe",
      "Streit um ein gefälschtes Testament",
      "Veruntreuung von Stiftungsgeldern",
      "Erpressung wegen eines alten Skandals"
    ],
    "solution": {
      "culprit": "Inspektor a.D. Heinrich Falk",
      "weapon": "Vergifteter Rotwein (Arsen)",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Inspektor a.D. Heinrich Falk (Der pensionierte Ermittler) ermordete Bankier Oswald Goldmann mit 'Vergifteter Rotwein (Arsen)'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Inspektor a.D. Heinrich Falk hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c1"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Die Weinflasche auf dem Servierwagen zeigt feine Kristallablagerungen am Flaschenhals.",
            "icon": "🗡️",
            "id": "c2"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Eine herausgerissene Seite aus einem kleinen roten Notizbuch mit stenografischen Zeichen.",
            "icon": "🔍",
            "id": "c4"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein einzelner Faden aus braunem schottischem Tweed hing an der Türklinke.",
            "icon": "🔍",
            "id": "c5"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Baron Viktor von Krolock hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c7"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Ein umgestürztes Kristallglas mit einem weißlichen, bitter riechenden Bodensatz.",
            "icon": "🗡️",
            "id": "c8"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Dr. Maximilian von Stein führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Madame Sophie Moreau befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c10"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c11"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Der Geruch von Pfeifentabak der Sorte 'Old England' liegt schwer im Raum.",
            "icon": "🔍",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 10,
    "title": "Fall #10: Tod zwischen den Kulissen",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Schauspielerin Marguerite Bellefleur, den gefeierten Star der Bühne, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Schauspielerin Marguerite Bellefleur",
    "suspects": [
      {
        "name": "Clara Sterling",
        "role": "Die scharfsinnige Privatsekretärin",
        "bio": "Kennt jedes Geheimnis der Gäste und trägt eine goldene Taschenuhr."
      },
      {
        "name": "Baron Viktor von Krolock",
        "role": "Der undurchsichtige Bankier",
        "bio": "Raucht schwere Havanna-Zigarren und trägt Manschettenknöpfe aus Onyx."
      },
      {
        "name": "Madame Sophie Moreau",
        "role": "Die französische Modeschöpferin",
        "bio": "Verwendet ein unverwechselbares Lavendel-Parfüm und führt eine silberne Schere."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      }
    ],
    "weaponOptions": [
      "Seidenschal",
      "Injektionsspritze mit Digitalis",
      "Antiker Brieföffner",
      "Schwerer Messing-Kerzenleuchter"
    ],
    "motiveOptions": [
      "Vertuschung eines Kunstraubs",
      "Rache für einen ruinierten Ruf",
      "Erpressung wegen eines alten Skandals",
      "Eifersucht und verschmähte Liebe"
    ],
    "solution": {
      "culprit": "Gräfin Eleonore von Hohenberg",
      "weapon": "Antiker Brieföffner",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Gräfin Eleonore von Hohenberg (Die Kunstsammlerin) ermordete Schauspielerin Marguerite Bellefleur mit 'Antiker Brieföffner'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Gräfin Eleonore von Hohenberg hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c1"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c2"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Auf dem Schreibtisch fehlt der wertvolle silberne Brieföffner aus seiner Lederhülle.",
            "icon": "🗡️",
            "id": "c4"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Clara Sterling befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c5"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Eine schmale, präzise Stichspur im Polster des Sessels deutet auf eine dünne Klinge hin.",
            "icon": "🗡️",
            "id": "c7"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Baron Viktor von Krolock führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c8"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein verlorener Perlmuttknopf von einem teuren Abendkleid.",
            "icon": "🔍",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein Auktionskatalog von Sotheby's mit handschriftlichen Anmerkungen am Rand.",
            "icon": "🔍",
            "id": "c10"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Madame Sophie Moreau hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c11"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein zerrissener weißer Seidenhandschuh lag halb verborgen unter dem Sofa.",
            "icon": "🔍",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 11,
    "title": "Fall #11: Das verhängnisvolle Testament",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Sir Reginald Blackwood, den wohlhabenden Hausherrn, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Sir Reginald Blackwood",
    "suspects": [
      {
        "name": "Pater Thomas",
        "role": "Der schweigsame Dorfpfarrer",
        "bio": "Trägt ein abgewetztes Gebetbuch und kennt die Beichten des ganzen Ortes."
      },
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      },
      {
        "name": "Madame Sophie Moreau",
        "role": "Die französische Modeschöpferin",
        "bio": "Verwendet ein unverwechselbares Lavendel-Parfüm und führt eine silberne Schere."
      },
      {
        "name": "Clara Sterling",
        "role": "Die scharfsinnige Privatsekretärin",
        "bio": "Kennt jedes Geheimnis der Gäste und trägt eine goldene Taschenuhr."
      }
    ],
    "weaponOptions": [
      "Antiker Brieföffner",
      "Seidenschal",
      "Schwerer Messing-Kerzenleuchter",
      "Injektionsspritze mit Digitalis"
    ],
    "motiveOptions": [
      "Erpressung wegen eines alten Skandals",
      "Rache für einen ruinierten Ruf",
      "Eifersucht und verschmähte Liebe",
      "Vertuschung eines Kunstraubs"
    ],
    "solution": {
      "culprit": "Clara Sterling",
      "weapon": "Schwerer Messing-Kerzenleuchter",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Clara Sterling (Die scharfsinnige Privatsekretärin) ermordete Sir Reginald Blackwood mit 'Schwerer Messing-Kerzenleuchter'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Clara Sterling hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Der linke Kerzenleuchter vom Kaminsims ist verbogen und weist dunkle Flecken am Sockel auf.",
            "icon": "🗡️",
            "id": "c1"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c2"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Füllfederhalter mit auslaufender blauer Tinte auf dem Schreibtisch.",
            "icon": "🔍",
            "id": "c4"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c5"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Madame Sophie Moreau führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Kerzenwachs ist über den Boden verspritzt, als wäre der Leuchter hastig geschwungen worden.",
            "icon": "🗡️",
            "id": "c7"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Pater Thomas hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c8"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Major Richard Thorne befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c10"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Das leise Ticken einer verlorenen goldenen Taschenuhr war hinter dem Bücherregal zu hören.",
            "icon": "🔍",
            "id": "c11"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein stenografierter Terminkalender, in dem der heutige Abend rot durchgestrichen ist.",
            "icon": "🔍",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 12,
    "title": "Fall #12: Gift im Wintergarten",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Direktor Julius Weber, den Leiter des Stadttheaters, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Direktor Julius Weber",
    "suspects": [
      {
        "name": "Madame Sophie Moreau",
        "role": "Die französische Modeschöpferin",
        "bio": "Verwendet ein unverwechselbares Lavendel-Parfüm und führt eine silberne Schere."
      },
      {
        "name": "Dr. Maximilian von Stein",
        "role": "Der exzentrische Hausarzt",
        "bio": "Hat stets seine schwarze Ledertasche dabei und riecht nach Äther."
      },
      {
        "name": "Baron Viktor von Krolock",
        "role": "Der undurchsichtige Bankier",
        "bio": "Raucht schwere Havanna-Zigarren und trägt Manschettenknöpfe aus Onyx."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      }
    ],
    "weaponOptions": [
      "Kaminzange aus Schmiedeeisen",
      "Kristall-Karaffe",
      "Schwerer Messing-Kerzenleuchter",
      "Seidenschal"
    ],
    "motiveOptions": [
      "Erpressung wegen eines alten Skandals",
      "Streit um ein gefälschtes Testament",
      "Eifersucht und verschmähte Liebe",
      "Rache für einen ruinierten Ruf"
    ],
    "solution": {
      "culprit": "Gräfin Eleonore von Hohenberg",
      "weapon": "Seidenschal",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Gräfin Eleonore von Hohenberg (Die Kunstsammlerin) ermordete Direktor Julius Weber mit 'Seidenschal'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Gräfin Eleonore von Hohenberg hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c1"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein zerrissener weißer Seidenhandschuh lag halb verborgen unter dem Sofa.",
            "icon": "🔍",
            "id": "c2"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Baron Viktor von Krolock hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c4"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein verlorener Perlmuttknopf von einem teuren Abendkleid.",
            "icon": "🔍",
            "id": "c5"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Dr. Maximilian von Stein befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein Auktionskatalog von Sotheby's mit handschriftlichen Anmerkungen am Rand.",
            "icon": "🔍",
            "id": "c7"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c8"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Ein langer, reißfester Schal wurde hastig hinter eine Kommode gestopft.",
            "icon": "🗡️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Madame Sophie Moreau führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c10"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c11"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Feine Seidenfasern fanden sich am Kragen des Opfers.",
            "icon": "🗡️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 13,
    "title": "Fall #13: Der stumme Zeuge am Kamin",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Kommerzienrat Friedrich Bäcker, den einflussreichen Industriellen, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Kommerzienrat Friedrich Bäcker",
    "suspects": [
      {
        "name": "Professor Gustav Lindner",
        "role": "Der Botaniker & Giftkundler",
        "bio": "Hat erdverschmierte Fingernägel und züchtet exotische Nachtschattengewächse."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      },
      {
        "name": "Lord Arthur Pendelton",
        "role": "Der verarmte Gutsherr",
        "bio": "Trägt stets einen silbernen Siegelring und hinkt leicht am linken Bein."
      },
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      }
    ],
    "weaponOptions": [
      "Seltener Schierling-Extrakt",
      "Schwerer Messing-Kerzenleuchter",
      "Antiker Brieföffner",
      "Injektionsspritze mit Digitalis"
    ],
    "motiveOptions": [
      "Veruntreuung von Stiftungsgeldern",
      "Eifersucht und verschmähte Liebe",
      "Rache für einen ruinierten Ruf",
      "Erpressung wegen eines alten Skandals"
    ],
    "solution": {
      "culprit": "Gräfin Eleonore von Hohenberg",
      "weapon": "Seltener Schierling-Extrakt",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Gräfin Eleonore von Hohenberg (Die Kunstsammlerin) ermordete Kommerzienrat Friedrich Bäcker mit 'Seltener Schierling-Extrakt'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Gräfin Eleonore von Hohenberg hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Lord Arthur Pendelton befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c1"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c2"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Professor Gustav Lindner führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Ein winziges, leeres Apothekerfläschchen mit einem Totenkopf-Etikett rollte unter den Schrank.",
            "icon": "🗡️",
            "id": "c4"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein Auktionskatalog von Sotheby's mit handschriftlichen Anmerkungen am Rand.",
            "icon": "🔍",
            "id": "c5"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Ein eigentümlicher, mäuseartiger Geruch nach Schierling entströmt der Teetasse des Opfers.",
            "icon": "🗡️",
            "id": "c7"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c8"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein zerrissener weißer Seidenhandschuh lag halb verborgen unter dem Sofa.",
            "icon": "🔍",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Major Richard Thorne hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c10"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein verlorener Perlmuttknopf von einem teuren Abendkleid.",
            "icon": "🔍",
            "id": "c11"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 14,
    "title": "Fall #14: Die Stunde des Verräters",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Madame Hortense Dubois, die berühmte Theaterkritikerin, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Madame Hortense Dubois",
    "suspects": [
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      },
      {
        "name": "Lady Victoria Vance",
        "role": "Die gefeierte Operndiva",
        "bio": "Raucht parfümierte Zigaretten und trägt eine Brosche aus Smaragden."
      },
      {
        "name": "Professor Gustav Lindner",
        "role": "Der Botaniker & Giftkundler",
        "bio": "Hat erdverschmierte Fingernägel und züchtet exotische Nachtschattengewächse."
      },
      {
        "name": "Inspektor a.D. Heinrich Falk",
        "role": "Der pensionierte Ermittler",
        "bio": "Notiert alles in ein kleines rotes Notizbuch und trägt Tweed."
      }
    ],
    "weaponOptions": [
      "Seidenschal",
      "Seltener Schierling-Extrakt",
      "Kaminzange aus Schmiedeeisen",
      "Schwerer Messing-Kerzenleuchter"
    ],
    "motiveOptions": [
      "Rache für einen ruinierten Ruf",
      "Erpressung wegen eines alten Skandals",
      "Eifersucht und verschmähte Liebe",
      "Streit um ein gefälschtes Testament"
    ],
    "solution": {
      "culprit": "Professor Gustav Lindner",
      "weapon": "Kaminzange aus Schmiedeeisen",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Professor Gustav Lindner (Der Botaniker & Giftkundler) ermordete Madame Hortense Dubois mit 'Kaminzange aus Schmiedeeisen'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Professor Gustav Lindner hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Inspektor a.D. Heinrich Falk befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c1"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein zerdrücktes Blatt einer seltenen Tollkirsche wurde unter dem Teppich gefunden.",
            "icon": "🔍",
            "id": "c2"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Major Richard Thorne hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Lady Victoria Vance führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c4"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Trockene, dunkle Gewächshauserde krümelt auf dem polierten Parkettboden.",
            "icon": "🔍",
            "id": "c5"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c7"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Eine kleine Lupe mit Messingrahmen lag auf dem Fensterbrett.",
            "icon": "🔍",
            "id": "c8"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Schwarze Rußabdrücke befinden sich am Ärmel des Opfers.",
            "icon": "🗡️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Die schmiedeeiserne Kaminzange liegt nicht an ihrem Platz, sondern wurde mit Rußspuren unter das Sofa geschoben.",
            "icon": "🗡️",
            "id": "c10"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c11"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 15,
    "title": "Fall #15: Mord nach dem dritten Akt",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Notar Dr. Albrecht Richter, den Verwalter der Familienvermögen, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Notar Dr. Albrecht Richter",
    "suspects": [
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      },
      {
        "name": "Professor Gustav Lindner",
        "role": "Der Botaniker & Giftkundler",
        "bio": "Hat erdverschmierte Fingernägel und züchtet exotische Nachtschattengewächse."
      },
      {
        "name": "Inspektor a.D. Heinrich Falk",
        "role": "Der pensionierte Ermittler",
        "bio": "Notiert alles in ein kleines rotes Notizbuch und trägt Tweed."
      },
      {
        "name": "Pater Thomas",
        "role": "Der schweigsame Dorfpfarrer",
        "bio": "Trägt ein abgewetztes Gebetbuch und kennt die Beichten des ganzen Ortes."
      }
    ],
    "weaponOptions": [
      "Kristall-Karaffe",
      "Kaminzange aus Schmiedeeisen",
      "Vergifteter Rotwein (Arsen)",
      "Antiker Brieföffner"
    ],
    "motiveOptions": [
      "Erpressung wegen eines alten Skandals",
      "Streit um ein gefälschtes Testament",
      "Rache für einen ruinierten Ruf",
      "Vertuschung eines Kunstraubs"
    ],
    "solution": {
      "culprit": "Professor Gustav Lindner",
      "weapon": "Kristall-Karaffe",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Professor Gustav Lindner (Der Botaniker & Giftkundler) ermordete Notar Dr. Albrecht Richter mit 'Kristall-Karaffe'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Professor Gustav Lindner hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c1"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Inspektor a.D. Heinrich Falk hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c2"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Scherben aus schwerem Bleikristall liegen verstreut auf dem Teppich – doch es roch nicht nach Alkohol.",
            "icon": "🗡️",
            "id": "c4"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Gräfin Eleonore von Hohenberg befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c5"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c7"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Pater Thomas führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c8"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Eine kleine Lupe mit Messingrahmen lag auf dem Fensterbrett.",
            "icon": "🔍",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Der schwere Glasstopfen einer Karaffe lag blutverschmiert neben dem Tatort.",
            "icon": "🗡️",
            "id": "c10"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein zerdrücktes Blatt einer seltenen Tollkirsche wurde unter dem Teppich gefunden.",
            "icon": "🔍",
            "id": "c11"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Trockene, dunkle Gewächshauserde krümelt auf dem polierten Parkettboden.",
            "icon": "🔍",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 16,
    "title": "Fall #16: Das Rätsel der zerbrochenen Uhr",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Antiquitätenhändler Samuel Klein, den Experten für seltene Schätze, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Antiquitätenhändler Samuel Klein",
    "suspects": [
      {
        "name": "Inspektor a.D. Heinrich Falk",
        "role": "Der pensionierte Ermittler",
        "bio": "Notiert alles in ein kleines rotes Notizbuch und trägt Tweed."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      },
      {
        "name": "Clara Sterling",
        "role": "Die scharfsinnige Privatsekretärin",
        "bio": "Kennt jedes Geheimnis der Gäste und trägt eine goldene Taschenuhr."
      },
      {
        "name": "Pater Thomas",
        "role": "Der schweigsame Dorfpfarrer",
        "bio": "Trägt ein abgewetztes Gebetbuch und kennt die Beichten des ganzen Ortes."
      }
    ],
    "weaponOptions": [
      "Vergifteter Rotwein (Arsen)",
      "Seidenschal",
      "Kaminzange aus Schmiedeeisen",
      "Injektionsspritze mit Digitalis"
    ],
    "motiveOptions": [
      "Rache für einen ruinierten Ruf",
      "Vertuschung eines Kunstraubs",
      "Erpressung wegen eines alten Skandals",
      "Eifersucht und verschmähte Liebe"
    ],
    "solution": {
      "culprit": "Clara Sterling",
      "weapon": "Injektionsspritze mit Digitalis",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Clara Sterling (Die scharfsinnige Privatsekretärin) ermordete Antiquitätenhändler Samuel Klein mit 'Injektionsspritze mit Digitalis'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Clara Sterling hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Das leise Ticken einer verlorenen goldenen Taschenuhr war hinter dem Bücherregal zu hören.",
            "icon": "🔍",
            "id": "c1"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c2"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Pater Thomas befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c4"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Füllfederhalter mit auslaufender blauer Tinte auf dem Schreibtisch.",
            "icon": "🔍",
            "id": "c5"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Eine zerbrochene Glasspritze lag im Papierkorb, versteckt unter alten Zeitungen.",
            "icon": "🗡️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c7"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Gräfin Eleonore von Hohenberg führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c8"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Inspektor a.D. Heinrich Falk hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Eine winzige Einstichstelle am Handgelenk des Opfers wurde mit einem Pflaster überklebt.",
            "icon": "🗡️",
            "id": "c10"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein stenografierter Terminkalender, in dem der heutige Abend rot durchgestrichen ist.",
            "icon": "🔍",
            "id": "c11"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 17,
    "title": "Fall #17: Blut auf dem Perserteppich",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Baronin Mathilde von Greif, die Mäzenin der Künste, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Baronin Mathilde von Greif",
    "suspects": [
      {
        "name": "Clara Sterling",
        "role": "Die scharfsinnige Privatsekretärin",
        "bio": "Kennt jedes Geheimnis der Gäste und trägt eine goldene Taschenuhr."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      },
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      },
      {
        "name": "Dr. Maximilian von Stein",
        "role": "Der exzentrische Hausarzt",
        "bio": "Hat stets seine schwarze Ledertasche dabei und riecht nach Äther."
      }
    ],
    "weaponOptions": [
      "Antiker Brieföffner",
      "Vergifteter Rotwein (Arsen)",
      "Seltener Schierling-Extrakt",
      "Kaminzange aus Schmiedeeisen"
    ],
    "motiveOptions": [
      "Rache für einen ruinierten Ruf",
      "Erpressung wegen eines alten Skandals",
      "Eifersucht und verschmähte Liebe",
      "Vertuschung eines Kunstraubs"
    ],
    "solution": {
      "culprit": "Major Richard Thorne",
      "weapon": "Vergifteter Rotwein (Arsen)",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Major Richard Thorne (Der Großwildjäger) ermordete Baronin Mathilde von Greif mit 'Vergifteter Rotwein (Arsen)'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Major Richard Thorne hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c1"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Ein umgestürztes Kristallglas mit einem weißlichen, bitter riechenden Bodensatz.",
            "icon": "🗡️",
            "id": "c2"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein starker Geruch nach torfigem Single Malt Whisky aus einem umgestoßenen Glas.",
            "icon": "🔍",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Gräfin Eleonore von Hohenberg führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c4"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c5"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c7"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Die Weinflasche auf dem Servierwagen zeigt feine Kristallablagerungen am Flaschenhals.",
            "icon": "🗡️",
            "id": "c8"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein kleiner Messingknopf einer alten Jagduniform.",
            "icon": "🔍",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Kratzer am Türrahmen, verursacht durch eine schwere Gürtelschnalle.",
            "icon": "🔍",
            "id": "c10"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Clara Sterling befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c11"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Dr. Maximilian von Stein hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 18,
    "title": "Fall #18: Die Spur des Lavendels",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Kapitän Henrik Lindholm, den weitgereisten Abenteurer, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Kapitän Henrik Lindholm",
    "suspects": [
      {
        "name": "Dr. Maximilian von Stein",
        "role": "Der exzentrische Hausarzt",
        "bio": "Hat stets seine schwarze Ledertasche dabei und riecht nach Äther."
      },
      {
        "name": "Lord Arthur Pendelton",
        "role": "Der verarmte Gutsherr",
        "bio": "Trägt stets einen silbernen Siegelring und hinkt leicht am linken Bein."
      },
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      },
      {
        "name": "Inspektor a.D. Heinrich Falk",
        "role": "Der pensionierte Ermittler",
        "bio": "Notiert alles in ein kleines rotes Notizbuch und trägt Tweed."
      }
    ],
    "weaponOptions": [
      "Kaminzange aus Schmiedeeisen",
      "Antiker Brieföffner",
      "Seltener Schierling-Extrakt",
      "Vergifteter Rotwein (Arsen)"
    ],
    "motiveOptions": [
      "Streit um ein gefälschtes Testament",
      "Veruntreuung von Stiftungsgeldern",
      "Rache für einen ruinierten Ruf",
      "Eifersucht und verschmähte Liebe"
    ],
    "solution": {
      "culprit": "Dr. Maximilian von Stein",
      "weapon": "Antiker Brieföffner",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Dr. Maximilian von Stein (Der exzentrische Hausarzt) ermordete Kapitän Henrik Lindholm mit 'Antiker Brieföffner'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Dr. Maximilian von Stein hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Major Richard Thorne hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c1"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Inspektor a.D. Heinrich Falk führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c2"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c4"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c5"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Eine schmale, präzise Stichspur im Polster des Sessels deutet auf eine dünne Klinge hin.",
            "icon": "🗡️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein deutlicher Geruch nach medizinischem Äther hängt noch immer in der Luft.",
            "icon": "🔍",
            "id": "c7"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Lord Arthur Pendelton befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c8"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Rezeptblock-Zettel mit der lateinischen Notiz 'Cave dosis!' lag unter dem Sessel.",
            "icon": "🔍",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Auf dem Schreibtisch fehlt der wertvolle silberne Brieföffner aus seiner Lederhülle.",
            "icon": "🗡️",
            "id": "c10"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c11"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein abgerissener schwarzer Lederriemen, wie er an alten Arzttaschen verwendet wird.",
            "icon": "🔍",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 19,
    "title": "Fall #19: Ein tödliches Souper",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Bankier Oswald Goldmann, den Geldgeber des Ensembles, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Bankier Oswald Goldmann",
    "suspects": [
      {
        "name": "Pater Thomas",
        "role": "Der schweigsame Dorfpfarrer",
        "bio": "Trägt ein abgewetztes Gebetbuch und kennt die Beichten des ganzen Ortes."
      },
      {
        "name": "Madame Sophie Moreau",
        "role": "Die französische Modeschöpferin",
        "bio": "Verwendet ein unverwechselbares Lavendel-Parfüm und führt eine silberne Schere."
      },
      {
        "name": "Clara Sterling",
        "role": "Die scharfsinnige Privatsekretärin",
        "bio": "Kennt jedes Geheimnis der Gäste und trägt eine goldene Taschenuhr."
      },
      {
        "name": "Baron Viktor von Krolock",
        "role": "Der undurchsichtige Bankier",
        "bio": "Raucht schwere Havanna-Zigarren und trägt Manschettenknöpfe aus Onyx."
      }
    ],
    "weaponOptions": [
      "Schwerer Messing-Kerzenleuchter",
      "Seltener Schierling-Extrakt",
      "Kaminzange aus Schmiedeeisen",
      "Injektionsspritze mit Digitalis"
    ],
    "motiveOptions": [
      "Erpressung wegen eines alten Skandals",
      "Eifersucht und verschmähte Liebe",
      "Streit um ein gefälschtes Testament",
      "Rache für einen ruinierten Ruf"
    ],
    "solution": {
      "culprit": "Baron Viktor von Krolock",
      "weapon": "Schwerer Messing-Kerzenleuchter",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Baron Viktor von Krolock (Der undurchsichtige Bankier) ermordete Bankier Oswald Goldmann mit 'Schwerer Messing-Kerzenleuchter'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Baron Viktor von Krolock hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Graue Asche einer teuren Havanna-Zigarre auf dem Perserteppich.",
            "icon": "🔍",
            "id": "c1"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c2"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Clara Sterling führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c4"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Madame Sophie Moreau hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c5"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein zerknüllter Börsenbericht aus London in der Ecke des Raumes.",
            "icon": "🔍",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c7"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein einzelner Manschettenknopf aus geschliffenem schwarzem Onyx.",
            "icon": "🔍",
            "id": "c8"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Pater Thomas befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Kerzenwachs ist über den Boden verspritzt, als wäre der Leuchter hastig geschwungen worden.",
            "icon": "🗡️",
            "id": "c10"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Der linke Kerzenleuchter vom Kaminsims ist verbogen und weist dunkle Flecken am Sockel auf.",
            "icon": "🗡️",
            "id": "c11"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 20,
    "title": "Fall #20: Das Geheimnis des Weinkellers",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Schauspielerin Marguerite Bellefleur, den gefeierten Star der Bühne, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Schauspielerin Marguerite Bellefleur",
    "suspects": [
      {
        "name": "Inspektor a.D. Heinrich Falk",
        "role": "Der pensionierte Ermittler",
        "bio": "Notiert alles in ein kleines rotes Notizbuch und trägt Tweed."
      },
      {
        "name": "Elena Rostova",
        "role": "Die ehemalige Primaballerina",
        "bio": "Bewegt sich lautlos und trägt einen Schal aus roter Kaschmirwolle."
      },
      {
        "name": "Clara Sterling",
        "role": "Die scharfsinnige Privatsekretärin",
        "bio": "Kennt jedes Geheimnis der Gäste und trägt eine goldene Taschenuhr."
      },
      {
        "name": "Dr. Maximilian von Stein",
        "role": "Der exzentrische Hausarzt",
        "bio": "Hat stets seine schwarze Ledertasche dabei und riecht nach Äther."
      }
    ],
    "weaponOptions": [
      "Seidenschal",
      "Vergifteter Rotwein (Arsen)",
      "Kristall-Karaffe",
      "Seltener Schierling-Extrakt"
    ],
    "motiveOptions": [
      "Erpressung wegen eines alten Skandals",
      "Rache für einen ruinierten Ruf",
      "Eifersucht und verschmähte Liebe",
      "Veruntreuung von Stiftungsgeldern"
    ],
    "solution": {
      "culprit": "Inspektor a.D. Heinrich Falk",
      "weapon": "Seidenschal",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Inspektor a.D. Heinrich Falk (Der pensionierte Ermittler) ermordete Schauspielerin Marguerite Bellefleur mit 'Seidenschal'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Inspektor a.D. Heinrich Falk hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c1"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Dr. Maximilian von Stein hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c2"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Feine Seidenfasern fanden sich am Kragen des Opfers.",
            "icon": "🗡️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Eine herausgerissene Seite aus einem kleinen roten Notizbuch mit stenografischen Zeichen.",
            "icon": "🔍",
            "id": "c4"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c5"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Ein langer, reißfester Schal wurde hastig hinter eine Kommode gestopft.",
            "icon": "🗡️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Der Geruch von Pfeifentabak der Sorte 'Old England' liegt schwer im Raum.",
            "icon": "🔍",
            "id": "c7"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c8"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein einzelner Faden aus braunem schottischem Tweed hing an der Türklinke.",
            "icon": "🔍",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Clara Sterling befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c10"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c11"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Elena Rostova führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 21,
    "title": "Fall #21: Der verschwundene Brief",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Sir Reginald Blackwood, den wohlhabenden Hausherrn, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Sir Reginald Blackwood",
    "suspects": [
      {
        "name": "Professor Gustav Lindner",
        "role": "Der Botaniker & Giftkundler",
        "bio": "Hat erdverschmierte Fingernägel und züchtet exotische Nachtschattengewächse."
      },
      {
        "name": "Lord Arthur Pendelton",
        "role": "Der verarmte Gutsherr",
        "bio": "Trägt stets einen silbernen Siegelring und hinkt leicht am linken Bein."
      },
      {
        "name": "Clara Sterling",
        "role": "Die scharfsinnige Privatsekretärin",
        "bio": "Kennt jedes Geheimnis der Gäste und trägt eine goldene Taschenuhr."
      },
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      }
    ],
    "weaponOptions": [
      "Seidenschal",
      "Seltener Schierling-Extrakt",
      "Antiker Brieföffner",
      "Kristall-Karaffe"
    ],
    "motiveOptions": [
      "Streit um ein gefälschtes Testament",
      "Eifersucht und verschmähte Liebe",
      "Erpressung wegen eines alten Skandals",
      "Veruntreuung von Stiftungsgeldern"
    ],
    "solution": {
      "culprit": "Lord Arthur Pendelton",
      "weapon": "Seltener Schierling-Extrakt",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Lord Arthur Pendelton (Der verarmte Gutsherr) ermordete Sir Reginald Blackwood mit 'Seltener Schierling-Extrakt'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Lord Arthur Pendelton hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c1"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Clara Sterling befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c2"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Professor Gustav Lindner hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Major Richard Thorne führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c4"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c5"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Ein winziges, leeres Apothekerfläschchen mit einem Totenkopf-Etikett rollte unter den Schrank.",
            "icon": "🗡️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ungleichmäßige Fußspuren im Staub: Der linke Absatz ist deutlich stärker abgenutzt als der rechte.",
            "icon": "🔍",
            "id": "c7"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c8"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Ein eigentümlicher, mäuseartiger Geruch nach Schierling entströmt der Teetasse des Opfers.",
            "icon": "🗡️",
            "id": "c10"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein tiefer Abdruck eines silbernen Siegelrings im weichen Wachs auf dem Beistelltisch.",
            "icon": "🔍",
            "id": "c11"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein monogrammiertes Taschentuch mit den Initialen 'A.P.' lag hinter dem Samtvorhang.",
            "icon": "🔍",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 22,
    "title": "Fall #22: Tragödie im Herrenhaus",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Direktor Julius Weber, den Leiter des Stadttheaters, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Direktor Julius Weber",
    "suspects": [
      {
        "name": "Madame Sophie Moreau",
        "role": "Die französische Modeschöpferin",
        "bio": "Verwendet ein unverwechselbares Lavendel-Parfüm und führt eine silberne Schere."
      },
      {
        "name": "Baron Viktor von Krolock",
        "role": "Der undurchsichtige Bankier",
        "bio": "Raucht schwere Havanna-Zigarren und trägt Manschettenknöpfe aus Onyx."
      },
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      },
      {
        "name": "Lord Arthur Pendelton",
        "role": "Der verarmte Gutsherr",
        "bio": "Trägt stets einen silbernen Siegelring und hinkt leicht am linken Bein."
      }
    ],
    "weaponOptions": [
      "Schwerer Messing-Kerzenleuchter",
      "Antiker Brieföffner",
      "Vergifteter Rotwein (Arsen)",
      "Kaminzange aus Schmiedeeisen"
    ],
    "motiveOptions": [
      "Vertuschung eines Kunstraubs",
      "Erpressung wegen eines alten Skandals",
      "Rache für einen ruinierten Ruf",
      "Streit um ein gefälschtes Testament"
    ],
    "solution": {
      "culprit": "Baron Viktor von Krolock",
      "weapon": "Kaminzange aus Schmiedeeisen",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Baron Viktor von Krolock (Der undurchsichtige Bankier) ermordete Direktor Julius Weber mit 'Kaminzange aus Schmiedeeisen'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Baron Viktor von Krolock hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Madame Sophie Moreau hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c1"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Graue Asche einer teuren Havanna-Zigarre auf dem Perserteppich.",
            "icon": "🔍",
            "id": "c2"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Schwarze Rußabdrücke befinden sich am Ärmel des Opfers.",
            "icon": "🗡️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Major Richard Thorne führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c4"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c5"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein zerknüllter Börsenbericht aus London in der Ecke des Raumes.",
            "icon": "🔍",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c7"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c8"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Die schmiedeeiserne Kaminzange liegt nicht an ihrem Platz, sondern wurde mit Rußspuren unter das Sofa geschoben.",
            "icon": "🗡️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein einzelner Manschettenknopf aus geschliffenem schwarzem Onyx.",
            "icon": "🔍",
            "id": "c10"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c11"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Lord Arthur Pendelton befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 23,
    "title": "Fall #23: Der letzte Ton der Diva",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Kommerzienrat Friedrich Bäcker, den einflussreichen Industriellen, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Kommerzienrat Friedrich Bäcker",
    "suspects": [
      {
        "name": "Clara Sterling",
        "role": "Die scharfsinnige Privatsekretärin",
        "bio": "Kennt jedes Geheimnis der Gäste und trägt eine goldene Taschenuhr."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      },
      {
        "name": "Lord Arthur Pendelton",
        "role": "Der verarmte Gutsherr",
        "bio": "Trägt stets einen silbernen Siegelring und hinkt leicht am linken Bein."
      },
      {
        "name": "Pater Thomas",
        "role": "Der schweigsame Dorfpfarrer",
        "bio": "Trägt ein abgewetztes Gebetbuch und kennt die Beichten des ganzen Ortes."
      }
    ],
    "weaponOptions": [
      "Seidenschal",
      "Antiker Brieföffner",
      "Kaminzange aus Schmiedeeisen",
      "Kristall-Karaffe"
    ],
    "motiveOptions": [
      "Streit um ein gefälschtes Testament",
      "Eifersucht und verschmähte Liebe",
      "Rache für einen ruinierten Ruf",
      "Erpressung wegen eines alten Skandals"
    ],
    "solution": {
      "culprit": "Pater Thomas",
      "weapon": "Kristall-Karaffe",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Pater Thomas (Der schweigsame Dorfpfarrer) ermordete Kommerzienrat Friedrich Bäcker mit 'Kristall-Karaffe'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Pater Thomas hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Scherben aus schwerem Bleikristall liegen verstreut auf dem Teppich – doch es roch nicht nach Alkohol.",
            "icon": "🗡️",
            "id": "c1"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Clara Sterling führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c2"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Lord Arthur Pendelton befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein abgewetztes schwarzes Lesezeichen aus einem Gebetbuch.",
            "icon": "🔍",
            "id": "c4"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Rosenkranz-Glied aus dunklem Olivenholz lag neben der Tür.",
            "icon": "🔍",
            "id": "c5"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Der schwere Glasstopfen einer Karaffe lag blutverschmiert neben dem Tatort.",
            "icon": "🗡️",
            "id": "c7"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Wachstropfen einer geweihten Kirchenkerze auf der Schwelle.",
            "icon": "🔍",
            "id": "c8"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c10"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Gräfin Eleonore von Hohenberg hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c11"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 24,
    "title": "Fall #24: Dunkle Geschäfte in Greenrock",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Madame Hortense Dubois, die berühmte Theaterkritikerin, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Madame Hortense Dubois",
    "suspects": [
      {
        "name": "Clara Sterling",
        "role": "Die scharfsinnige Privatsekretärin",
        "bio": "Kennt jedes Geheimnis der Gäste und trägt eine goldene Taschenuhr."
      },
      {
        "name": "Baron Viktor von Krolock",
        "role": "Der undurchsichtige Bankier",
        "bio": "Raucht schwere Havanna-Zigarren und trägt Manschettenknöpfe aus Onyx."
      },
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      },
      {
        "name": "Dr. Maximilian von Stein",
        "role": "Der exzentrische Hausarzt",
        "bio": "Hat stets seine schwarze Ledertasche dabei und riecht nach Äther."
      }
    ],
    "weaponOptions": [
      "Injektionsspritze mit Digitalis",
      "Antiker Brieföffner",
      "Seltener Schierling-Extrakt",
      "Kaminzange aus Schmiedeeisen"
    ],
    "motiveOptions": [
      "Vertuschung eines Kunstraubs",
      "Rache für einen ruinierten Ruf",
      "Eifersucht und verschmähte Liebe",
      "Veruntreuung von Stiftungsgeldern"
    ],
    "solution": {
      "culprit": "Major Richard Thorne",
      "weapon": "Injektionsspritze mit Digitalis",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Major Richard Thorne (Der Großwildjäger) ermordete Madame Hortense Dubois mit 'Injektionsspritze mit Digitalis'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Major Richard Thorne hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c1"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c2"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein starker Geruch nach torfigem Single Malt Whisky aus einem umgestoßenen Glas.",
            "icon": "🔍",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Kratzer am Türrahmen, verursacht durch eine schwere Gürtelschnalle.",
            "icon": "🔍",
            "id": "c4"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Dr. Maximilian von Stein hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c5"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c7"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Clara Sterling führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c8"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Eine zerbrochene Glasspritze lag im Papierkorb, versteckt unter alten Zeitungen.",
            "icon": "🗡️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Baron Viktor von Krolock befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c10"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Eine winzige Einstichstelle am Handgelenk des Opfers wurde mit einem Pflaster überklebt.",
            "icon": "🗡️",
            "id": "c11"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein kleiner Messingknopf einer alten Jagduniform.",
            "icon": "🔍",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 25,
    "title": "Fall #25: Die Rache des Vergessenen",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Notar Dr. Albrecht Richter, den Verwalter der Familienvermögen, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Notar Dr. Albrecht Richter",
    "suspects": [
      {
        "name": "Inspektor a.D. Heinrich Falk",
        "role": "Der pensionierte Ermittler",
        "bio": "Notiert alles in ein kleines rotes Notizbuch und trägt Tweed."
      },
      {
        "name": "Professor Gustav Lindner",
        "role": "Der Botaniker & Giftkundler",
        "bio": "Hat erdverschmierte Fingernägel und züchtet exotische Nachtschattengewächse."
      },
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      }
    ],
    "weaponOptions": [
      "Seidenschal",
      "Injektionsspritze mit Digitalis",
      "Kaminzange aus Schmiedeeisen",
      "Vergifteter Rotwein (Arsen)"
    ],
    "motiveOptions": [
      "Vertuschung eines Kunstraubs",
      "Erpressung wegen eines alten Skandals",
      "Streit um ein gefälschtes Testament",
      "Rache für einen ruinierten Ruf"
    ],
    "solution": {
      "culprit": "Inspektor a.D. Heinrich Falk",
      "weapon": "Vergifteter Rotwein (Arsen)",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Inspektor a.D. Heinrich Falk (Der pensionierte Ermittler) ermordete Notar Dr. Albrecht Richter mit 'Vergifteter Rotwein (Arsen)'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Inspektor a.D. Heinrich Falk hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Die Weinflasche auf dem Servierwagen zeigt feine Kristallablagerungen am Flaschenhals.",
            "icon": "🗡️",
            "id": "c1"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c2"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Ein umgestürztes Kristallglas mit einem weißlichen, bitter riechenden Bodensatz.",
            "icon": "🗡️",
            "id": "c4"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Eine herausgerissene Seite aus einem kleinen roten Notizbuch mit stenografischen Zeichen.",
            "icon": "🔍",
            "id": "c5"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Der Geruch von Pfeifentabak der Sorte 'Old England' liegt schwer im Raum.",
            "icon": "🔍",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Gräfin Eleonore von Hohenberg hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c7"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein einzelner Faden aus braunem schottischem Tweed hing an der Türklinke.",
            "icon": "🔍",
            "id": "c8"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Major Richard Thorne führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c10"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Professor Gustav Lindner befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c11"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 26,
    "title": "Fall #26: Tödliche Eifersucht",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Antiquitätenhändler Samuel Klein, den Experten für seltene Schätze, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Antiquitätenhändler Samuel Klein",
    "suspects": [
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      },
      {
        "name": "Madame Sophie Moreau",
        "role": "Die französische Modeschöpferin",
        "bio": "Verwendet ein unverwechselbares Lavendel-Parfüm und führt eine silberne Schere."
      },
      {
        "name": "Professor Gustav Lindner",
        "role": "Der Botaniker & Giftkundler",
        "bio": "Hat erdverschmierte Fingernägel und züchtet exotische Nachtschattengewächse."
      },
      {
        "name": "Baron Viktor von Krolock",
        "role": "Der undurchsichtige Bankier",
        "bio": "Raucht schwere Havanna-Zigarren und trägt Manschettenknöpfe aus Onyx."
      }
    ],
    "weaponOptions": [
      "Antiker Brieföffner",
      "Kaminzange aus Schmiedeeisen",
      "Seltener Schierling-Extrakt",
      "Kristall-Karaffe"
    ],
    "motiveOptions": [
      "Streit um ein gefälschtes Testament",
      "Veruntreuung von Stiftungsgeldern",
      "Rache für einen ruinierten Ruf",
      "Vertuschung eines Kunstraubs"
    ],
    "solution": {
      "culprit": "Baron Viktor von Krolock",
      "weapon": "Antiker Brieföffner",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Baron Viktor von Krolock (Der undurchsichtige Bankier) ermordete Antiquitätenhändler Samuel Klein mit 'Antiker Brieföffner'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Baron Viktor von Krolock hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Graue Asche einer teuren Havanna-Zigarre auf dem Perserteppich.",
            "icon": "🔍",
            "id": "c1"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c2"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Eine schmale, präzise Stichspur im Polster des Sessels deutet auf eine dünne Klinge hin.",
            "icon": "🗡️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Professor Gustav Lindner führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c4"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Madame Sophie Moreau befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c5"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c7"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Auf dem Schreibtisch fehlt der wertvolle silberne Brieföffner aus seiner Lederhülle.",
            "icon": "🗡️",
            "id": "c8"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein zerknüllter Börsenbericht aus London in der Ecke des Raumes.",
            "icon": "🔍",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Major Richard Thorne hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c10"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein einzelner Manschettenknopf aus geschliffenem schwarzem Onyx.",
            "icon": "🔍",
            "id": "c11"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 27,
    "title": "Fall #27: Der Mann mit dem Siegelring",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Baronin Mathilde von Greif, die Mäzenin der Künste, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Baronin Mathilde von Greif",
    "suspects": [
      {
        "name": "Professor Gustav Lindner",
        "role": "Der Botaniker & Giftkundler",
        "bio": "Hat erdverschmierte Fingernägel und züchtet exotische Nachtschattengewächse."
      },
      {
        "name": "Dr. Maximilian von Stein",
        "role": "Der exzentrische Hausarzt",
        "bio": "Hat stets seine schwarze Ledertasche dabei und riecht nach Äther."
      },
      {
        "name": "Inspektor a.D. Heinrich Falk",
        "role": "Der pensionierte Ermittler",
        "bio": "Notiert alles in ein kleines rotes Notizbuch und trägt Tweed."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      }
    ],
    "weaponOptions": [
      "Kristall-Karaffe",
      "Schwerer Messing-Kerzenleuchter",
      "Kaminzange aus Schmiedeeisen",
      "Vergifteter Rotwein (Arsen)"
    ],
    "motiveOptions": [
      "Erpressung wegen eines alten Skandals",
      "Eifersucht und verschmähte Liebe",
      "Rache für einen ruinierten Ruf",
      "Streit um ein gefälschtes Testament"
    ],
    "solution": {
      "culprit": "Inspektor a.D. Heinrich Falk",
      "weapon": "Schwerer Messing-Kerzenleuchter",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Inspektor a.D. Heinrich Falk (Der pensionierte Ermittler) ermordete Baronin Mathilde von Greif mit 'Schwerer Messing-Kerzenleuchter'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Inspektor a.D. Heinrich Falk hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Dr. Maximilian von Stein hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c1"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c2"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c4"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Der Geruch von Pfeifentabak der Sorte 'Old England' liegt schwer im Raum.",
            "icon": "🔍",
            "id": "c5"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Der linke Kerzenleuchter vom Kaminsims ist verbogen und weist dunkle Flecken am Sockel auf.",
            "icon": "🗡️",
            "id": "c7"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Professor Gustav Lindner befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c8"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Kerzenwachs ist über den Boden verspritzt, als wäre der Leuchter hastig geschwungen worden.",
            "icon": "🗡️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Gräfin Eleonore von Hohenberg führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c10"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein einzelner Faden aus braunem schottischem Tweed hing an der Türklinke.",
            "icon": "🔍",
            "id": "c11"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Eine herausgerissene Seite aus einem kleinen roten Notizbuch mit stenografischen Zeichen.",
            "icon": "🔍",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 28,
    "title": "Fall #28: Das Geheimnis der alten Partitur",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Kapitän Henrik Lindholm, den weitgereisten Abenteurer, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Kapitän Henrik Lindholm",
    "suspects": [
      {
        "name": "Baron Viktor von Krolock",
        "role": "Der undurchsichtige Bankier",
        "bio": "Raucht schwere Havanna-Zigarren und trägt Manschettenknöpfe aus Onyx."
      },
      {
        "name": "Clara Sterling",
        "role": "Die scharfsinnige Privatsekretärin",
        "bio": "Kennt jedes Geheimnis der Gäste und trägt eine goldene Taschenuhr."
      },
      {
        "name": "Lord Arthur Pendelton",
        "role": "Der verarmte Gutsherr",
        "bio": "Trägt stets einen silbernen Siegelring und hinkt leicht am linken Bein."
      },
      {
        "name": "Lady Victoria Vance",
        "role": "Die gefeierte Operndiva",
        "bio": "Raucht parfümierte Zigaretten und trägt eine Brosche aus Smaragden."
      }
    ],
    "weaponOptions": [
      "Antiker Brieföffner",
      "Kaminzange aus Schmiedeeisen",
      "Seidenschal",
      "Injektionsspritze mit Digitalis"
    ],
    "motiveOptions": [
      "Rache für einen ruinierten Ruf",
      "Vertuschung eines Kunstraubs",
      "Eifersucht und verschmähte Liebe",
      "Erpressung wegen eines alten Skandals"
    ],
    "solution": {
      "culprit": "Clara Sterling",
      "weapon": "Seidenschal",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Clara Sterling (Die scharfsinnige Privatsekretärin) ermordete Kapitän Henrik Lindholm mit 'Seidenschal'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Clara Sterling hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein stenografierter Terminkalender, in dem der heutige Abend rot durchgestrichen ist.",
            "icon": "🔍",
            "id": "c1"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Füllfederhalter mit auslaufender blauer Tinte auf dem Schreibtisch.",
            "icon": "🔍",
            "id": "c2"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Ein langer, reißfester Schal wurde hastig hinter eine Kommode gestopft.",
            "icon": "🗡️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c4"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Das leise Ticken einer verlorenen goldenen Taschenuhr war hinter dem Bücherregal zu hören.",
            "icon": "🔍",
            "id": "c5"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Lady Victoria Vance hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c7"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Lord Arthur Pendelton führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c8"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Feine Seidenfasern fanden sich am Kragen des Opfers.",
            "icon": "🗡️",
            "id": "c10"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c11"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Baron Viktor von Krolock befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 29,
    "title": "Fall #29: Ein kaltblütiger Plan",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Bankier Oswald Goldmann, den Geldgeber des Ensembles, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Bankier Oswald Goldmann",
    "suspects": [
      {
        "name": "Madame Sophie Moreau",
        "role": "Die französische Modeschöpferin",
        "bio": "Verwendet ein unverwechselbares Lavendel-Parfüm und führt eine silberne Schere."
      },
      {
        "name": "Dr. Maximilian von Stein",
        "role": "Der exzentrische Hausarzt",
        "bio": "Hat stets seine schwarze Ledertasche dabei und riecht nach Äther."
      },
      {
        "name": "Elena Rostova",
        "role": "Die ehemalige Primaballerina",
        "bio": "Bewegt sich lautlos und trägt einen Schal aus roter Kaschmirwolle."
      },
      {
        "name": "Inspektor a.D. Heinrich Falk",
        "role": "Der pensionierte Ermittler",
        "bio": "Notiert alles in ein kleines rotes Notizbuch und trägt Tweed."
      }
    ],
    "weaponOptions": [
      "Seltener Schierling-Extrakt",
      "Antiker Brieföffner",
      "Vergifteter Rotwein (Arsen)",
      "Injektionsspritze mit Digitalis"
    ],
    "motiveOptions": [
      "Erpressung wegen eines alten Skandals",
      "Rache für einen ruinierten Ruf",
      "Eifersucht und verschmähte Liebe",
      "Streit um ein gefälschtes Testament"
    ],
    "solution": {
      "culprit": "Dr. Maximilian von Stein",
      "weapon": "Seltener Schierling-Extrakt",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Dr. Maximilian von Stein (Der exzentrische Hausarzt) ermordete Bankier Oswald Goldmann mit 'Seltener Schierling-Extrakt'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Dr. Maximilian von Stein hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Rezeptblock-Zettel mit der lateinischen Notiz 'Cave dosis!' lag unter dem Sessel.",
            "icon": "🔍",
            "id": "c1"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein deutlicher Geruch nach medizinischem Äther hängt noch immer in der Luft.",
            "icon": "🔍",
            "id": "c2"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Elena Rostova hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Madame Sophie Moreau führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c4"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c5"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c7"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Ein eigentümlicher, mäuseartiger Geruch nach Schierling entströmt der Teetasse des Opfers.",
            "icon": "🗡️",
            "id": "c8"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Ein winziges, leeres Apothekerfläschchen mit einem Totenkopf-Etikett rollte unter den Schrank.",
            "icon": "🗡️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein abgerissener schwarzer Lederriemen, wie er an alten Arzttaschen verwendet wird.",
            "icon": "🔍",
            "id": "c10"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Inspektor a.D. Heinrich Falk befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c11"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 30,
    "title": "Fall #30: Die Nacht des Sturms",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Schauspielerin Marguerite Bellefleur, den gefeierten Star der Bühne, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Schauspielerin Marguerite Bellefleur",
    "suspects": [
      {
        "name": "Lord Arthur Pendelton",
        "role": "Der verarmte Gutsherr",
        "bio": "Trägt stets einen silbernen Siegelring und hinkt leicht am linken Bein."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      },
      {
        "name": "Lady Victoria Vance",
        "role": "Die gefeierte Operndiva",
        "bio": "Raucht parfümierte Zigaretten und trägt eine Brosche aus Smaragden."
      },
      {
        "name": "Dr. Maximilian von Stein",
        "role": "Der exzentrische Hausarzt",
        "bio": "Hat stets seine schwarze Ledertasche dabei und riecht nach Äther."
      }
    ],
    "weaponOptions": [
      "Seltener Schierling-Extrakt",
      "Kaminzange aus Schmiedeeisen",
      "Antiker Brieföffner",
      "Schwerer Messing-Kerzenleuchter"
    ],
    "motiveOptions": [
      "Rache für einen ruinierten Ruf",
      "Vertuschung eines Kunstraubs",
      "Eifersucht und verschmähte Liebe",
      "Veruntreuung von Stiftungsgeldern"
    ],
    "solution": {
      "culprit": "Gräfin Eleonore von Hohenberg",
      "weapon": "Kaminzange aus Schmiedeeisen",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Gräfin Eleonore von Hohenberg (Die Kunstsammlerin) ermordete Schauspielerin Marguerite Bellefleur mit 'Kaminzange aus Schmiedeeisen'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Gräfin Eleonore von Hohenberg hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c1"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Die schmiedeeiserne Kaminzange liegt nicht an ihrem Platz, sondern wurde mit Rußspuren unter das Sofa geschoben.",
            "icon": "🗡️",
            "id": "c2"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Lady Victoria Vance hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c4"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Schwarze Rußabdrücke befinden sich am Ärmel des Opfers.",
            "icon": "🗡️",
            "id": "c5"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein verlorener Perlmuttknopf von einem teuren Abendkleid.",
            "icon": "🔍",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c7"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c8"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein zerrissener weißer Seidenhandschuh lag halb verborgen unter dem Sofa.",
            "icon": "🔍",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Lord Arthur Pendelton führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c10"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein Auktionskatalog von Sotheby's mit handschriftlichen Anmerkungen am Rand.",
            "icon": "🔍",
            "id": "c11"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Dr. Maximilian von Stein befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 31,
    "title": "Fall #31: Mord im Kerzenschein",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Sir Reginald Blackwood, den wohlhabenden Hausherrn, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Sir Reginald Blackwood",
    "suspects": [
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      },
      {
        "name": "Lord Arthur Pendelton",
        "role": "Der verarmte Gutsherr",
        "bio": "Trägt stets einen silbernen Siegelring und hinkt leicht am linken Bein."
      },
      {
        "name": "Pater Thomas",
        "role": "Der schweigsame Dorfpfarrer",
        "bio": "Trägt ein abgewetztes Gebetbuch und kennt die Beichten des ganzen Ortes."
      }
    ],
    "weaponOptions": [
      "Antiker Brieföffner",
      "Kristall-Karaffe",
      "Injektionsspritze mit Digitalis",
      "Seidenschal"
    ],
    "motiveOptions": [
      "Eifersucht und verschmähte Liebe",
      "Veruntreuung von Stiftungsgeldern",
      "Erpressung wegen eines alten Skandals",
      "Rache für einen ruinierten Ruf"
    ],
    "solution": {
      "culprit": "Major Richard Thorne",
      "weapon": "Kristall-Karaffe",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Major Richard Thorne (Der Großwildjäger) ermordete Sir Reginald Blackwood mit 'Kristall-Karaffe'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Major Richard Thorne hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein starker Geruch nach torfigem Single Malt Whisky aus einem umgestoßenen Glas.",
            "icon": "🔍",
            "id": "c1"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Pater Thomas hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c2"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Der schwere Glasstopfen einer Karaffe lag blutverschmiert neben dem Tatort.",
            "icon": "🗡️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Scherben aus schwerem Bleikristall liegen verstreut auf dem Teppich – doch es roch nicht nach Alkohol.",
            "icon": "🗡️",
            "id": "c4"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Kratzer am Türrahmen, verursacht durch eine schwere Gürtelschnalle.",
            "icon": "🔍",
            "id": "c5"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Gräfin Eleonore von Hohenberg befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c7"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein kleiner Messingknopf einer alten Jagduniform.",
            "icon": "🔍",
            "id": "c8"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Lord Arthur Pendelton führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c10"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c11"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 32,
    "title": "Fall #32: Das falsche Alibi",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Direktor Julius Weber, den Leiter des Stadttheaters, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Direktor Julius Weber",
    "suspects": [
      {
        "name": "Lord Arthur Pendelton",
        "role": "Der verarmte Gutsherr",
        "bio": "Trägt stets einen silbernen Siegelring und hinkt leicht am linken Bein."
      },
      {
        "name": "Baron Viktor von Krolock",
        "role": "Der undurchsichtige Bankier",
        "bio": "Raucht schwere Havanna-Zigarren und trägt Manschettenknöpfe aus Onyx."
      },
      {
        "name": "Lady Victoria Vance",
        "role": "Die gefeierte Operndiva",
        "bio": "Raucht parfümierte Zigaretten und trägt eine Brosche aus Smaragden."
      },
      {
        "name": "Madame Sophie Moreau",
        "role": "Die französische Modeschöpferin",
        "bio": "Verwendet ein unverwechselbares Lavendel-Parfüm und führt eine silberne Schere."
      }
    ],
    "weaponOptions": [
      "Kristall-Karaffe",
      "Kaminzange aus Schmiedeeisen",
      "Schwerer Messing-Kerzenleuchter",
      "Injektionsspritze mit Digitalis"
    ],
    "motiveOptions": [
      "Eifersucht und verschmähte Liebe",
      "Veruntreuung von Stiftungsgeldern",
      "Streit um ein gefälschtes Testament",
      "Rache für einen ruinierten Ruf"
    ],
    "solution": {
      "culprit": "Madame Sophie Moreau",
      "weapon": "Injektionsspritze mit Digitalis",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Madame Sophie Moreau (Die französische Modeschöpferin) ermordete Direktor Julius Weber mit 'Injektionsspritze mit Digitalis'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Madame Sophie Moreau hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Baron Viktor von Krolock hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c1"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c2"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c4"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein feiner Silberfaden und ein Stück Schneiderkreide auf dem Boden.",
            "icon": "🔍",
            "id": "c5"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Eine winzige Einstichstelle am Handgelenk des Opfers wurde mit einem Pflaster überklebt.",
            "icon": "🗡️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Etikett eines Pariser Modehauses, das beim hastigen Gehen abriss.",
            "icon": "🔍",
            "id": "c7"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Eine zerbrochene Glasspritze lag im Papierkorb, versteckt unter alten Zeitungen.",
            "icon": "🗡️",
            "id": "c8"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein intensiver Duft nach französischem Lavendel-Parfüm haftet an den Polstern.",
            "icon": "🔍",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c10"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Lord Arthur Pendelton befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c11"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Lady Victoria Vance führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 33,
    "title": "Fall #33: Die Spur aus Asche",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Kommerzienrat Friedrich Bäcker, den einflussreichen Industriellen, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Kommerzienrat Friedrich Bäcker",
    "suspects": [
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      },
      {
        "name": "Madame Sophie Moreau",
        "role": "Die französische Modeschöpferin",
        "bio": "Verwendet ein unverwechselbares Lavendel-Parfüm und führt eine silberne Schere."
      },
      {
        "name": "Elena Rostova",
        "role": "Die ehemalige Primaballerina",
        "bio": "Bewegt sich lautlos und trägt einen Schal aus roter Kaschmirwolle."
      },
      {
        "name": "Dr. Maximilian von Stein",
        "role": "Der exzentrische Hausarzt",
        "bio": "Hat stets seine schwarze Ledertasche dabei und riecht nach Äther."
      }
    ],
    "weaponOptions": [
      "Antiker Brieföffner",
      "Kaminzange aus Schmiedeeisen",
      "Seltener Schierling-Extrakt",
      "Vergifteter Rotwein (Arsen)"
    ],
    "motiveOptions": [
      "Erpressung wegen eines alten Skandals",
      "Streit um ein gefälschtes Testament",
      "Rache für einen ruinierten Ruf",
      "Eifersucht und verschmähte Liebe"
    ],
    "solution": {
      "culprit": "Elena Rostova",
      "weapon": "Vergifteter Rotwein (Arsen)",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Elena Rostova (Die ehemalige Primaballerina) ermordete Kommerzienrat Friedrich Bäcker mit 'Vergifteter Rotwein (Arsen)'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Elena Rostova hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Eine Haarnadel mit einer kleinen schwarzen Perle lag auf dem Boden.",
            "icon": "🔍",
            "id": "c1"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein feiner roter Kaschmirfaden hat sich am Stuhlbein verfangen.",
            "icon": "🔍",
            "id": "c2"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Madame Sophie Moreau führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c4"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c5"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Ein umgestürztes Kristallglas mit einem weißlichen, bitter riechenden Bodensatz.",
            "icon": "🗡️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Kaum sichtbare Schleifspuren von weichen Tanzschuhen auf dem gewachsten Boden.",
            "icon": "🔍",
            "id": "c7"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c8"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Dr. Maximilian von Stein befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c10"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Die Weinflasche auf dem Servierwagen zeigt feine Kristallablagerungen am Flaschenhals.",
            "icon": "🗡️",
            "id": "c11"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Gräfin Eleonore von Hohenberg hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 34,
    "title": "Fall #34: Der Tod des Kritikers",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Madame Hortense Dubois, die berühmte Theaterkritikerin, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Madame Hortense Dubois",
    "suspects": [
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      },
      {
        "name": "Madame Sophie Moreau",
        "role": "Die französische Modeschöpferin",
        "bio": "Verwendet ein unverwechselbares Lavendel-Parfüm und führt eine silberne Schere."
      },
      {
        "name": "Professor Gustav Lindner",
        "role": "Der Botaniker & Giftkundler",
        "bio": "Hat erdverschmierte Fingernägel und züchtet exotische Nachtschattengewächse."
      },
      {
        "name": "Clara Sterling",
        "role": "Die scharfsinnige Privatsekretärin",
        "bio": "Kennt jedes Geheimnis der Gäste und trägt eine goldene Taschenuhr."
      }
    ],
    "weaponOptions": [
      "Antiker Brieföffner",
      "Injektionsspritze mit Digitalis",
      "Seidenschal",
      "Vergifteter Rotwein (Arsen)"
    ],
    "motiveOptions": [
      "Rache für einen ruinierten Ruf",
      "Eifersucht und verschmähte Liebe",
      "Streit um ein gefälschtes Testament",
      "Vertuschung eines Kunstraubs"
    ],
    "solution": {
      "culprit": "Clara Sterling",
      "weapon": "Antiker Brieföffner",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Clara Sterling (Die scharfsinnige Privatsekretärin) ermordete Madame Hortense Dubois mit 'Antiker Brieföffner'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Clara Sterling hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Füllfederhalter mit auslaufender blauer Tinte auf dem Schreibtisch.",
            "icon": "🔍",
            "id": "c1"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Eine schmale, präzise Stichspur im Polster des Sessels deutet auf eine dünne Klinge hin.",
            "icon": "🗡️",
            "id": "c2"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Das leise Ticken einer verlorenen goldenen Taschenuhr war hinter dem Bücherregal zu hören.",
            "icon": "🔍",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Auf dem Schreibtisch fehlt der wertvolle silberne Brieföffner aus seiner Lederhülle.",
            "icon": "🗡️",
            "id": "c4"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c5"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein stenografierter Terminkalender, in dem der heutige Abend rot durchgestrichen ist.",
            "icon": "🔍",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Gräfin Eleonore von Hohenberg führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c7"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c8"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Professor Gustav Lindner befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c10"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c11"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Madame Sophie Moreau hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 35,
    "title": "Fall #35: Ein mörderisches Erbe",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Notar Dr. Albrecht Richter, den Verwalter der Familienvermögen, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Notar Dr. Albrecht Richter",
    "suspects": [
      {
        "name": "Clara Sterling",
        "role": "Die scharfsinnige Privatsekretärin",
        "bio": "Kennt jedes Geheimnis der Gäste und trägt eine goldene Taschenuhr."
      },
      {
        "name": "Dr. Maximilian von Stein",
        "role": "Der exzentrische Hausarzt",
        "bio": "Hat stets seine schwarze Ledertasche dabei und riecht nach Äther."
      },
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      },
      {
        "name": "Elena Rostova",
        "role": "Die ehemalige Primaballerina",
        "bio": "Bewegt sich lautlos und trägt einen Schal aus roter Kaschmirwolle."
      }
    ],
    "weaponOptions": [
      "Antiker Brieföffner",
      "Seltener Schierling-Extrakt",
      "Schwerer Messing-Kerzenleuchter",
      "Vergifteter Rotwein (Arsen)"
    ],
    "motiveOptions": [
      "Eifersucht und verschmähte Liebe",
      "Erpressung wegen eines alten Skandals",
      "Veruntreuung von Stiftungsgeldern",
      "Streit um ein gefälschtes Testament"
    ],
    "solution": {
      "culprit": "Elena Rostova",
      "weapon": "Schwerer Messing-Kerzenleuchter",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Elena Rostova (Die ehemalige Primaballerina) ermordete Notar Dr. Albrecht Richter mit 'Schwerer Messing-Kerzenleuchter'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Elena Rostova hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c1"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Dr. Maximilian von Stein führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c2"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Der linke Kerzenleuchter vom Kaminsims ist verbogen und weist dunkle Flecken am Sockel auf.",
            "icon": "🗡️",
            "id": "c4"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Eine Haarnadel mit einer kleinen schwarzen Perle lag auf dem Boden.",
            "icon": "🔍",
            "id": "c5"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein feiner roter Kaschmirfaden hat sich am Stuhlbein verfangen.",
            "icon": "🔍",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Major Richard Thorne hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c7"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c8"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Kerzenwachs ist über den Boden verspritzt, als wäre der Leuchter hastig geschwungen worden.",
            "icon": "🗡️",
            "id": "c10"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Clara Sterling befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c11"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Kaum sichtbare Schleifspuren von weichen Tanzschuhen auf dem gewachsten Boden.",
            "icon": "🔍",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 36,
    "title": "Fall #36: Das Geheimnis der Geheimtür",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Antiquitätenhändler Samuel Klein, den Experten für seltene Schätze, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Antiquitätenhändler Samuel Klein",
    "suspects": [
      {
        "name": "Elena Rostova",
        "role": "Die ehemalige Primaballerina",
        "bio": "Bewegt sich lautlos und trägt einen Schal aus roter Kaschmirwolle."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      },
      {
        "name": "Inspektor a.D. Heinrich Falk",
        "role": "Der pensionierte Ermittler",
        "bio": "Notiert alles in ein kleines rotes Notizbuch und trägt Tweed."
      },
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      }
    ],
    "weaponOptions": [
      "Kristall-Karaffe",
      "Seltener Schierling-Extrakt",
      "Vergifteter Rotwein (Arsen)",
      "Seidenschal"
    ],
    "motiveOptions": [
      "Eifersucht und verschmähte Liebe",
      "Vertuschung eines Kunstraubs",
      "Rache für einen ruinierten Ruf",
      "Streit um ein gefälschtes Testament"
    ],
    "solution": {
      "culprit": "Inspektor a.D. Heinrich Falk",
      "weapon": "Seidenschal",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Inspektor a.D. Heinrich Falk (Der pensionierte Ermittler) ermordete Antiquitätenhändler Samuel Klein mit 'Seidenschal'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Inspektor a.D. Heinrich Falk hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Elena Rostova führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c1"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c2"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Der Geruch von Pfeifentabak der Sorte 'Old England' liegt schwer im Raum.",
            "icon": "🔍",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c4"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Major Richard Thorne befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c5"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Eine herausgerissene Seite aus einem kleinen roten Notizbuch mit stenografischen Zeichen.",
            "icon": "🔍",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Ein langer, reißfester Schal wurde hastig hinter eine Kommode gestopft.",
            "icon": "🗡️",
            "id": "c7"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Gräfin Eleonore von Hohenberg hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c8"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Feine Seidenfasern fanden sich am Kragen des Opfers.",
            "icon": "🗡️",
            "id": "c10"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein einzelner Faden aus braunem schottischem Tweed hing an der Türklinke.",
            "icon": "🔍",
            "id": "c11"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 37,
    "title": "Fall #37: Verhängnisvolle Begegnung",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Baronin Mathilde von Greif, die Mäzenin der Künste, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Baronin Mathilde von Greif",
    "suspects": [
      {
        "name": "Elena Rostova",
        "role": "Die ehemalige Primaballerina",
        "bio": "Bewegt sich lautlos und trägt einen Schal aus roter Kaschmirwolle."
      },
      {
        "name": "Pater Thomas",
        "role": "Der schweigsame Dorfpfarrer",
        "bio": "Trägt ein abgewetztes Gebetbuch und kennt die Beichten des ganzen Ortes."
      },
      {
        "name": "Clara Sterling",
        "role": "Die scharfsinnige Privatsekretärin",
        "bio": "Kennt jedes Geheimnis der Gäste und trägt eine goldene Taschenuhr."
      },
      {
        "name": "Inspektor a.D. Heinrich Falk",
        "role": "Der pensionierte Ermittler",
        "bio": "Notiert alles in ein kleines rotes Notizbuch und trägt Tweed."
      }
    ],
    "weaponOptions": [
      "Seltener Schierling-Extrakt",
      "Kaminzange aus Schmiedeeisen",
      "Antiker Brieföffner",
      "Seidenschal"
    ],
    "motiveOptions": [
      "Veruntreuung von Stiftungsgeldern",
      "Rache für einen ruinierten Ruf",
      "Eifersucht und verschmähte Liebe",
      "Erpressung wegen eines alten Skandals"
    ],
    "solution": {
      "culprit": "Pater Thomas",
      "weapon": "Seltener Schierling-Extrakt",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Pater Thomas (Der schweigsame Dorfpfarrer) ermordete Baronin Mathilde von Greif mit 'Seltener Schierling-Extrakt'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Pater Thomas hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein abgewetztes schwarzes Lesezeichen aus einem Gebetbuch.",
            "icon": "🔍",
            "id": "c1"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c2"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Ein winziges, leeres Apothekerfläschchen mit einem Totenkopf-Etikett rollte unter den Schrank.",
            "icon": "🗡️",
            "id": "c4"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c5"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Ein eigentümlicher, mäuseartiger Geruch nach Schierling entströmt der Teetasse des Opfers.",
            "icon": "🗡️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Inspektor a.D. Heinrich Falk führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c7"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Clara Sterling befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c8"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Wachstropfen einer geweihten Kirchenkerze auf der Schwelle.",
            "icon": "🔍",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Rosenkranz-Glied aus dunklem Olivenholz lag neben der Tür.",
            "icon": "🔍",
            "id": "c10"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Elena Rostova hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c11"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 38,
    "title": "Fall #38: Die letzte Fahrt der Kutsche",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Kapitän Henrik Lindholm, den weitgereisten Abenteurer, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Kapitän Henrik Lindholm",
    "suspects": [
      {
        "name": "Baron Viktor von Krolock",
        "role": "Der undurchsichtige Bankier",
        "bio": "Raucht schwere Havanna-Zigarren und trägt Manschettenknöpfe aus Onyx."
      },
      {
        "name": "Inspektor a.D. Heinrich Falk",
        "role": "Der pensionierte Ermittler",
        "bio": "Notiert alles in ein kleines rotes Notizbuch und trägt Tweed."
      },
      {
        "name": "Lady Victoria Vance",
        "role": "Die gefeierte Operndiva",
        "bio": "Raucht parfümierte Zigaretten und trägt eine Brosche aus Smaragden."
      },
      {
        "name": "Clara Sterling",
        "role": "Die scharfsinnige Privatsekretärin",
        "bio": "Kennt jedes Geheimnis der Gäste und trägt eine goldene Taschenuhr."
      }
    ],
    "weaponOptions": [
      "Kaminzange aus Schmiedeeisen",
      "Seidenschal",
      "Schwerer Messing-Kerzenleuchter",
      "Seltener Schierling-Extrakt"
    ],
    "motiveOptions": [
      "Erpressung wegen eines alten Skandals",
      "Streit um ein gefälschtes Testament",
      "Eifersucht und verschmähte Liebe",
      "Rache für einen ruinierten Ruf"
    ],
    "solution": {
      "culprit": "Clara Sterling",
      "weapon": "Kaminzange aus Schmiedeeisen",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Clara Sterling (Die scharfsinnige Privatsekretärin) ermordete Kapitän Henrik Lindholm mit 'Kaminzange aus Schmiedeeisen'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Clara Sterling hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c1"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Das leise Ticken einer verlorenen goldenen Taschenuhr war hinter dem Bücherregal zu hören.",
            "icon": "🔍",
            "id": "c2"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Lady Victoria Vance hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Füllfederhalter mit auslaufender blauer Tinte auf dem Schreibtisch.",
            "icon": "🔍",
            "id": "c4"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c5"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein stenografierter Terminkalender, in dem der heutige Abend rot durchgestrichen ist.",
            "icon": "🔍",
            "id": "c7"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c8"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Die schmiedeeiserne Kaminzange liegt nicht an ihrem Platz, sondern wurde mit Rußspuren unter das Sofa geschoben.",
            "icon": "🗡️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Schwarze Rußabdrücke befinden sich am Ärmel des Opfers.",
            "icon": "🗡️",
            "id": "c10"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Baron Viktor von Krolock befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c11"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Inspektor a.D. Heinrich Falk führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 39,
    "title": "Fall #39: Der gefälschte Rembrandt",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Bankier Oswald Goldmann, den Geldgeber des Ensembles, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Bankier Oswald Goldmann",
    "suspects": [
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      },
      {
        "name": "Baron Viktor von Krolock",
        "role": "Der undurchsichtige Bankier",
        "bio": "Raucht schwere Havanna-Zigarren und trägt Manschettenknöpfe aus Onyx."
      },
      {
        "name": "Lord Arthur Pendelton",
        "role": "Der verarmte Gutsherr",
        "bio": "Trägt stets einen silbernen Siegelring und hinkt leicht am linken Bein."
      },
      {
        "name": "Professor Gustav Lindner",
        "role": "Der Botaniker & Giftkundler",
        "bio": "Hat erdverschmierte Fingernägel und züchtet exotische Nachtschattengewächse."
      }
    ],
    "weaponOptions": [
      "Kristall-Karaffe",
      "Vergifteter Rotwein (Arsen)",
      "Kaminzange aus Schmiedeeisen",
      "Antiker Brieföffner"
    ],
    "motiveOptions": [
      "Erpressung wegen eines alten Skandals",
      "Vertuschung eines Kunstraubs",
      "Streit um ein gefälschtes Testament",
      "Veruntreuung von Stiftungsgeldern"
    ],
    "solution": {
      "culprit": "Gräfin Eleonore von Hohenberg",
      "weapon": "Kristall-Karaffe",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Gräfin Eleonore von Hohenberg (Die Kunstsammlerin) ermordete Bankier Oswald Goldmann mit 'Kristall-Karaffe'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Gräfin Eleonore von Hohenberg hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein Auktionskatalog von Sotheby's mit handschriftlichen Anmerkungen am Rand.",
            "icon": "🔍",
            "id": "c1"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c2"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Lord Arthur Pendelton hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Professor Gustav Lindner führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c4"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Scherben aus schwerem Bleikristall liegen verstreut auf dem Teppich – doch es roch nicht nach Alkohol.",
            "icon": "🗡️",
            "id": "c5"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein zerrissener weißer Seidenhandschuh lag halb verborgen unter dem Sofa.",
            "icon": "🔍",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c7"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c8"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Baron Viktor von Krolock befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c10"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Der schwere Glasstopfen einer Karaffe lag blutverschmiert neben dem Tatort.",
            "icon": "🗡️",
            "id": "c11"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein verlorener Perlmuttknopf von einem teuren Abendkleid.",
            "icon": "🔍",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 40,
    "title": "Fall #40: Tod eines Erpressers",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Schauspielerin Marguerite Bellefleur, den gefeierten Star der Bühne, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Schauspielerin Marguerite Bellefleur",
    "suspects": [
      {
        "name": "Clara Sterling",
        "role": "Die scharfsinnige Privatsekretärin",
        "bio": "Kennt jedes Geheimnis der Gäste und trägt eine goldene Taschenuhr."
      },
      {
        "name": "Lord Arthur Pendelton",
        "role": "Der verarmte Gutsherr",
        "bio": "Trägt stets einen silbernen Siegelring und hinkt leicht am linken Bein."
      },
      {
        "name": "Lady Victoria Vance",
        "role": "Die gefeierte Operndiva",
        "bio": "Raucht parfümierte Zigaretten und trägt eine Brosche aus Smaragden."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      }
    ],
    "weaponOptions": [
      "Injektionsspritze mit Digitalis",
      "Seltener Schierling-Extrakt",
      "Seidenschal",
      "Vergifteter Rotwein (Arsen)"
    ],
    "motiveOptions": [
      "Veruntreuung von Stiftungsgeldern",
      "Vertuschung eines Kunstraubs",
      "Rache für einen ruinierten Ruf",
      "Eifersucht und verschmähte Liebe"
    ],
    "solution": {
      "culprit": "Lady Victoria Vance",
      "weapon": "Injektionsspritze mit Digitalis",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Lady Victoria Vance (Die gefeierte Operndiva) ermordete Schauspielerin Marguerite Bellefleur mit 'Injektionsspritze mit Digitalis'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Lady Victoria Vance hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c1"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c2"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Lippenstiftabdruck in dunklem Karminrot am Rand eines Wasserglases.",
            "icon": "🔍",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Eine zerbrochene Glasspritze lag im Papierkorb, versteckt unter alten Zeitungen.",
            "icon": "🗡️",
            "id": "c4"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c5"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein abgesprungener kleiner Smaragdsplitter, der vermutlich aus einer Brosche stammt.",
            "icon": "🔍",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Eine winzige Einstichstelle am Handgelenk des Opfers wurde mit einem Pflaster überklebt.",
            "icon": "🗡️",
            "id": "c7"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c8"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Lord Arthur Pendelton hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Gräfin Eleonore von Hohenberg führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c10"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein halb gerauchter Zigarettenstummel mit goldenem Mundstück und exotischem Parfümduft.",
            "icon": "🔍",
            "id": "c11"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Clara Sterling befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 41,
    "title": "Fall #41: Die Uhr blieb um Mitternacht stehen",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Sir Reginald Blackwood, den wohlhabenden Hausherrn, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Sir Reginald Blackwood",
    "suspects": [
      {
        "name": "Baron Viktor von Krolock",
        "role": "Der undurchsichtige Bankier",
        "bio": "Raucht schwere Havanna-Zigarren und trägt Manschettenknöpfe aus Onyx."
      },
      {
        "name": "Elena Rostova",
        "role": "Die ehemalige Primaballerina",
        "bio": "Bewegt sich lautlos und trägt einen Schal aus roter Kaschmirwolle."
      },
      {
        "name": "Lord Arthur Pendelton",
        "role": "Der verarmte Gutsherr",
        "bio": "Trägt stets einen silbernen Siegelring und hinkt leicht am linken Bein."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      }
    ],
    "weaponOptions": [
      "Vergifteter Rotwein (Arsen)",
      "Injektionsspritze mit Digitalis",
      "Schwerer Messing-Kerzenleuchter",
      "Antiker Brieföffner"
    ],
    "motiveOptions": [
      "Eifersucht und verschmähte Liebe",
      "Erpressung wegen eines alten Skandals",
      "Veruntreuung von Stiftungsgeldern",
      "Rache für einen ruinierten Ruf"
    ],
    "solution": {
      "culprit": "Lord Arthur Pendelton",
      "weapon": "Vergifteter Rotwein (Arsen)",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Lord Arthur Pendelton (Der verarmte Gutsherr) ermordete Sir Reginald Blackwood mit 'Vergifteter Rotwein (Arsen)'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Lord Arthur Pendelton hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c1"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c2"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Gräfin Eleonore von Hohenberg hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Ein umgestürztes Kristallglas mit einem weißlichen, bitter riechenden Bodensatz.",
            "icon": "🗡️",
            "id": "c4"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ungleichmäßige Fußspuren im Staub: Der linke Absatz ist deutlich stärker abgenutzt als der rechte.",
            "icon": "🔍",
            "id": "c5"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein monogrammiertes Taschentuch mit den Initialen 'A.P.' lag hinter dem Samtvorhang.",
            "icon": "🔍",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c7"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein tiefer Abdruck eines silbernen Siegelrings im weichen Wachs auf dem Beistelltisch.",
            "icon": "🔍",
            "id": "c8"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Die Weinflasche auf dem Servierwagen zeigt feine Kristallablagerungen am Flaschenhals.",
            "icon": "🗡️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c10"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Baron Viktor von Krolock führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c11"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Elena Rostova befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 42,
    "title": "Fall #42: Ein tödlicher Irrtum",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Direktor Julius Weber, den Leiter des Stadttheaters, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Direktor Julius Weber",
    "suspects": [
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      },
      {
        "name": "Lord Arthur Pendelton",
        "role": "Der verarmte Gutsherr",
        "bio": "Trägt stets einen silbernen Siegelring und hinkt leicht am linken Bein."
      },
      {
        "name": "Madame Sophie Moreau",
        "role": "Die französische Modeschöpferin",
        "bio": "Verwendet ein unverwechselbares Lavendel-Parfüm und führt eine silberne Schere."
      },
      {
        "name": "Professor Gustav Lindner",
        "role": "Der Botaniker & Giftkundler",
        "bio": "Hat erdverschmierte Fingernägel und züchtet exotische Nachtschattengewächse."
      }
    ],
    "weaponOptions": [
      "Seidenschal",
      "Schwerer Messing-Kerzenleuchter",
      "Seltener Schierling-Extrakt",
      "Antiker Brieföffner"
    ],
    "motiveOptions": [
      "Streit um ein gefälschtes Testament",
      "Eifersucht und verschmähte Liebe",
      "Rache für einen ruinierten Ruf",
      "Erpressung wegen eines alten Skandals"
    ],
    "solution": {
      "culprit": "Madame Sophie Moreau",
      "weapon": "Antiker Brieföffner",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Madame Sophie Moreau (Die französische Modeschöpferin) ermordete Direktor Julius Weber mit 'Antiker Brieföffner'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Madame Sophie Moreau hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c1"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Major Richard Thorne befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c2"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein intensiver Duft nach französischem Lavendel-Parfüm haftet an den Polstern.",
            "icon": "🔍",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Etikett eines Pariser Modehauses, das beim hastigen Gehen abriss.",
            "icon": "🔍",
            "id": "c4"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c5"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Eine schmale, präzise Stichspur im Polster des Sessels deutet auf eine dünne Klinge hin.",
            "icon": "🗡️",
            "id": "c7"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c8"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Professor Gustav Lindner hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein feiner Silberfaden und ein Stück Schneiderkreide auf dem Boden.",
            "icon": "🔍",
            "id": "c10"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Auf dem Schreibtisch fehlt der wertvolle silberne Brieföffner aus seiner Lederhülle.",
            "icon": "🗡️",
            "id": "c11"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Lord Arthur Pendelton führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 43,
    "title": "Fall #43: Das Schweigen der Zeugen",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Kommerzienrat Friedrich Bäcker, den einflussreichen Industriellen, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Kommerzienrat Friedrich Bäcker",
    "suspects": [
      {
        "name": "Lady Victoria Vance",
        "role": "Die gefeierte Operndiva",
        "bio": "Raucht parfümierte Zigaretten und trägt eine Brosche aus Smaragden."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      },
      {
        "name": "Dr. Maximilian von Stein",
        "role": "Der exzentrische Hausarzt",
        "bio": "Hat stets seine schwarze Ledertasche dabei und riecht nach Äther."
      },
      {
        "name": "Madame Sophie Moreau",
        "role": "Die französische Modeschöpferin",
        "bio": "Verwendet ein unverwechselbares Lavendel-Parfüm und führt eine silberne Schere."
      }
    ],
    "weaponOptions": [
      "Vergifteter Rotwein (Arsen)",
      "Antiker Brieföffner",
      "Kristall-Karaffe",
      "Schwerer Messing-Kerzenleuchter"
    ],
    "motiveOptions": [
      "Rache für einen ruinierten Ruf",
      "Erpressung wegen eines alten Skandals",
      "Streit um ein gefälschtes Testament",
      "Veruntreuung von Stiftungsgeldern"
    ],
    "solution": {
      "culprit": "Madame Sophie Moreau",
      "weapon": "Schwerer Messing-Kerzenleuchter",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Madame Sophie Moreau (Die französische Modeschöpferin) ermordete Kommerzienrat Friedrich Bäcker mit 'Schwerer Messing-Kerzenleuchter'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Madame Sophie Moreau hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Kerzenwachs ist über den Boden verspritzt, als wäre der Leuchter hastig geschwungen worden.",
            "icon": "🗡️",
            "id": "c1"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c2"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Gräfin Eleonore von Hohenberg befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein intensiver Duft nach französischem Lavendel-Parfüm haftet an den Polstern.",
            "icon": "🔍",
            "id": "c4"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c5"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Der linke Kerzenleuchter vom Kaminsims ist verbogen und weist dunkle Flecken am Sockel auf.",
            "icon": "🗡️",
            "id": "c7"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Lady Victoria Vance führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c8"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein feiner Silberfaden und ein Stück Schneiderkreide auf dem Boden.",
            "icon": "🔍",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Dr. Maximilian von Stein hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c10"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c11"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Etikett eines Pariser Modehauses, das beim hastigen Gehen abriss.",
            "icon": "🔍",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 44,
    "title": "Fall #44: Die Karte des Mörders",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Madame Hortense Dubois, die berühmte Theaterkritikerin, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Madame Hortense Dubois",
    "suspects": [
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      },
      {
        "name": "Pater Thomas",
        "role": "Der schweigsame Dorfpfarrer",
        "bio": "Trägt ein abgewetztes Gebetbuch und kennt die Beichten des ganzen Ortes."
      },
      {
        "name": "Lord Arthur Pendelton",
        "role": "Der verarmte Gutsherr",
        "bio": "Trägt stets einen silbernen Siegelring und hinkt leicht am linken Bein."
      },
      {
        "name": "Baron Viktor von Krolock",
        "role": "Der undurchsichtige Bankier",
        "bio": "Raucht schwere Havanna-Zigarren und trägt Manschettenknöpfe aus Onyx."
      }
    ],
    "weaponOptions": [
      "Kristall-Karaffe",
      "Injektionsspritze mit Digitalis",
      "Seltener Schierling-Extrakt",
      "Seidenschal"
    ],
    "motiveOptions": [
      "Streit um ein gefälschtes Testament",
      "Veruntreuung von Stiftungsgeldern",
      "Rache für einen ruinierten Ruf",
      "Erpressung wegen eines alten Skandals"
    ],
    "solution": {
      "culprit": "Baron Viktor von Krolock",
      "weapon": "Seidenschal",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Baron Viktor von Krolock (Der undurchsichtige Bankier) ermordete Madame Hortense Dubois mit 'Seidenschal'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Baron Viktor von Krolock hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Graue Asche einer teuren Havanna-Zigarre auf dem Perserteppich.",
            "icon": "🔍",
            "id": "c1"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c2"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein einzelner Manschettenknopf aus geschliffenem schwarzem Onyx.",
            "icon": "🔍",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein zerknüllter Börsenbericht aus London in der Ecke des Raumes.",
            "icon": "🔍",
            "id": "c4"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Major Richard Thorne befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c5"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Ein langer, reißfester Schal wurde hastig hinter eine Kommode gestopft.",
            "icon": "🗡️",
            "id": "c7"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c8"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Lord Arthur Pendelton hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c10"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Pater Thomas führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c11"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Feine Seidenfasern fanden sich am Kragen des Opfers.",
            "icon": "🗡️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 45,
    "title": "Fall #45: Mord im Gewächshaus",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Notar Dr. Albrecht Richter, den Verwalter der Familienvermögen, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Notar Dr. Albrecht Richter",
    "suspects": [
      {
        "name": "Madame Sophie Moreau",
        "role": "Die französische Modeschöpferin",
        "bio": "Verwendet ein unverwechselbares Lavendel-Parfüm und führt eine silberne Schere."
      },
      {
        "name": "Elena Rostova",
        "role": "Die ehemalige Primaballerina",
        "bio": "Bewegt sich lautlos und trägt einen Schal aus roter Kaschmirwolle."
      },
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      },
      {
        "name": "Inspektor a.D. Heinrich Falk",
        "role": "Der pensionierte Ermittler",
        "bio": "Notiert alles in ein kleines rotes Notizbuch und trägt Tweed."
      }
    ],
    "weaponOptions": [
      "Seltener Schierling-Extrakt",
      "Injektionsspritze mit Digitalis",
      "Seidenschal",
      "Antiker Brieföffner"
    ],
    "motiveOptions": [
      "Rache für einen ruinierten Ruf",
      "Veruntreuung von Stiftungsgeldern",
      "Eifersucht und verschmähte Liebe",
      "Erpressung wegen eines alten Skandals"
    ],
    "solution": {
      "culprit": "Major Richard Thorne",
      "weapon": "Seltener Schierling-Extrakt",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Major Richard Thorne (Der Großwildjäger) ermordete Notar Dr. Albrecht Richter mit 'Seltener Schierling-Extrakt'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Major Richard Thorne hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein kleiner Messingknopf einer alten Jagduniform.",
            "icon": "🔍",
            "id": "c1"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Elena Rostova befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c2"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Inspektor a.D. Heinrich Falk führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c4"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein starker Geruch nach torfigem Single Malt Whisky aus einem umgestoßenen Glas.",
            "icon": "🔍",
            "id": "c5"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Ein winziges, leeres Apothekerfläschchen mit einem Totenkopf-Etikett rollte unter den Schrank.",
            "icon": "🗡️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Madame Sophie Moreau hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c7"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Kratzer am Türrahmen, verursacht durch eine schwere Gürtelschnalle.",
            "icon": "🔍",
            "id": "c8"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Ein eigentümlicher, mäuseartiger Geruch nach Schierling entströmt der Teetasse des Opfers.",
            "icon": "🗡️",
            "id": "c10"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c11"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 46,
    "title": "Fall #46: Der Preis des Ruhms",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Antiquitätenhändler Samuel Klein, den Experten für seltene Schätze, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Antiquitätenhändler Samuel Klein",
    "suspects": [
      {
        "name": "Lord Arthur Pendelton",
        "role": "Der verarmte Gutsherr",
        "bio": "Trägt stets einen silbernen Siegelring und hinkt leicht am linken Bein."
      },
      {
        "name": "Dr. Maximilian von Stein",
        "role": "Der exzentrische Hausarzt",
        "bio": "Hat stets seine schwarze Ledertasche dabei und riecht nach Äther."
      },
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      },
      {
        "name": "Madame Sophie Moreau",
        "role": "Die französische Modeschöpferin",
        "bio": "Verwendet ein unverwechselbares Lavendel-Parfüm und führt eine silberne Schere."
      }
    ],
    "weaponOptions": [
      "Kaminzange aus Schmiedeeisen",
      "Schwerer Messing-Kerzenleuchter",
      "Seltener Schierling-Extrakt",
      "Vergifteter Rotwein (Arsen)"
    ],
    "motiveOptions": [
      "Eifersucht und verschmähte Liebe",
      "Rache für einen ruinierten Ruf",
      "Erpressung wegen eines alten Skandals",
      "Vertuschung eines Kunstraubs"
    ],
    "solution": {
      "culprit": "Dr. Maximilian von Stein",
      "weapon": "Kaminzange aus Schmiedeeisen",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Dr. Maximilian von Stein (Der exzentrische Hausarzt) ermordete Antiquitätenhändler Samuel Klein mit 'Kaminzange aus Schmiedeeisen'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Dr. Maximilian von Stein hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c1"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c2"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Schwarze Rußabdrücke befinden sich am Ärmel des Opfers.",
            "icon": "🗡️",
            "id": "c4"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c5"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein deutlicher Geruch nach medizinischem Äther hängt noch immer in der Luft.",
            "icon": "🔍",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein abgerissener schwarzer Lederriemen, wie er an alten Arzttaschen verwendet wird.",
            "icon": "🔍",
            "id": "c7"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Madame Sophie Moreau befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c8"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Rezeptblock-Zettel mit der lateinischen Notiz 'Cave dosis!' lag unter dem Sessel.",
            "icon": "🔍",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Die schmiedeeiserne Kaminzange liegt nicht an ihrem Platz, sondern wurde mit Rußspuren unter das Sofa geschoben.",
            "icon": "🗡️",
            "id": "c10"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Lord Arthur Pendelton hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c11"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Major Richard Thorne führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 47,
    "title": "Fall #47: Das letzte Geheimnis des Notars",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Baronin Mathilde von Greif, die Mäzenin der Künste, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Baronin Mathilde von Greif",
    "suspects": [
      {
        "name": "Pater Thomas",
        "role": "Der schweigsame Dorfpfarrer",
        "bio": "Trägt ein abgewetztes Gebetbuch und kennt die Beichten des ganzen Ortes."
      },
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      },
      {
        "name": "Lord Arthur Pendelton",
        "role": "Der verarmte Gutsherr",
        "bio": "Trägt stets einen silbernen Siegelring und hinkt leicht am linken Bein."
      },
      {
        "name": "Gräfin Eleonore von Hohenberg",
        "role": "Die Kunstsammlerin",
        "bio": "Liebt seltene Antiquitäten und trägt seidene Handschuhe."
      }
    ],
    "weaponOptions": [
      "Kaminzange aus Schmiedeeisen",
      "Kristall-Karaffe",
      "Antiker Brieföffner",
      "Schwerer Messing-Kerzenleuchter"
    ],
    "motiveOptions": [
      "Vertuschung eines Kunstraubs",
      "Veruntreuung von Stiftungsgeldern",
      "Erpressung wegen eines alten Skandals",
      "Rache für einen ruinierten Ruf"
    ],
    "solution": {
      "culprit": "Pater Thomas",
      "weapon": "Kristall-Karaffe",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Pater Thomas (Der schweigsame Dorfpfarrer) ermordete Baronin Mathilde von Greif mit 'Kristall-Karaffe'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Pater Thomas hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Der schwere Glasstopfen einer Karaffe lag blutverschmiert neben dem Tatort.",
            "icon": "🗡️",
            "id": "c1"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Gräfin Eleonore von Hohenberg hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c2"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Lord Arthur Pendelton führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Rosenkranz-Glied aus dunklem Olivenholz lag neben der Tür.",
            "icon": "🔍",
            "id": "c4"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c5"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Major Richard Thorne befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c7"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Scherben aus schwerem Bleikristall liegen verstreut auf dem Teppich – doch es roch nicht nach Alkohol.",
            "icon": "🗡️",
            "id": "c8"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Wachstropfen einer geweihten Kirchenkerze auf der Schwelle.",
            "icon": "🔍",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein abgewetztes schwarzes Lesezeichen aus einem Gebetbuch.",
            "icon": "🔍",
            "id": "c10"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c11"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 48,
    "title": "Fall #48: Schüsse im Nebel",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Kapitän Henrik Lindholm, den weitgereisten Abenteurer, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Kapitän Henrik Lindholm",
    "suspects": [
      {
        "name": "Elena Rostova",
        "role": "Die ehemalige Primaballerina",
        "bio": "Bewegt sich lautlos und trägt einen Schal aus roter Kaschmirwolle."
      },
      {
        "name": "Lord Arthur Pendelton",
        "role": "Der verarmte Gutsherr",
        "bio": "Trägt stets einen silbernen Siegelring und hinkt leicht am linken Bein."
      },
      {
        "name": "Pater Thomas",
        "role": "Der schweigsame Dorfpfarrer",
        "bio": "Trägt ein abgewetztes Gebetbuch und kennt die Beichten des ganzen Ortes."
      },
      {
        "name": "Lady Victoria Vance",
        "role": "Die gefeierte Operndiva",
        "bio": "Raucht parfümierte Zigaretten und trägt eine Brosche aus Smaragden."
      }
    ],
    "weaponOptions": [
      "Antiker Brieföffner",
      "Seltener Schierling-Extrakt",
      "Kristall-Karaffe",
      "Injektionsspritze mit Digitalis"
    ],
    "motiveOptions": [
      "Rache für einen ruinierten Ruf",
      "Eifersucht und verschmähte Liebe",
      "Vertuschung eines Kunstraubs",
      "Veruntreuung von Stiftungsgeldern"
    ],
    "solution": {
      "culprit": "Pater Thomas",
      "weapon": "Injektionsspritze mit Digitalis",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Pater Thomas (Der schweigsame Dorfpfarrer) ermordete Kapitän Henrik Lindholm mit 'Injektionsspritze mit Digitalis'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Pater Thomas hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c1"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Elena Rostova befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c2"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c4"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein abgewetztes schwarzes Lesezeichen aus einem Gebetbuch.",
            "icon": "🔍",
            "id": "c5"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Lord Arthur Pendelton führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Rosenkranz-Glied aus dunklem Olivenholz lag neben der Tür.",
            "icon": "🔍",
            "id": "c7"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Wachstropfen einer geweihten Kirchenkerze auf der Schwelle.",
            "icon": "🔍",
            "id": "c8"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Lady Victoria Vance hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Eine zerbrochene Glasspritze lag im Papierkorb, versteckt unter alten Zeitungen.",
            "icon": "🗡️",
            "id": "c10"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Eine winzige Einstichstelle am Handgelenk des Opfers wurde mit einem Pflaster überklebt.",
            "icon": "🗡️",
            "id": "c11"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 49,
    "title": "Fall #49: Die Falle schnappt zu",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Bankier Oswald Goldmann, den Geldgeber des Ensembles, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Bankier Oswald Goldmann",
    "suspects": [
      {
        "name": "Lord Arthur Pendelton",
        "role": "Der verarmte Gutsherr",
        "bio": "Trägt stets einen silbernen Siegelring und hinkt leicht am linken Bein."
      },
      {
        "name": "Pater Thomas",
        "role": "Der schweigsame Dorfpfarrer",
        "bio": "Trägt ein abgewetztes Gebetbuch und kennt die Beichten des ganzen Ortes."
      },
      {
        "name": "Clara Sterling",
        "role": "Die scharfsinnige Privatsekretärin",
        "bio": "Kennt jedes Geheimnis der Gäste und trägt eine goldene Taschenuhr."
      },
      {
        "name": "Major Richard Thorne",
        "role": "Der Großwildjäger",
        "bio": "Besitzt eine Sammlung antiker Dolche und trinkt nur Single Malt Whisky."
      }
    ],
    "weaponOptions": [
      "Vergifteter Rotwein (Arsen)",
      "Seidenschal",
      "Injektionsspritze mit Digitalis",
      "Schwerer Messing-Kerzenleuchter"
    ],
    "motiveOptions": [
      "Erpressung wegen eines alten Skandals",
      "Rache für einen ruinierten Ruf",
      "Streit um ein gefälschtes Testament",
      "Eifersucht und verschmähte Liebe"
    ],
    "solution": {
      "culprit": "Clara Sterling",
      "weapon": "Vergifteter Rotwein (Arsen)",
      "motive": "Erpressung wegen eines alten Skandals",
      "explanation": "Clara Sterling (Die scharfsinnige Privatsekretärin) ermordete Bankier Oswald Goldmann mit 'Vergifteter Rotwein (Arsen)'. Das Motiv war: Erpressung wegen eines alten Skandals (Das Opfer drohte, belastende Briefe aus der Vergangenheit zu veröffentlichen.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Clara Sterling hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein halb verbrannter Brief im Kamin: '...zahle 10.000 Pfund, sonst erfährt die Presse alles über 1919!'",
            "icon": "📜",
            "id": "c1"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Pater Thomas befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c2"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein stenografierter Terminkalender, in dem der heutige Abend rot durchgestrichen ist.",
            "icon": "🔍",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Das leise Ticken einer verlorenen goldenen Taschenuhr war hinter dem Bücherregal zu hören.",
            "icon": "🔍",
            "id": "c4"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c5"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Major Richard Thorne führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Die Weinflasche auf dem Servierwagen zeigt feine Kristallablagerungen am Flaschenhals.",
            "icon": "🗡️",
            "id": "c7"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Ein umgestürztes Kristallglas mit einem weißlichen, bitter riechenden Bodensatz.",
            "icon": "🗡️",
            "id": "c8"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Lord Arthur Pendelton hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Ein geheimer Tresor hinter dem Gemälde stand offen – nur die Akte mit dem Vermerk 'Vertraulich' fehlt.",
            "icon": "📜",
            "id": "c10"
          },
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c11"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Füllfederhalter mit auslaufender blauer Tinte auf dem Schreibtisch.",
            "icon": "🔍",
            "id": "c12"
          }
        ]
      }
    ]
  },
  {
    "id": 50,
    "title": "Fall #50: Finale in Greenrock Village",
    "intro": "Ein schriller Schrei zerreißt die Abendvorstellung in Greenrock Village! Schauspielerin Marguerite Bellefleur, den gefeierten Star der Bühne, wurde leblos aufgefunden. Alle Türen des Herrenhauses sind verriegelt – einer der vier anwesenden Gäste ist der Mörder. Durchsuche die vier Räume und decke die Wahrheit auf!",
    "victim": "Schauspielerin Marguerite Bellefleur",
    "suspects": [
      {
        "name": "Clara Sterling",
        "role": "Die scharfsinnige Privatsekretärin",
        "bio": "Kennt jedes Geheimnis der Gäste und trägt eine goldene Taschenuhr."
      },
      {
        "name": "Professor Gustav Lindner",
        "role": "Der Botaniker & Giftkundler",
        "bio": "Hat erdverschmierte Fingernägel und züchtet exotische Nachtschattengewächse."
      },
      {
        "name": "Lady Victoria Vance",
        "role": "Die gefeierte Operndiva",
        "bio": "Raucht parfümierte Zigaretten und trägt eine Brosche aus Smaragden."
      },
      {
        "name": "Pater Thomas",
        "role": "Der schweigsame Dorfpfarrer",
        "bio": "Trägt ein abgewetztes Gebetbuch und kennt die Beichten des ganzen Ortes."
      }
    ],
    "weaponOptions": [
      "Kristall-Karaffe",
      "Kaminzange aus Schmiedeeisen",
      "Antiker Brieföffner",
      "Seltener Schierling-Extrakt"
    ],
    "motiveOptions": [
      "Rache für einen ruinierten Ruf",
      "Erpressung wegen eines alten Skandals",
      "Vertuschung eines Kunstraubs",
      "Veruntreuung von Stiftungsgeldern"
    ],
    "solution": {
      "culprit": "Lady Victoria Vance",
      "weapon": "Antiker Brieföffner",
      "motive": "Rache für einen ruinierten Ruf",
      "explanation": "Lady Victoria Vance (Die gefeierte Operndiva) ermordete Schauspielerin Marguerite Bellefleur mit 'Antiker Brieföffner'. Das Motiv war: Rache für einen ruinierten Ruf (Das Opfer hatte vor Jahren die Familie des Täters in den finanziellen Ruin getrieben.). Alle drei anderen Verdächtigen hatten ein wasserdichtes Alibi, während die forensischen Spuren eindeutig auf Lady Victoria Vance hinweisen."
    },
    "rooms": [
      {
        "id": "salon",
        "name": "Der Große Salon",
        "subtitle": "Akt I – Ort des Empfangs",
        "description": "Schwere Samtvorhänge, ein knisternder Marmorkamin und kristallene Kronleuchter tauchen den Raum in warmes Licht.",
        "clues": [
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #1",
            "text": "Ein vergilbter Zeitungsartikel von vor zehn Jahren über einen Bankrott, mit einem roten Kreis um den Namen des Opfers.",
            "icon": "📜",
            "id": "c1"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #3",
            "text": "Ein Lippenstiftabdruck in dunklem Karminrot am Rand eines Wasserglases.",
            "icon": "🔍",
            "id": "c2"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #3",
            "text": "Telefongespräch: 'Clara Sterling führte zur fraglichen Zeit nachweislich ein 20-minütiges Ferngespräch mit London.'",
            "icon": "🗣️",
            "id": "c3"
          }
        ]
      },
      {
        "id": "bibliothek",
        "name": "Die Bibliothek",
        "subtitle": "Akt II – Ort der Geheimnisse",
        "description": "Deckenhohe Mahagoniregale voller ledergebundener Folianten und ein schwerer Sekretär voller verschlossener Schubladen.",
        "clues": [
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #1",
            "text": "Ein halb gerauchter Zigarettenstummel mit goldenem Mundstück und exotischem Parfümduft.",
            "icon": "🔍",
            "id": "c4"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #1",
            "text": "Zeugenaussage des Butlers: 'Professor Gustav Lindner befand sich zur Tatzeit ununterbrochen auf der Terrasse bei drei Zeugen.'",
            "icon": "🗣️",
            "id": "c5"
          },
          {
            "category": "Zeugenaussage & Alibi",
            "title": "Alibi-Bericht #2",
            "text": "Gästebuch & Garderobe: 'Pater Thomas hatte bereits um 21:30 Uhr das Haus verlassen, was der Kutscher beeidete.'",
            "icon": "🗣️",
            "id": "c6"
          }
        ]
      },
      {
        "id": "wintergarten",
        "name": "Der Wintergarten",
        "subtitle": "Akt III – Ort der Schatten",
        "description": "Exotische Farne und Nachtschattengewächse ranken unter einer hohen Glaskuppel, gegen die der Nachtregen prasselt.",
        "clues": [
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #2",
            "text": "Eine schmale, präzise Stichspur im Polster des Sessels deutet auf eine dünne Klinge hin.",
            "icon": "🗡️",
            "id": "c7"
          },
          {
            "category": "Zeitpunkt der Tat",
            "title": "Stehengebliebene Standuhr",
            "text": "Beim Kampf wurde die große Standuhr angestoßen – die Zeiger blieben exakt um 22:15 Uhr stehen.",
            "icon": "🕰️",
            "id": "c8"
          },
          {
            "category": "Tatwaffe & Forensik",
            "title": "Tatort-Analyse #1",
            "text": "Auf dem Schreibtisch fehlt der wertvolle silberne Brieföffner aus seiner Lederhülle.",
            "icon": "🗡️",
            "id": "c9"
          }
        ]
      },
      {
        "id": "weinkeller",
        "name": "Der Weinkeller",
        "subtitle": "Akt IV – Ort der Wahrheit",
        "description": "Kühle Backsteingewölbe, staubige Jahrgangsflaschen und flackerndes Kerzenlicht tief unter dem Herrenhaus.",
        "clues": [
          {
            "category": "Geheimgang-Notiz",
            "title": "Dienstboten-Protokoll",
            "text": "Die Tür zum Personalflur war von innen verriegelt. Der Täter muss sich unter den geladenen Gästen im Erdgeschoss befunden haben.",
            "icon": "🗝️",
            "id": "c10"
          },
          {
            "category": "Dokumente & Motiv",
            "title": "Schriftstück #2",
            "text": "Eine handschriftliche Notiz: 'Du hast uns alles genommen – heute Abend wird abgerechnet.'",
            "icon": "📜",
            "id": "c11"
          },
          {
            "category": "Spurensicherung",
            "title": "Verdächtiges Indiz #2",
            "text": "Ein abgesprungener kleiner Smaragdsplitter, der vermutlich aus einer Brosche stammt.",
            "icon": "🔍",
            "id": "c12"
          }
        ]
      }
    ]
  }
];
