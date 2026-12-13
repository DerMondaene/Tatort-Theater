/**
     * MODULE 4: MAIN GAME CONTROLLER & COLUMN-SET VALIDATOR
     */
    const ALL_CASES = generateAll100Cases();
    const sound = new SoundEngine();

    const state = {
      currentCaseId: 1,
      board: Array.from({ length: 5 }, () => Array(5).fill(null)), // board[row][col] = tokenId
      selectedTokenId: null,
      checkedClues: new Set(),
      solvedCases: new Set(JSON.parse(localStorage.getItem('greenrock_v2_solved') || '[]')),
      notesByCase: JSON.parse(localStorage.getItem('greenrock_v2_notes') || '{}'),
      catalogFilter: 'all'
    };

    const dom = {
      caseSelect: document.getElementById('caseSelect'),
      prevCaseBtn: document.getElementById('prevCaseBtn'),
      nextCaseBtn: document.getElementById('nextCaseBtn'),
      solvedBadge: document.getElementById('solvedBadge'),
      mobileTabCardBtn: document.getElementById('mobileTabCardBtn'),
      mobileTabBoardBtn: document.getElementById('mobileTabBoardBtn'),
      mobilePlacedBadge: document.getElementById('mobilePlacedBadge'),
      mobileGoToBoardBtn: document.getElementById('mobileGoToBoardBtn'),
      mobileStickyTargetQuestion: document.getElementById('mobileStickyTargetQuestion'),
      mobileHintBtn: document.getElementById('mobileHintBtn'),
      clueCardSection: document.getElementById('clueCardSection'),
      boardArenaSection: document.getElementById('boardArenaSection'),
      cardCaseNumber: document.getElementById('cardCaseNumber'),
      cardDifficultyBadge: document.getElementById('cardDifficultyBadge'),
      cardSolvedStamp: document.getElementById('cardSolvedStamp'),
      cardTitle: document.getElementById('cardTitle'),
      cardStory: document.getElementById('cardStory'),
      cluesCountTitle: document.getElementById('cluesCountTitle'),
      cluesContainer: document.getElementById('cluesContainer'),
      cardTargetQuestion: document.getElementById('cardTargetQuestion'),
      toggleNotesBtn: document.getElementById('toggleNotesBtn'),
      scratchpadBox: document.getElementById('scratchpadBox'),
      scratchpadInput: document.getElementById('scratchpadInput'),
      boardGrid: document.getElementById('boardGrid'),
      tokenTray: document.getElementById('tokenTray'),
      statusMessage: document.getElementById('statusMessage'),
      placedCounter: document.getElementById('placedCounter'),
      clearBoardBtn: document.getElementById('clearBoardBtn'),
      checkSolutionBtn: document.getElementById('checkSolutionBtn'),
      hintBtn: document.getElementById('hintBtn'),
      soundToggleBtn: document.getElementById('soundToggleBtn'),
      rulesBtn: document.getElementById('rulesBtn'),
      rulesModal: document.getElementById('rulesModal'),
      closeRulesBtn: document.getElementById('closeRulesBtn'),
      startPlayingBtn: document.getElementById('startPlayingBtn'),
      filesBtn: document.getElementById('filesBtn'),
      filesModal: document.getElementById('filesModal'),
      closeFilesBtn: document.getElementById('closeFilesBtn'),
      closeFilesBtn2: document.getElementById('closeFilesBtn2'),
      downloadHtmlBtn: document.getElementById('downloadHtmlBtn'),
      openCatalogBtn: document.getElementById('openCatalogBtn'),
      catalogModal: document.getElementById('catalogModal'),
      closeCatalogBtn: document.getElementById('closeCatalogBtn'),
      catalogGrid: document.getElementById('catalogGrid'),
      victoryModal: document.getElementById('victoryModal'),
      victoryCaseLabel: document.getElementById('victoryCaseLabel'),
      victoryTitle: document.getElementById('victoryTitle'),
      victoryRankBadge: document.getElementById('victoryRankBadge'),
      victorySummary: document.getElementById('victorySummary'),
      closeVictoryBtn: document.getElementById('closeVictoryBtn'),
      victoryNextBtn: document.getElementById('victoryNextBtn')
    };

    function saveSolvedProgress() {
      localStorage.setItem('greenrock_v2_solved', JSON.stringify([...state.solvedCases]));
      if (dom.solvedBadge) {
        dom.solvedBadge.textContent = `${state.solvedCases.size} / 100`;
      }
    }

    function setMobileView(view) {
      if (!dom.clueCardSection || !dom.boardArenaSection) return;
      if (view === 'card') {
        dom.clueCardSection.classList.remove('hidden');
        dom.boardArenaSection.classList.add('hidden');
        dom.boardArenaSection.classList.remove('flex');
        dom.mobileTabCardBtn.classList.remove('btn-velvet');
        dom.mobileTabCardBtn.classList.add('btn-brass');
        dom.mobileTabBoardBtn.classList.remove('btn-brass');
        dom.mobileTabBoardBtn.classList.add('btn-velvet');
      } else {
        dom.clueCardSection.classList.add('hidden');
        dom.boardArenaSection.classList.remove('hidden');
        dom.boardArenaSection.classList.add('flex');
        dom.mobileTabBoardBtn.classList.remove('btn-velvet');
        dom.mobileTabBoardBtn.classList.add('btn-brass');
        dom.mobileTabCardBtn.classList.remove('btn-brass');
        dom.mobileTabCardBtn.classList.add('btn-velvet');
      }
    }

    function populateCaseSelect() {
      if (!dom.caseSelect) return;
      dom.caseSelect.innerHTML = '';
      ALL_CASES.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c.id;
        const mark = state.solvedCases.has(c.id) ? '✓ ' : '';
        const dot = c.tier === 'Grün' ? '🟢' : (c.tier === 'Blau' ? '🔵' : '🔴');
        opt.textContent = `${mark}${dot} Fall #${String(c.id).padStart(3, '0')} – ${c.title} (${c.tier})`;
        dom.caseSelect.appendChild(opt);
      });
      dom.caseSelect.value = state.currentCaseId;
    }

    function getTierBadgeStyle(tier) {
      if (tier === 'Grün') return 'bg-emerald-800 text-emerald-50 border-emerald-950';
      if (tier === 'Blau') return 'bg-blue-800 text-blue-50 border-blue-950';
      return 'bg-red-800 text-red-50 border-red-950';
    }

    function renderClueCard(caseObj) {
      dom.cardCaseNumber.textContent = `Fall #${String(caseObj.id).padStart(3, '0')}`;
      dom.cardDifficultyBadge.textContent = `${caseObj.tier} • ${caseObj.difficultyLabel}`;
      dom.cardDifficultyBadge.className = `text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md border shadow-sm ${getTierBadgeStyle(caseObj.tier)}`;

      if (state.solvedCases.has(caseObj.id)) {
        dom.cardSolvedStamp.classList.remove('hidden');
      } else {
        dom.cardSolvedStamp.classList.add('hidden');
      }

      dom.cardTitle.textContent = caseObj.title;
      dom.cardStory.textContent = caseObj.story;
      dom.cluesCountTitle.textContent = `Hinweise (${caseObj.clues.length} Aussagen)`;
      dom.cardTargetQuestion.textContent = caseObj.targetQuestion;
      if (dom.mobileStickyTargetQuestion) {
        dom.mobileStickyTargetQuestion.textContent = caseObj.targetQuestion;
      }

      dom.cluesContainer.innerHTML = '';
      caseObj.clues.forEach((clue, idx) => {
        const row = document.createElement('div');
        const isChecked = state.checkedClues.has(idx);
        row.className = `clue-row rounded-xl px-3 py-2 cursor-pointer flex items-start justify-between gap-2.5 ${isChecked ? 'clue-checked' : ''}`;
        row.title = 'Anklicken zum Abhaken';

        const isPositive = clue.kind === 'positive';
        const relationBadge = isPositive
          ? `<span class="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-900/15 text-emerald-950 border border-emerald-800/30">=</span>`
          : `<span class="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-red-900/15 text-red-950 border border-red-800/30">≠</span>`;

        const tokenPills = (clue.tokens || []).map(tid => {
          const t = TOKEN_MAP[tid];
          if (!t) return '';
          return `<span class="inline-flex items-center gap-1 pl-0.5 pr-1.5 py-0.5 rounded-md text-[10px] font-bold border border-black/20 shadow-xs" style="background:${t.bgGradient};color:${t.textColor};">
            <span class="w-4 h-4 rounded overflow-hidden inline-flex items-center justify-center bg-white/90 shrink-0">${TOKEN_ARTWORK[tid] ? TOKEN_ARTWORK[tid].inline : t.svg}</span>
            <span>${t.short}</span>
          </span>`;
        }).join(relationBadge);

        row.innerHTML = `
          <div class="flex items-start gap-2.5 flex-1">
            <span class="w-5 h-5 mt-0.5 rounded-full bg-amber-900/15 border border-amber-900/35 text-[11px] font-bold text-amber-950 flex items-center justify-center shrink-0">
              ${idx + 1}
            </span>
            <div class="flex-1">
              <p class="font-parchment text-[15.5px] sm:text-[16px] text-[#23140d] leading-snug font-medium">
                ${clue.text}
              </p>
              <div class="flex items-center gap-1 flex-wrap mt-1">
                ${tokenPills}
              </div>
            </div>
          </div>
          <div class="w-5 h-5 mt-0.5 rounded border border-amber-900/45 flex items-center justify-center text-xs font-bold text-emerald-800 shrink-0 bg-white/75">
            ${isChecked ? '✓' : ''}
          </div>
        `;

        row.addEventListener('click', () => {
          sound.playWoodClick(440);
          if (state.checkedClues.has(idx)) state.checkedClues.delete(idx);
          else state.checkedClues.add(idx);
          renderClueCard(caseObj);
        });

        dom.cluesContainer.appendChild(row);
      });
    }

    function createTokenElement(tokenId, locationInfo) {
      const t = TOKEN_MAP[tokenId];
      const el = document.createElement('div');
      const isSelected = state.selectedTokenId === tokenId;
      el.className = `game-token w-full h-full min-h-[44px] sm:min-h-[54px] px-0.5 sm:px-1 py-1 flex flex-col items-center justify-center text-center ${isSelected ? 'selected-token' : ''}`;
      el.style.background = t.bgGradient;
      el.style.border = `2px solid ${t.borderColor}`;
      el.style.color = t.textColor;
      el.draggable = true;
      el.dataset.tokenId = tokenId;

      const subLabel = t.role ? `<span class="hidden sm:inline text-[8.5px] opacity-80 leading-none truncate max-w-full">${t.role}</span>` : '';

      const artSvg = TOKEN_ARTWORK[tokenId] ? TOKEN_ARTWORK[tokenId].inline : t.svg;
      el.innerHTML = `
        <div class="token-art-badge">${artSvg}</div>
        <span class="text-[9.5px] sm:text-[11px] font-extrabold leading-tight tracking-tight mt-1 truncate max-w-full drop-shadow-xs">
          ${t.short}
        </span>
        ${subLabel}
      `;

      el.addEventListener('dragstart', (e) => {
        state.selectedTokenId = tokenId;
        e.dataTransfer.setData('text/plain', tokenId);
        e.dataTransfer.effectAllowed = 'move';
      });

      el.addEventListener('click', (e) => {
        e.stopPropagation();
        sound.playWoodClick(380);
        if (state.selectedTokenId === tokenId) {
          state.selectedTokenId = null;
        } else if (state.selectedTokenId && locationInfo.onBoard) {
          const selectedTok = TOKEN_MAP[state.selectedTokenId];
          const targetRow = TOKENS_DATA.categories.findIndex(c => c.id === selectedTok.category);
          if (targetRow === locationInfo.row) {
            placeTokenAt(state.selectedTokenId, locationInfo.row, locationInfo.col);
            return;
          }
          state.selectedTokenId = tokenId;
        } else {
          state.selectedTokenId = tokenId;
          dom.statusMessage.innerHTML = `<span class="text-amber-300 font-bold">„${t.name}“ ausgewählt:</span> Tippe auf ein gelb umrandetes Feld in der Zeile <strong>${TOKENS_DATA.categories.find(c => c.id === t.category).label}</strong>.`;
        }
        renderBoard();
        renderTokenTray();
      });

      if (locationInfo.onBoard) {
        let lastTapTime = 0;
        el.addEventListener('touchend', (e) => {
          const now = Date.now();
          if (now - lastTapTime < 320) {
            e.preventDefault();
            e.stopPropagation();
            removeTokenFromBoard(tokenId);
          }
          lastTapTime = now;
        }, { passive: false });

        el.addEventListener('contextmenu', (e) => {
          e.preventDefault();
          removeTokenFromBoard(tokenId);
        });
        el.addEventListener('dblclick', (e) => {
          e.stopPropagation();
          removeTokenFromBoard(tokenId);
        });
      }

      return el;
    }

    function findTokenPositionOnBoard(tokenId) {
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          if (state.board[r][c] === tokenId) return { r, c };
        }
      }
      return null;
    }

    function placeTokenAt(tokenId, targetRow, targetCol) {
      sound.playWoodClick(290);
      const oldPos = findTokenPositionOnBoard(tokenId);
      const occupantId = state.board[targetRow][targetCol];

      if (oldPos) {
        state.board[oldPos.r][oldPos.c] = occupantId || null;
      }
      state.board[targetRow][targetCol] = tokenId;
      state.selectedTokenId = null;
      renderAll();
    }

    function removeTokenFromBoard(tokenId) {
      const pos = findTokenPositionOnBoard(tokenId);
      if (pos) {
        sound.playWoodClick(220);
        state.board[pos.r][pos.c] = null;
        if (state.selectedTokenId === tokenId) state.selectedTokenId = null;
        renderAll();
      }
    }

    function renderBoard() {
      dom.boardGrid.innerHTML = '';
      let placedCount = 0;
      const colLetters = ['A', 'B', 'C', 'D', 'E'];
      const selectedCatId = state.selectedTokenId ? TOKEN_MAP[state.selectedTokenId]?.category : null;

      for (let r = 0; r < 5; r++) {
        const cat = TOKENS_DATA.categories[r];
        const isTargetRow = selectedCatId === cat.id;
        const rowEl = document.createElement('div');
        rowEl.className = 'grid grid-cols-[54px_repeat(5,minmax(0,1fr))] sm:grid-cols-[106px_repeat(5,minmax(0,1fr))] gap-1 sm:gap-2 items-stretch';

        // Left Category Row Header
        const rowLabel = document.createElement('div');
        rowLabel.className = `rounded-xl bg-black/45 border px-1 py-1 flex flex-col items-center justify-center text-center shadow-inner transition ${
          isTargetRow ? 'border-amber-300 bg-amber-500/15' : 'border-amber-500/30'
        }`;
        rowLabel.innerHTML = `
          <span class="text-xs sm:text-sm leading-none">${cat.icon}</span>
          <span class="text-[9px] sm:text-[11px] font-bold text-amber-200 mt-0.5 sm:mt-1 leading-tight truncate max-w-full">${cat.label}</span>
        `;
        rowEl.appendChild(rowLabel);

        for (let c = 0; c < 5; c++) {
          const cell = document.createElement('div');
          cell.className = `board-cell rounded-xl p-0.5 sm:p-1 min-h-[50px] sm:min-h-[64px] flex items-center justify-center ${
            isTargetRow ? 'cell-valid-target' : ''
          }`;
          cell.dataset.row = r;
          cell.dataset.col = c;

          const tokenId = state.board[r][c];
          if (tokenId) {
            placedCount++;
            cell.appendChild(createTokenElement(tokenId, { onBoard: true, row: r, col: c }));
          } else {
            cell.innerHTML = `<span class="text-[10px] ${isTargetRow ? 'text-amber-300/75 font-bold' : 'text-amber-200/20 font-semibold'} pointer-events-none">${colLetters[c]}</span>`;
          }

          cell.addEventListener('click', () => {
            if (state.selectedTokenId) {
              const selTok = TOKEN_MAP[state.selectedTokenId];
              const selRow = TOKENS_DATA.categories.findIndex(catItem => catItem.id === selTok.category);
              if (selRow === r) {
                placeTokenAt(state.selectedTokenId, r, c);
              } else {
                sound.playError();
                dom.statusMessage.innerHTML = `<span class="text-amber-300 font-bold">Falsche Zeile:</span> „${selTok.name}“ gehört in die Zeile <strong>${TOKENS_DATA.categories[selRow].label}</strong>.`;
              }
            }
          });

          cell.addEventListener('dragover', (e) => {
            e.preventDefault();
            cell.classList.add('drag-over');
          });
          cell.addEventListener('dragleave', () => {
            cell.classList.remove('drag-over');
          });
          cell.addEventListener('drop', (e) => {
            e.preventDefault();
            cell.classList.remove('drag-over');
            const droppedId = e.dataTransfer.getData('text/plain') || state.selectedTokenId;
            if (droppedId && TOKEN_MAP[droppedId]) {
              placeTokenAt(droppedId, r, c);
            }
          });

          rowEl.appendChild(cell);
        }

        dom.boardGrid.appendChild(rowEl);
      }

      dom.placedCounter.textContent = `${placedCount} / 25`;
      if (dom.mobilePlacedBadge) {
        dom.mobilePlacedBadge.textContent = `${placedCount}/25`;
      }
    }

    function renderTokenTray() {
      dom.tokenTray.innerHTML = '';
      const placedSet = new Set(state.board.flat().filter(Boolean));

      TOKENS_DATA.categories.forEach(cat => {
        const row = document.createElement('div');
        row.className = 'grid grid-cols-[54px_repeat(5,minmax(0,1fr))] sm:grid-cols-[106px_repeat(5,minmax(0,1fr))] gap-1 sm:gap-2 items-center';

        const label = document.createElement('div');
        label.className = 'text-[9.5px] sm:text-xs font-bold text-amber-200/90 flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-0.5 sm:gap-1.5 truncate pr-0.5 sm:pr-1 text-center sm:text-left';
        label.innerHTML = `<span>${cat.icon}</span><span class="truncate max-w-full">${cat.label}</span>`;
        row.appendChild(label);

        const items = TOKENS_BY_CAT[cat.id];
        items.forEach(item => {
          const slot = document.createElement('div');
          slot.className = 'token-tray-slot rounded-xl p-0.5 sm:p-1 min-h-[48px] sm:min-h-[58px] flex items-center justify-center';

          if (!placedSet.has(item.id)) {
            slot.appendChild(createTokenElement(item.id, { onBoard: false }));
          } else {
            slot.innerHTML = `<span class="text-[9px] sm:text-[10px] text-amber-500/35 font-semibold text-center leading-tight">Tafel</span>`;
          }

          slot.addEventListener('dragover', (e) => e.preventDefault());
          slot.addEventListener('drop', (e) => {
            e.preventDefault();
            const droppedId = e.dataTransfer.getData('text/plain') || state.selectedTokenId;
            if (droppedId) removeTokenFromBoard(droppedId);
          });

          row.appendChild(slot);
        });

        dom.tokenTray.appendChild(row);
      });
    }

    function renderAll() {
      const caseObj = ALL_CASES[state.currentCaseId - 1];
      renderClueCard(caseObj);
      renderBoard();
      renderTokenTray();
    }

    function loadCase(caseId) {
      state.currentCaseId = Math.max(1, Math.min(100, Number(caseId)));
      state.board = Array.from({ length: 5 }, () => Array(5).fill(null));
      state.selectedTokenId = null;
      state.checkedClues.clear();
      dom.caseSelect.value = state.currentCaseId;
      dom.scratchpadInput.value = state.notesByCase[state.currentCaseId] || '';
      dom.statusMessage.textContent = `Fall #${String(state.currentCaseId).padStart(3, '0')} geladen. Ordne zusammengehörige Spuren in senkrechten Spalten (A–E) an!`;
      renderAll();
    }

    /**
     * AUTHENTIC TATORT THEATER COLUMN-SET VALIDATOR:
     * 1. Column order (A..E) NEVER matters!
     * 2. Supports BOTH:
     *    - Full 5x5 Board Victory (all 25 tokens placed in 5 valid columns)
     *    - Target Question Victory (the tokens asked in the Zielfrage are grouped together
     *      in one column without contradictions, as long as the user hasn't placed conflicting tokens elsewhere)
     */
    function checkPlayerSolution() {
      const caseObj = ALL_CASES[state.currentCaseId - 1];
      const cells = dom.boardGrid.querySelectorAll('.board-cell');
      cells.forEach(cell => cell.classList.remove('cell-error', 'cell-correct', 'cell-target-win'));

      const targetCombinationSet = new Set(caseObj.solutionColumns[caseObj.targetColIdx]);
      const requiredIds = caseObj.targetRequiredTokens;

      let targetQuestionSolved = false;
      let winningColIndex = -1;
      let completeValidColumns = 0;
      let conflictCols = 0;

      for (let col = 0; col < 5; col++) {
        const colTokens = [];
        for (let row = 0; row < 5; row++) {
          if (state.board[row][col]) colTokens.push(state.board[row][col]);
        }

        // Check if this column has any contradiction against the 5 true combinations
        if (colTokens.length >= 2) {
          const possible = caseObj.solutionColumns.some(trueCol =>
            colTokens.every(t => trueCol.includes(t))
          );
          if (!possible) {
            conflictCols++;
            for (let row = 0; row < 5; row++) {
              if (state.board[row][col]) cells[row * 5 + col].classList.add('cell-error');
            }
          }
        }

        // Check if this column solves the Zielfrage cleanly
        const hasAllRequired = requiredIds.every(reqId => colTokens.includes(reqId));
        const hasNoContradiction = colTokens.every(tokId => targetCombinationSet.has(tokId));

        if (hasAllRequired && hasNoContradiction) {
          targetQuestionSolved = true;
          winningColIndex = col;
        }

        // Check if this column is a complete 5-token true combination
        if (colTokens.length === 5) {
          const matchesAnyTrueCol = caseObj.solutionColumns.some(trueCol =>
            trueCol.every(t => colTokens.includes(t))
          );
          if (matchesAnyTrueCol) completeValidColumns++;
        }
      }

      const fullBoardSolved = completeValidColumns === 5;

      // Only declare victory if there are NO contradicting columns on the board!
      if ((fullBoardSolved || targetQuestionSolved) && conflictCols === 0) {
        sound.playVictory();
        state.solvedCases.add(caseObj.id);
        saveSolvedProgress();
        populateCaseSelect();
        renderClueCard(caseObj);

        if (fullBoardSolved) {
          for (let col = 0; col < 5; col++) {
            for (let row = 0; row < 5; row++) {
              cells[row * 5 + col].classList.add('cell-correct');
            }
          }
        } else {
          for (let row = 0; row < 5; row++) {
            if (state.board[row][winningColIndex]) {
              cells[row * 5 + winningColIndex].classList.add('cell-target-win');
            }
          }
        }

        const colLetter = ['A', 'B', 'C', 'D', 'E'][winningColIndex];
        dom.statusMessage.innerHTML = fullBoardSolved
          ? `<span class="text-emerald-400 font-bold">★ Meisterdetektiv!</span> Alle 5 Spalten (25/25 Plättchen) in Fall #${String(caseObj.id).padStart(3, '0')} komplett gelöst!`
          : `<span class="text-emerald-400 font-bold">✓ Zielfrage in Spalte ${colLetter} gelöst!</span> Du kannst jetzt weiter zum nächsten Fall oder noch alle 25 Plättchen vervollständigen.`;

        dom.victoryCaseLabel.textContent = `Fall #${String(caseObj.id).padStart(3, '0')} (${caseObj.tier} • ${caseObj.difficultyLabel}) gelöst`;
        dom.victoryTitle.textContent = fullBoardSolved
          ? 'Meisterdetektiv! Komplettes 5×5-Raster gelöst!'
          : 'Zielfrage korrekt gelöst!';
        dom.victoryRankBadge.textContent = fullBoardSolved
          ? '★ 25/25 Plättchen perfekt kombiniert ★'
          : `✓ Gesuchte Kombination in Spalte ${colLetter} gefunden`;
        dom.victorySummary.textContent = caseObj.targetRevealText;

        dom.victoryModal.classList.remove('hidden');
        dom.victoryModal.classList.add('flex');
      } else {
        sound.playError();
        if (conflictCols > 0) {
          dom.statusMessage.innerHTML = `<span class="text-red-400 font-bold">Widerspruch entdeckt:</span> In ${conflictCols} Spalte(n) liegen Plättchen zusammen, die laut Hinweisen nicht zusammengehören (rot markiert).`;
        } else {
          dom.statusMessage.innerHTML = `<span class="text-amber-300 font-bold">Noch unvollständig:</span> Bisher keine Widersprüche, aber die gesuchten Plättchen der Zielfrage (oder das komplette Raster) sind noch nicht vollständig zugeordnet.`;
        }

        setTimeout(() => {
          cells.forEach(cell => cell.classList.remove('cell-error'));
        }, 2400);
      }
    }

    /**
     * Gives a logical step-by-step deduction hint based on the HumanDeductionSolver walkthrough,
     * explaining WHY the next token belongs in that exact column!
     */
    function giveTacticalHint() {
      const caseObj = ALL_CASES[state.currentCaseId - 1];
      const catKeys = ['room', 'actor', 'staff', 'weapon', 'time'];
      const idFromLinear = (linearIdx) => TOKENS_BY_CAT[catKeys[Math.floor(linearIdx / 5)]][linearIdx % 5].id;

      // 1. Follow the exact human deduction steps in logical order
      for (const step of (caseObj.deductionSteps || [])) {
        const idU = idFromLinear(step.u);
        const idV = idFromLinear(step.v);

        // Find which true solution column contains both idU and idV
        const solColIdx = caseObj.solutionColumns.findIndex(col => col.includes(idU) && col.includes(idV));
        if (solColIdx === -1) continue;
        const trueColTokens = caseObj.solutionColumns[solColIdx];

        // Find matching board column
        let destBoardCol = -1;
        for (let bCol = 0; bCol < 5; bCol++) {
          const present = [];
          for (let r = 0; r < 5; r++) {
            if (state.board[r][bCol]) present.push(state.board[r][bCol]);
          }
          if (present.length > 0 && present.every(id => trueColTokens.includes(id))) {
            destBoardCol = bCol;
            break;
          }
        }
        if (destBoardCol === -1) {
          for (let bCol = 0; bCol < 5; bCol++) {
            let isEmpty = true;
            for (let r = 0; r < 5; r++) {
              if (state.board[r][bCol]) isEmpty = false;
            }
            if (isEmpty) {
              destBoardCol = bCol;
              break;
            }
          }
        }
        if (destBoardCol === -1) destBoardCol = solColIdx;

        const rowU = Math.floor(step.u / 5);
        const rowV = Math.floor(step.v / 5);
        const colLetter = ['A', 'B', 'C', 'D', 'E'][destBoardCol];

        if (state.board[rowU][destBoardCol] !== idU) {
          placeTokenAt(idU, rowU, destBoardCol);
          dom.statusMessage.innerHTML = `<span class="text-amber-300 font-bold">🧭 Logikschritt (Spalte ${colLetter}):</span> ${step.text}.`;
          return;
        }
        if (state.board[rowV][destBoardCol] !== idV) {
          placeTokenAt(idV, rowV, destBoardCol);
          dom.statusMessage.innerHTML = `<span class="text-amber-300 font-bold">🧭 Logikschritt (Spalte ${colLetter}):</span> ${step.text}.`;
          return;
        }
      }

      // 2. Fallback: complete any remaining unplaced token on the board
      for (let solColIdx = 0; solColIdx < 5; solColIdx++) {
        const trueColTokens = caseObj.solutionColumns[solColIdx];
        let destBoardCol = -1;
        for (let bCol = 0; bCol < 5; bCol++) {
          const present = [];
          for (let r = 0; r < 5; r++) {
            if (state.board[r][bCol]) present.push(state.board[r][bCol]);
          }
          if (present.length > 0 && present.every(id => trueColTokens.includes(id))) {
            destBoardCol = bCol;
            break;
          }
        }
        if (destBoardCol === -1) destBoardCol = solColIdx;

        for (let r = 0; r < 5; r++) {
          const tokId = trueColTokens[r];
          if (state.board[r][destBoardCol] !== tokId) {
            placeTokenAt(tokId, r, destBoardCol);
            const colLetter = ['A', 'B', 'C', 'D', 'E'][destBoardCol];
            dom.statusMessage.innerHTML = `<span class="text-amber-300 font-bold">🧭 Logikschritt (Spalte ${colLetter}):</span> „${TOKEN_MAP[tokId].name}“ vervollständigt diese Spalte.`;
            return;
          }
        }
      }

      dom.statusMessage.textContent = 'Alle 25 Plättchen liegen bereits perfekt auf der Tafel – klicke auf „Lösung prüfen“!';
    }

    function renderCatalog() {
      dom.catalogGrid.innerHTML = '';
      ALL_CASES.forEach(c => {
        if (state.catalogFilter !== 'all' && c.tier !== state.catalogFilter) return;

        const isSolved = state.solvedCases.has(c.id);
        const isCurrent = c.id === state.currentCaseId;
        const dot = c.tier === 'Grün' ? '🟢' : (c.tier === 'Blau' ? '🔵' : '🔴');

        const btn = document.createElement('button');
        btn.className = `text-left p-2.5 rounded-xl border transition flex flex-col justify-between gap-1.5 ${
          isCurrent
            ? 'bg-amber-500/25 border-amber-300 shadow-lg'
            : isSolved
              ? 'bg-emerald-950/55 border-emerald-500/45 hover:border-emerald-300'
              : 'bg-black/45 border-amber-500/25 hover:border-amber-400/70'
        }`;

        btn.innerHTML = `
          <div class="flex items-center justify-between gap-1">
            <span class="font-theatre text-xs font-bold text-amber-300">#${String(c.id).padStart(3, '0')}</span>
            <span class="text-[10px] px-1.5 py-0.5 rounded bg-black/50 text-amber-100/90">${dot} ${c.tier}</span>
          </div>
          <div class="text-xs font-semibold text-amber-50 line-clamp-2 leading-snug">${c.title}</div>
          <div class="text-[10px] font-bold ${isSolved ? 'text-emerald-400' : 'text-amber-200/45'}">
            ${isSolved ? '✓ Gelöst' : 'Offen'}
          </div>
        `;

        btn.addEventListener('click', () => {
          sound.playWoodClick(350);
          loadCase(c.id);
          dom.catalogModal.classList.add('hidden');
          dom.catalogModal.classList.remove('flex');
        });

        dom.catalogGrid.appendChild(btn);
      });
    }

    function initEventListeners() {
      dom.caseSelect.addEventListener('change', (e) => loadCase(e.target.value));
      dom.prevCaseBtn.addEventListener('click', () => {
        sound.playWoodClick(310);
        loadCase(state.currentCaseId > 1 ? state.currentCaseId - 1 : 100);
      });
      dom.nextCaseBtn.addEventListener('click', () => {
        sound.playWoodClick(310);
        loadCase(state.currentCaseId < 100 ? state.currentCaseId + 1 : 1);
      });

      dom.clearBoardBtn.addEventListener('click', () => {
        sound.playWoodClick(200);
        state.board = Array.from({ length: 5 }, () => Array(5).fill(null));
        state.selectedTokenId = null;
        dom.statusMessage.textContent = 'Logiktafel geleert. Alle 25 Plastikplättchen liegen wieder bereit.';
        renderAll();
      });

      dom.checkSolutionBtn.addEventListener('click', checkPlayerSolution);
      dom.hintBtn.addEventListener('click', giveTacticalHint);
      if (dom.mobileHintBtn) {
        dom.mobileHintBtn.addEventListener('click', giveTacticalHint);
      }
      if (dom.mobileTabCardBtn) {
        dom.mobileTabCardBtn.addEventListener('click', () => {
          sound.playWoodClick(340);
          setMobileView('card');
        });
      }
      if (dom.mobileTabBoardBtn) {
        dom.mobileTabBoardBtn.addEventListener('click', () => {
          sound.playWoodClick(340);
          setMobileView('board');
        });
      }
      if (dom.mobileGoToBoardBtn) {
        dom.mobileGoToBoardBtn.addEventListener('click', () => {
          sound.playWoodClick(360);
          setMobileView('board');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }

      dom.toggleNotesBtn.addEventListener('click', () => {
        dom.scratchpadBox.classList.toggle('hidden');
      });

      dom.scratchpadInput.addEventListener('input', () => {
        state.notesByCase[state.currentCaseId] = dom.scratchpadInput.value;
        localStorage.setItem('greenrock_v2_notes', JSON.stringify(state.notesByCase));
      });

      dom.soundToggleBtn.addEventListener('click', () => {
        sound.enabled = !sound.enabled;
        dom.soundToggleBtn.textContent = sound.enabled ? '🔊' : '🔇';
      });

      // Rules Modal
      dom.rulesBtn.addEventListener('click', () => {
        dom.rulesModal.classList.remove('hidden');
        dom.rulesModal.classList.add('flex');
      });
      [dom.closeRulesBtn, dom.startPlayingBtn].forEach(btn => {
        btn.addEventListener('click', () => {
          dom.rulesModal.classList.add('hidden');
          dom.rulesModal.classList.remove('flex');
        });
      });

      // Files / Modularity Modal
      dom.filesBtn.addEventListener('click', () => {
        dom.filesModal.classList.remove('hidden');
        dom.filesModal.classList.add('flex');
      });
      [dom.closeFilesBtn, dom.closeFilesBtn2].forEach(btn => {
        btn.addEventListener('click', () => {
          dom.filesModal.classList.add('hidden');
          dom.filesModal.classList.remove('flex');
        });
      });

      dom.downloadHtmlBtn.addEventListener('click', () => {
        const blob = new Blob([document.documentElement.outerHTML], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'greenrock-village-tatort-theater.html';
        a.click();
        URL.revokeObjectURL(url);
      });

      // Catalog Modal
      dom.openCatalogBtn.addEventListener('click', () => {
        renderCatalog();
        dom.catalogModal.classList.remove('hidden');
        dom.catalogModal.classList.add('flex');
      });
      dom.closeCatalogBtn.addEventListener('click', () => {
        dom.catalogModal.classList.add('hidden');
        dom.catalogModal.classList.remove('flex');
      });

      document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.catalogFilter = btn.dataset.filter;
          document.querySelectorAll('.filter-btn').forEach(b => {
            b.classList.remove('btn-brass');
            b.classList.add('btn-velvet');
          });
          btn.classList.remove('btn-velvet');
          btn.classList.add('btn-brass');
          renderCatalog();
        });
      });

      // Victory Modal
      dom.closeVictoryBtn.addEventListener('click', () => {
        dom.victoryModal.classList.add('hidden');
        dom.victoryModal.classList.remove('flex');
      });
      dom.victoryNextBtn.addEventListener('click', () => {
        dom.victoryModal.classList.add('hidden');
        dom.victoryModal.classList.remove('flex');
        loadCase(state.currentCaseId < 100 ? state.currentCaseId + 1 : 1);
      });

      document.body.addEventListener('click', (e) => {
        if (!e.target.closest('.game-token') && !e.target.closest('.board-cell') && state.selectedTokenId) {
          state.selectedTokenId = null;
          renderBoard();
          renderTokenTray();
        }
      });
    }

    window.addEventListener('DOMContentLoaded', () => {
      saveSolvedProgress();
      populateCaseSelect();
      initEventListeners();
      loadCase(1);
    });
