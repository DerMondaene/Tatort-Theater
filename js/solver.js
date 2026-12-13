/**
     * MODULE 2: CONSTRAINT SOLVER & NATURAL GERMAN CLUE GENERATOR
     */
    class SeededRNG {
      constructor(seed) {
        this.state = seed % 2147483647;
        if (this.state <= 0) this.state += 2147483646;
      }
      next() {
        this.state = (this.state * 16807) % 2147483647;
        return (this.state - 1) / 2147483646;
      }
      nextInt(max) {
        return Math.floor(this.next() * max);
      }
      shuffle(arr) {
        const copy = [...arr];
        for (let i = copy.length - 1; i > 0; i--) {
          const j = this.nextInt(i + 1);
          [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
      }
    }

    const CASE_TITLES = [
      "Der letzte Vorhang", "Schatten in der Garderobe", "Gift im Champagnerglas", "Tod im Scheinwerferlicht",
      "Das Geheimnis der Maskenbildnerin", "Ein Dolch im dritten Akt", "Blut auf dem roten Teppich", "Der stumme Applaus",
      "Mitternacht im Theater", "Die gefallene Diva", "Der verhängnisvolle Stichwort-Zettel", "Spuren hinter den Kulissen",
      "Der Vorhang fällt", "Maskerade des Todes", "Ein Schrei in der Pause", "Das verschwundene Drehbuch",
      "Flüstern im Korridor", "Der eifersüchtige Hauptdarsteller", "Tödliche Generalprobe", "Das Rätsel der gelben Garderobe",
      "Dunkelheit auf der Bühne", "Die scharfe Requisitenschere", "Stunde der Wahrheit", "Der letzte Monolog",
      "Verrat im Stadttheater"
    ];

    const STORY_TEMPLATES = [
      "Im Stadttheater von Greenrock Village kam es zu fünf mysteriösen Begegnungen in den Garderoben – und eine davon endete tödlich! Rekonstruiere für alle fünf Zimmer die exakte Kombination aus Schauspieler, Mitarbeiter, Gegenstand und Uhrzeit.",
      "Die Türen des Stadttheaters sind verriegelt! Jeder der fünf Schauspieler hatte zu einer bestimmten Uhrzeit Besuch von einem Theatermitarbeiter. Ordne alle fünf Kombinationen in den Spalten A bis E lückenlos zu.",
      "Fünf Garderoben, fünf Begegnungen, ein Mordfall! Finde durch logisches Ausschließen heraus, welcher Schauspieler, Mitarbeiter, Gegenstand und welche Uhrzeit jeweils in derselben Spalte zusammengehören.",
      "Kurz nach der Vorstellung wird ein Verbrechen entdeckt. Da alle fünf Ensemble-Mitglieder zur selben Zeit in verschiedenen Räumen in Vorfälle verwickelt waren, lässt sich jede Spalte eindeutig bestimmen."
    ];

    const ALL_PERMS_5 = (() => {
      const res = [];
      function permute(arr, m = []) {
        if (arr.length === 0) res.push(m);
        else {
          for (let i = 0; i < arr.length; i++) {
            const curr = arr.slice();
            const next = curr.splice(i, 1);
            permute(curr, m.concat(next));
          }
        }
      }
      permute([0, 1, 2, 3, 4]);
      return res;
    })();

    function countUniqueCombinations(clues, limit = 2) {
      const cluesByDepth = [[], [], [], [], []];
      for (const c of clues) {
        const maxCat = Math.max(c.catA, c.catB !== undefined ? c.catB : 0);
        cluesByDepth[maxCat].push(c);
      }

      const state = [[0, 1, 2, 3, 4], null, null, null, null];
      let found = 0;

      function checkClue(c) {
        const colA = state[c.catA][c.idxA];
        const colB = state[c.catB][c.idxB];
        if (c.type === 'same') return colA === colB;
        if (c.type === 'diff') return colA !== colB;
        return true;
      }

      function dfs(depth) {
        if (found >= limit) return;
        if (depth === 5) {
          found++;
          return;
        }
        const activeClues = cluesByDepth[depth];
        for (let i = 0; i < 120; i++) {
          state[depth] = ALL_PERMS_5[i];
          let ok = true;
          for (let j = 0; j < activeClues.length; j++) {
            if (!checkClue(activeClues[j])) {
              ok = false;
              break;
            }
          }
          if (ok) {
            dfs(depth + 1);
            if (found >= limit) return;
          }
        }
        state[depth] = null;
      }

      dfs(1);
      return found;
    }

    /**
     * HUMAN STEP-BY-STEP DEDUCTION ENGINE (5x5 Einstein/Zebra Logic Grid Solver)
     * Simulates exact human reasoning on a 5x5 elimination grid (25 items x 25 items)
     * using:
     * 1. Direct positive links (A = B) & negative links (A != B)
     * 2. Transitive equality (if A = B and B = C -> A = C)
     * 3. Elimination inheritance (if A = B and B != C -> A != C)
     * 4. Pigeonhole / Naked Single (if 4 of 5 items in a category are != X, the 5th MUST be = X)
     * Guarantees every generated puzzle is 100% solvable step-by-step WITHOUT guessing!
     */
    class HumanDeductionSolver {
      constructor(clues) {
        this.clues = clues;
        // rel[u][v]: 1 = same column, -1 = different column, 0 = unknown
        // Items indexed 0..24: cat * 5 + idx
        this.rel = Array.from({ length: 25 }, () => Array(25).fill(0));
        this.steps = []; // Human-readable deduction steps

        for (let i = 0; i < 25; i++) {
          this.rel[i][i] = 1;
          const catI = Math.floor(i / 5);
          for (let j = 0; j < 25; j++) {
            if (i !== j && Math.floor(j / 5) === catI) {
              this.rel[i][j] = -1;
            }
          }
        }
      }

      itemName(u) {
        const catKeys = ['room', 'actor', 'staff', 'weapon', 'time'];
        return TOKENS_BY_CAT[catKeys[Math.floor(u / 5)]][u % 5].name;
      }

      setRelation(u, v, val, reason) {
        if (this.rel[u][v] !== 0) return false;
        this.rel[u][v] = val;
        this.rel[v][u] = val;
        if (val === 1 && Math.floor(u / 5) !== Math.floor(v / 5)) {
          this.steps.push({
            u,
            v,
            text: `${this.itemName(u)} gehört zu ${this.itemName(v)} (${reason})`
          });
        }
        return true;
      }

      solve() {
        // Apply initial clues
        for (let idx = 0; idx < this.clues.length; idx++) {
          const c = this.clues[idx];
          const u = c.catA * 5 + c.idxA;
          const v = c.catB * 5 + c.idxB;
          const clueLabel = `Hinweis #${idx + 1}`;
          this.setRelation(u, v, c.type === 'same' ? 1 : -1, clueLabel);
        }

        let changed = true;
        while (changed) {
          changed = false;

          // Rule 1: Transitivity of equality & exclusion inheritance
          for (let a = 0; a < 25; a++) {
            for (let b = 0; b < 25; b++) {
              if (a === b || this.rel[a][b] !== 1) continue;
              for (let c = 0; c < 25; c++) {
                if (c === a || c === b) continue;
                if (this.rel[b][c] === 1 && this.rel[a][c] === 0) {
                  if (this.setRelation(a, c, 1, `Kombination über ${this.itemName(b)}`)) changed = true;
                } else if (this.rel[b][c] === -1 && this.rel[a][c] === 0) {
                  if (this.setRelation(a, c, -1, `Ausschluss über ${this.itemName(b)}`)) changed = true;
                }
              }
            }
          }

          // Rule 2: Naked Single per Category (if 4 items in targetCat are -1 with u, the 5th MUST be +1)
          for (let u = 0; u < 25; u++) {
            const catU = Math.floor(u / 5);
            for (let targetCat = 0; targetCat < 5; targetCat++) {
              if (targetCat === catU) continue;
              let knownSame = -1;
              let unknownList = [];
              for (let k = 0; k < 5; k++) {
                const v = targetCat * 5 + k;
                if (this.rel[u][v] === 1) knownSame = v;
                else if (this.rel[u][v] === 0) unknownList.push(v);
              }
              if (knownSame === -1 && unknownList.length === 1) {
                const onlyCandidate = unknownList[0];
                if (this.setRelation(u, onlyCandidate, 1, `Ausschlussverfahren (einzig verbleibende Möglichkeit)`)) {
                  changed = true;
                }
              }
            }
          }
        }

        // Check if every single pair across all 25 items is completely determined (no 0s left)
        for (let u = 0; u < 25; u++) {
          for (let v = 0; v < 25; v++) {
            if (this.rel[u][v] === 0) return false;
          }
        }
        return true;
      }
    }

    /**
     * Formats atomic binary clues into crystal-clear, logically ordered German Tatort Theater sentences!
     * Positive anchor clues come first so players can immediately build the 5 columns,
     * followed by exclusion clues to close out the remaining slots.
     */
    function buildNaturalGermanClues(atomicClues, solutionCols, rng) {
      const catKeys = ['room', 'actor', 'staff', 'weapon', 'time'];
      const used = new Array(atomicClues.length).fill(false);
      const positiveSentences = [];
      const negativeSentences = [];

      const tok = (cat, idx) => TOKENS_BY_CAT[catKeys[cat]][idx];

      // 1. Merge pairs of 'same' clues sharing a common element into unambiguous 3-part anchor statements
      for (let i = 0; i < atomicClues.length; i++) {
        if (used[i] || atomicClues[i].type !== 'same') continue;
        const c1 = atomicClues[i];

        for (let j = i + 1; j < atomicClues.length; j++) {
          if (used[j] || atomicClues[j].type !== 'same') continue;
          const c2 = atomicClues[j];

          const pairs1 = [[c1.catA, c1.idxA], [c1.catB, c1.idxB]];
          const pairs2 = [[c2.catA, c2.idxA], [c2.catB, c2.idxB]];
          let shared = null;

          for (const p1 of pairs1) {
            for (const p2 of pairs2) {
              if (p1[0] === p2[0] && p1[1] === p2[1]) {
                shared = p1;
              }
            }
          }

          if (shared) {
            const other1 = pairs1.find(p => !(p[0] === shared[0] && p[1] === shared[1]));
            const other2 = pairs2.find(p => !(p[0] === shared[0] && p[1] === shared[1]));

            const trio = {};
            trio[catKeys[shared[0]]] = tok(shared[0], shared[1]);
            trio[catKeys[other1[0]]] = tok(other1[0], other1[1]);
            trio[catKeys[other2[0]]] = tok(other2[0], other2[1]);

            const text = formatTrioSentence(trio);
            if (text) {
              used[i] = true;
              used[j] = true;
              positiveSentences.push({
                text,
                tokens: Object.values(trio).map(t => t.id),
                kind: 'positive',
                atomicRefs: [c1, c2]
              });
              break;
            }
          }
        }
      }

      // 2. Merge pairs of 'diff' clues sharing the same subject into clean double-exclusion statements
      for (let i = 0; i < atomicClues.length; i++) {
        if (used[i] || atomicClues[i].type !== 'diff') continue;
        const c1 = atomicClues[i];

        for (let j = i + 1; j < atomicClues.length; j++) {
          if (used[j] || atomicClues[j].type !== 'diff') continue;
          const c2 = atomicClues[j];

          const pairs1 = [[c1.catA, c1.idxA], [c1.catB, c1.idxB]];
          const pairs2 = [[c2.catA, c2.idxA], [c2.catB, c2.idxB]];
          let shared = null;

          for (const p1 of pairs1) {
            for (const p2 of pairs2) {
              if (p1[0] === p2[0] && p1[1] === p2[1]) shared = p1;
            }
          }

          if (shared) {
            const o1 = pairs1.find(p => !(p[0] === shared[0] && p[1] === shared[1]));
            const o2 = pairs2.find(p => !(p[0] === shared[0] && p[1] === shared[1]));
            const tShared = tok(shared[0], shared[1]);
            const t1 = tok(o1[0], o1[1]);
            const t2 = tok(o2[0], o2[1]);

            const text = formatDoubleExclusionSentence(tShared, t1, t2);
            if (text) {
              used[i] = true;
              used[j] = true;
              negativeSentences.push({
                text,
                tokens: [tShared.id, t1.id, t2.id],
                kind: 'negative',
                atomicRefs: [c1, c2]
              });
              break;
            }
          }
        }
      }

      // 3. Format ALL remaining atomic clues cleanly
      for (let i = 0; i < atomicClues.length; i++) {
        if (used[i]) continue;
        const c = atomicClues[i];
        const tA = tok(c.catA, c.idxA);
        const tB = tok(c.catB, c.idxB);
        if (c.type === 'same') {
          positiveSentences.push({
            text: formatPairPositiveSentence(tA, tB),
            tokens: [tA.id, tB.id],
            kind: 'positive',
            atomicRefs: [c]
          });
        } else {
          negativeSentences.push({
            text: formatPairNegativeSentence(tA, tB),
            tokens: [tA.id, tB.id],
            kind: 'negative',
            atomicRefs: [c]
          });
        }
      }

      // Present positive clues first, then exclusion clues so the player has a clear, structured flow
      return [...rng.shuffle(positiveSentences), ...rng.shuffle(negativeSentences)];
    }

    function formatTrioSentence(trio) {
      const { room, actor, staff, weapon, time } = trio;

      if (time && actor && room) {
        return `Um ${time.name} hielt sich ${actor.name} ${room.adjDativ} auf.`;
      }
      if (staff && weapon && actor) {
        return `${staff.titlePhrase.charAt(0).toUpperCase() + staff.titlePhrase.slice(1)} begegnete ${actor.name} mit ${weapon.articleNom}.`;
      }
      if (staff && actor && room) {
        return `${staff.titlePhrase.charAt(0).toUpperCase() + staff.titlePhrase.slice(1)} traf ${actor.name} ${room.adjDativ}.`;
      }
      if (staff && room && time) {
        return `Um ${time.name} hielt sich ${staff.titlePhrase} ${room.adjDativ} auf.`;
      }
      if (weapon && room && time) {
        return `Um ${time.name} lag ${weapon.articleNom} ${room.adjDativ}.`;
      }
      if (actor && weapon && time) {
        return `Um ${time.name} wurde ${weapon.articleNom} bei ${actor.name} gesehen.`;
      }
      if (staff && weapon && room) {
        return `${room.adjDativ.charAt(0).toUpperCase() + room.adjDativ.slice(1)} führte ${staff.titlePhrase} ${weapon.articleAcc} mit sich.`;
      }
      if (staff && actor && time) {
        return `Um ${time.name} war ${staff.titlePhrase} bei ${actor.name}.`;
      }
      if (weapon && actor && room) {
        return `${weapon.articleNom.charAt(0).toUpperCase() + weapon.articleNom.slice(1)} lag bei ${actor.name} ${room.adjDativ}.`;
      }
      if (time && weapon && staff) {
        return `Um ${time.name} trug ${staff.titlePhrase} ${weapon.articleAcc} bei sich.`;
      }
      return null;
    }

    function formatDoubleExclusionSentence(tShared, t1, t2) {
      if (tShared.category === 'weapon' && t1.category === 'actor' && t2.category === 'staff') {
        return `${tShared.articleNom.charAt(0).toUpperCase() + tShared.articleNom.slice(1)} war weder bei ${t1.name} noch bei ${t2.dativPhrase}.`;
      }
      if (tShared.category === 'weapon' && t2.category === 'actor' && t1.category === 'staff') {
        return `${tShared.articleNom.charAt(0).toUpperCase() + tShared.articleNom.slice(1)} war weder bei ${t2.name} noch bei ${t1.dativPhrase}.`;
      }
      if (tShared.category === 'staff' && t1.category === 'time' && t2.category === 'room') {
        return `${tShared.titlePhrase.charAt(0).toUpperCase() + tShared.titlePhrase.slice(1)} war weder um ${t1.name} im Einsatz noch ${t2.adjDativ}.`;
      }
      if (tShared.category === 'staff' && t2.category === 'time' && t1.category === 'room') {
        return `${tShared.titlePhrase.charAt(0).toUpperCase() + tShared.titlePhrase.slice(1)} war weder um ${t2.name} im Einsatz noch ${t1.adjDativ}.`;
      }
      if (tShared.category === 'actor' && t1.category === 'room' && t2.category === 'weapon') {
        return `${tShared.name} war nicht ${t1.adjDativ} und hatte nichts mit ${t2.articleNom} zu tun.`;
      }
      if (tShared.category === 'actor' && t2.category === 'room' && t1.category === 'weapon') {
        return `${tShared.name} war nicht ${t2.adjDativ} und hatte nichts mit ${t1.articleNom} zu tun.`;
      }
      if (t1.category === t2.category) {
        return `${tShared.name} gehört weder zu ${t1.name} noch zu ${t2.name}.`;
      }
      return null;
    }

    function formatPairPositiveSentence(tA, tB) {
      const pair = { [tA.category]: tA, [tB.category]: tB };
      const { room, actor, staff, weapon, time } = pair;

      if (weapon && actor) return `${weapon.articleNom.charAt(0).toUpperCase() + weapon.articleNom.slice(1)} befand sich bei ${actor.name}.`;
      if (weapon && room) return `${weapon.articleNom.charAt(0).toUpperCase() + weapon.articleNom.slice(1)} befand sich ${room.adjDativ}.`;
      if (actor && room) return `${actor.name} befand sich ${room.adjDativ}.`;
      if (staff && room) return `${staff.titlePhrase.charAt(0).toUpperCase() + staff.titlePhrase.slice(1)} hielt sich ${room.adjDativ} auf.`;
      if (staff && actor) return `${staff.titlePhrase.charAt(0).toUpperCase() + staff.titlePhrase.slice(1)} war bei ${actor.name}.`;
      if (staff && weapon) return `${staff.titlePhrase.charAt(0).toUpperCase() + staff.titlePhrase.slice(1)} führte ${weapon.articleAcc} bei sich.`;
      if (staff && time) return `${staff.titlePhrase.charAt(0).toUpperCase() + staff.titlePhrase.slice(1)} war um ${time.name} unterwegs.`;
      if (actor && time) return `${actor.name} hatte um ${time.name} eine Begegnung.`;
      if (room && time) return `${room.adjDativ.charAt(0).toUpperCase() + room.adjDativ.slice(1)} fand die Begegnung um ${time.name} statt.`;
      if (weapon && time) return `${weapon.articleNom.charAt(0).toUpperCase() + weapon.articleNom.slice(1)} lag um ${time.name} bereit.`;
      return `${tA.name} und ${tB.name} gehören zusammen.`;
    }

    function formatPairNegativeSentence(tA, tB) {
      const pair = { [tA.category]: tA, [tB.category]: tB };
      const { room, actor, staff, weapon, time } = pair;

      if (weapon && room) return `${room.adjDativ.charAt(0).toUpperCase() + room.adjDativ.slice(1)} befand sich nicht ${weapon.articleNom}.`;
      if (weapon && actor) return `${weapon.articleNom.charAt(0).toUpperCase() + weapon.articleNom.slice(1)} war nicht bei ${actor.name}.`;
      if (weapon && staff) return `${staff.titlePhrase.charAt(0).toUpperCase() + staff.titlePhrase.slice(1)} hatte ${weapon.articleAcc} nicht bei sich.`;
      if (weapon && time) return `${weapon.articleNom.charAt(0).toUpperCase() + weapon.articleNom.slice(1)} wurde nicht um ${time.name} gesehen.`;
      if (staff && room) return `${staff.titlePhrase.charAt(0).toUpperCase() + staff.titlePhrase.slice(1)} war nicht ${room.adjDativ}.`;
      if (staff && actor) return `${staff.titlePhrase.charAt(0).toUpperCase() + staff.titlePhrase.slice(1)} war nicht bei ${actor.name}.`;
      if (staff && time) return `${staff.titlePhrase.charAt(0).toUpperCase() + staff.titlePhrase.slice(1)} war nicht um ${time.name} unterwegs.`;
      if (actor && room) return `${actor.name} war nicht ${room.adjDativ}.`;
      if (actor && time) return `${actor.name} war nicht um ${time.name} beteiligt.`;
      if (room && time) return `${room.adjDativ.charAt(0).toUpperCase() + room.adjDativ.slice(1)} geschah um ${time.name} nichts.`;
      return `${tA.name} und ${tB.name} gehören nicht zusammen.`;
    }

    function generateTargetQuestion(colTokens, rng) {
      const room = TOKEN_MAP[colTokens[0]];
      const actor = TOKEN_MAP[colTokens[1]];
      const staff = TOKEN_MAP[colTokens[2]];
      const weapon = TOKEN_MAP[colTokens[3]];
      const time = TOKEN_MAP[colTokens[4]];

      const templates = [
        {
          question: `Wer hat ${actor.name} ermordet? (Ordne Täter & Opfer in einer Spalte zusammen!)`,
          requiredTokenIds: [actor.id, staff.id],
          revealText: `${staff.titlePhrase.charAt(0).toUpperCase() + staff.titlePhrase.slice(1)} hat ${actor.name} (${room.adjDativ}, ${time.name}, Tatwaffe: ${weapon.name}) ermordet!`
        },
        {
          question: `Mit welcher Waffe und um wie viel Uhr geschah der Mord in ${actor.genitive} Zimmer?`,
          requiredTokenIds: [actor.id, weapon.id, time.id],
          revealText: `In ${actor.genitive} Zimmer (${room.name}) geschah der Mord um ${time.name} mit ${weapon.articleNom} durch ${staff.titlePhrase}!`
        },
        {
          question: `Welcher Mitarbeiter befand sich um ${time.name} in welchem Zimmer?`,
          requiredTokenIds: [staff.id, time.id, room.id],
          revealText: `Um ${time.name} befand sich ${staff.titlePhrase} ${room.adjDativ} (bei ${actor.name}, Tatwaffe: ${weapon.name})!`
        },
        {
          question: `In welchem Zimmer und um welche Uhrzeit war ${staff.titlePhrase}?`,
          requiredTokenIds: [staff.id, room.id, time.id],
          revealText: `${staff.titlePhrase.charAt(0).toUpperCase() + staff.titlePhrase.slice(1)} war um ${time.name} ${room.adjDativ} bei ${actor.name}!`
        },
        {
          question: `Welche Tatwaffe gehörte zum Fall ${room.adjDativ} und wer war das Opfer?`,
          requiredTokenIds: [room.id, weapon.id, actor.id],
          revealText: `${room.adjDativ.charAt(0).toUpperCase() + room.adjDativ.slice(1)} war ${actor.name} das Opfer von ${staff.titlePhrase} (${weapon.name}, ${time.name})!`
        }
      ];

      return templates[rng.nextInt(templates.length)];
    }

    function generateAll100Cases() {
      const catKeys = ['room', 'actor', 'staff', 'weapon', 'time'];
      const cases = [];

      for (let num = 1; num <= 100; num++) {
        const rng = new SeededRNG(num * 9157 + 2026);
        let tier = 'Grün';
        let difficultyLabel = 'Leicht';
        if (num > 67) {
          tier = 'Rot';
          difficultyLabel = 'Schwer';
        } else if (num > 34) {
          tier = 'Blau';
          difficultyLabel = 'Mittel';
        }

        const catPerms = [
          [0, 1, 2, 3, 4],
          rng.shuffle([0, 1, 2, 3, 4]),
          rng.shuffle([0, 1, 2, 3, 4]),
          rng.shuffle([0, 1, 2, 3, 4]),
          rng.shuffle([0, 1, 2, 3, 4])
        ];

        const colOf = Array.from({ length: 5 }, () => Array(5).fill(0));
        for (let c = 0; c < 5; c++) {
          for (let idx = 0; idx < 5; idx++) {
            colOf[c][idx] = catPerms[c][idx];
          }
        }

        const candidates = [];

        for (let c1 = 0; c1 < 5; c1++) {
          for (let c2 = c1 + 1; c2 < 5; c2++) {
            for (let idx1 = 0; idx1 < 5; idx1++) {
              const col = colOf[c1][idx1];
              const idx2 = colOf[c2].indexOf(col);
              candidates.push({
                type: 'same',
                catA: c1,
                idxA: idx1,
                catB: c2,
                idxB: idx2,
                weight: tier === 'Grün' ? 4.2 : (tier === 'Blau' ? 2.1 : 1.1)
              });
            }
          }
        }

        for (let c1 = 0; c1 < 5; c1++) {
          for (let c2 = c1 + 1; c2 < 5; c2++) {
            for (let idx1 = 0; idx1 < 5; idx1++) {
              for (let idx2 = 0; idx2 < 5; idx2++) {
                if (colOf[c1][idx1] !== colOf[c2][idx2]) {
                  candidates.push({
                    type: 'diff',
                    catA: c1,
                    idxA: idx1,
                    catB: c2,
                    idxB: idx2,
                    weight: tier === 'Grün' ? 0.6 : (tier === 'Blau' ? 2.3 : 3.6)
                  });
                }
              }
            }
          }
        }

        const sortedCandidates = candidates
          .map(c => ({ c, score: rng.next() * c.weight }))
          .sort((a, b) => b.score - a.score)
          .map(x => x.c);

        // Add clues until the HumanDeductionSolver confirms 100% step-by-step solvability WITHOUT guessing!
        const selectedAtomic = [];
        for (const cand of sortedCandidates) {
          selectedAtomic.push(cand);
          const tester = new HumanDeductionSolver(selectedAtomic);
          if (tester.solve()) {
            break;
          }
        }

        // Prune redundant atomic clues while strictly preserving HumanDeductionSolver solvability
        const pruneOrder = rng.shuffle(Array.from({ length: selectedAtomic.length }, (_, idx) => idx));
        for (const removeIdx of pruneOrder) {
          if (selectedAtomic[removeIdx] === null) continue;
          const subset = selectedAtomic.filter((item, idx) => item !== null && idx !== removeIdx);
          const tester = new HumanDeductionSolver(subset);
          if (tester.solve()) {
            selectedAtomic[removeIdx] = null;
          }
        }
        const minimalAtomicClues = selectedAtomic.filter(Boolean);

        const solutionColumns = Array.from({ length: 5 }, () => Array(5).fill(null));
        for (let c = 0; c < 5; c++) {
          const catTokens = TOKENS_BY_CAT[catKeys[c]];
          for (let idx = 0; idx < 5; idx++) {
            const col = colOf[c][idx];
            solutionColumns[col][c] = catTokens[idx].id;
          }
        }

        const clues = buildNaturalGermanClues(minimalAtomicClues, solutionColumns, rng);

        // Build final ordered human deduction walkthrough for the step-by-step assistant
        const orderedAtomics = clues.flatMap((clue, displayIdx) =>
          clue.atomicRefs.map(ref => ({ ...ref, displayClueNum: displayIdx + 1 }))
        );
        const finalDeductionSolver = new HumanDeductionSolver(orderedAtomics);
        finalDeductionSolver.solve();

        const targetColIdx = rng.nextInt(5);
        const targetData = generateTargetQuestion(solutionColumns[targetColIdx], rng);

        const baseTitle = CASE_TITLES[(num - 1) % CASE_TITLES.length];
        const actSuffix = num > 25 ? ` (Fallakte ${Math.ceil(num / 25)})` : '';

        cases.push({
          id: num,
          title: `${baseTitle}${actSuffix}`,
          tier,
          difficultyLabel,
          story: STORY_TEMPLATES[num % STORY_TEMPLATES.length],
          clues,
          deductionSteps: finalDeductionSolver.steps,
          solutionColumns,
          targetColIdx,
          targetQuestion: targetData.question,
          targetRequiredTokens: targetData.requiredTokenIds,
          targetRevealText: targetData.revealText
        });
      }

      return cases;
    }
