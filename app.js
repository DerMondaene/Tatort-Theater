// ==========================================================================
// GREENROCK VILLAGE: TATORT THEATER - SPIELLOGIK & ILLUSTRATIONEN
// ==========================================================================

(function () {
  const ROOM_ASSETS = {
    salon: { icon: "🕯️", img: "assets/room_salon.svg" },
    bibliothek: { icon: "📚", img: "assets/room_bibliothek.svg" },
    wintergarten: { icon: "🌿", img: "assets/room_wintergarten.svg" },
    weinkeller: { icon: "🍷", img: "assets/room_weinkeller.svg" }
  };

  const SUSPECT_PORTRAITS = {
    "Lady Victoria Vance": "assets/suspect_victoria.svg",
    "Gräfin Eleonore von Hohenberg": "assets/suspect_eleonore.svg",
    "Major Richard Thorne": "assets/suspect_richard.svg",
    "Lord Arthur Pendelton": "assets/suspect_arthur.svg",
    "Clara Sterling": "assets/suspect_clara.svg",
    "Professor Gustav Lindner": "assets/suspect_gustav.svg",
    "Elena Rostova": "assets/suspect_elena.svg",
    "Inspektor a.D. Heinrich Falk": "assets/suspect_heinrich.svg",
    "Dr. Maximilian von Stein": "assets/suspect_maximilian.svg",
    "Madame Sophie Moreau": "assets/suspect_sophie.svg",
    "Baron Viktor von Krolock": "assets/suspect_viktor.svg",
    "Pater Thomas": "assets/suspect_thomas.svg"
  };

  function getClueIllustration(clue) {
    const t = (clue.title + " " + clue.text).toLowerCase();
    if (t.includes("standuhr") || t.includes("22:15")) return "assets/clue_clock.svg";
    if (t.includes("personalflur") || t.includes("dienstboten")) return "assets/clue_door_key.svg";
    if (t.includes("verbrannter brief") || t.includes("1919")) return "assets/clue_letter_burned.svg";
    if (t.includes("tresor") || t.includes("vertraulich")) return "assets/clue_safe.svg";
    if (t.includes("zeitungsartikel") || t.includes("bankrott")) return "assets/clue_newspaper.svg";
    if (t.includes("abgerechnet") || t.includes("handschriftliche notiz")) return "assets/clue_note.svg";
    if (t.includes("alibi") || t.includes("terrasse") || t.includes("ferngespräch") || t.includes("kutscher")) return "assets/clue_alibi.svg";
    if (t.includes("weinflasche") || t.includes("kristallglas") || t.includes("bodensatz")) return "assets/clue_poison_wine.svg";
    if (t.includes("kerzenleuchter") || t.includes("kerzenwachs")) return "assets/clue_candelabra.svg";
    if (t.includes("brieföffner") || t.includes("stichspur")) return "assets/clue_letter_opener.svg";
    if (t.includes("schal") || t.includes("seidenfasern")) return "assets/clue_scarf.svg";
    if (t.includes("apothekerfläschchen") || t.includes("schierling")) return "assets/clue_hemlock.svg";
    if (t.includes("kaminzange") || t.includes("rußabdrücke")) return "assets/clue_poker.svg";
    if (t.includes("bleikristall") || t.includes("glasstopfen") || t.includes("karaffe")) return "assets/clue_carafe.svg";
    if (t.includes("glasspritze") || t.includes("einstichstelle")) return "assets/clue_syringe.svg";
    if (t.includes("whisky")) return "assets/clue_whisky.svg";
    if (t.includes("messingknopf") || t.includes("jagduniform")) return "assets/clue_uniform_button.svg";
    if (t.includes("gürtelschnalle") || t.includes("türrahmen")) return "assets/clue_belt_scratch.svg";
    if (t.includes("seidenhandschuh")) return "assets/clue_silk_glove.svg";
    if (t.includes("auktionskatalog") || t.includes("sotheby")) return "assets/clue_auction_catalog.svg";
    if (t.includes("perlmuttknopf")) return "assets/clue_pearl_button.svg";
    if (t.includes("siegelring")) return "assets/clue_signet_ring.svg";
    if (t.includes("fußspuren") || t.includes("absatz")) return "assets/clue_footprints.svg";
    if (t.includes("taschentuch") || t.includes("a.p.")) return "assets/clue_handkerchief.svg";
    if (t.includes("äther")) return "assets/clue_ether_bottle.svg";
    if (t.includes("lederriemen") || t.includes("arzttaschen")) return "assets/clue_leather_strap.svg";
    if (t.includes("rezeptblock") || t.includes("cave dosis")) return "assets/clue_prescription.svg";
    if (t.includes("tweed")) return "assets/clue_tweed_thread.svg";
    if (t.includes("notizbuch") || t.includes("stenografischen")) return "assets/clue_red_notebook.svg";
    if (t.includes("pfeifentabak")) return "assets/clue_pipe_tobacco.svg";
    if (t.includes("kaschmirfaden")) return "assets/clue_cashmere_thread.svg";
    if (t.includes("tanzschuhen")) return "assets/clue_dance_shoes.svg";
    if (t.includes("haarnadel")) return "assets/clue_hairpin.svg";
    if (t.includes("taschenuhr")) return "assets/clue_pocket_watch.svg";
    if (t.includes("terminkalender")) return "assets/clue_calendar.svg";
    if (t.includes("füllfederhalter") || t.includes("tinte")) return "assets/clue_fountain_pen.svg";
    if (t.includes("gewächshauserde")) return "assets/clue_garden_soil.svg";
    if (t.includes("tollkirsche")) return "assets/clue_nightshade_leaf.svg";
    if (t.includes("lupe")) return "assets/clue_magnifying_glass.svg";
    if (t.includes("havanna-zigarre")) return "assets/clue_cigar_ash.svg";
    if (t.includes("manschettenknopf") || t.includes("onyx")) return "assets/clue_onyx_cufflink.svg";
    if (t.includes("börsenbericht")) return "assets/clue_stock_report.svg";
    if (t.includes("lesezeichen") || t.includes("gebetbuch")) return "assets/clue_prayer_bookmark.svg";
    if (t.includes("kirchenkerze") || t.includes("wachstropfen")) return "assets/clue_church_wax.svg";
    if (t.includes("rosenkranz")) return "assets/clue_rosary.svg";
    if (t.includes("lavendel")) return "assets/clue_lavender_perfume.svg";
    if (t.includes("schneiderkreide") || t.includes("silberfaden")) return "assets/clue_tailor_chalk.svg";
    if (t.includes("pariser modehauses") || t.includes("etikett")) return "assets/clue_paris_label.svg";
    if (t.includes("zigarettenstummel")) return "assets/clue_cigarette.svg";
    if (t.includes("smaragdsplitter") || t.includes("brosche")) return "assets/clue_emerald.svg";
    if (t.includes("lippenstiftabdruck")) return "assets/clue_lipstick_glass.svg";
    return "assets/clue_magnifying_glass.svg";
  }

  let currentCase = CRIMINAL_CASES[0];
  let activeRoomId = null;
  let discoveredClues = new Set();
  let visitedRooms = new Set();
  let solvedCaseIds = new Set(JSON.parse(localStorage.getItem("tatort_theater_solved") || "[]"));

  // DOM Elements
  const caseSelect = document.getElementById("caseSelect");
  const randomCaseBtn = document.getElementById("randomCaseBtn");
  const solvedBadge = document.getElementById("solvedBadge");

  const caseTitle = document.getElementById("caseTitle");
  const caseIntro = document.getElementById("caseIntro");
  const clueCounter = document.getElementById("clueCounter");
  const roomCounter = document.getElementById("roomCounter");
  const clueProgressBar = document.getElementById("clueProgressBar");
  const collectedTabCount = document.getElementById("collectedTabCount");

  const tabButtons = document.querySelectorAll(".tab-btn");
  const viewSections = document.querySelectorAll(".view-section");

  const roomsGrid = document.getElementById("roomsGrid");
  const activeRoomStage = document.getElementById("activeRoomStage");
  const roomHeaderImg = document.getElementById("roomHeaderImg");
  const roomSubtitle = document.getElementById("roomSubtitle");
  const roomTitle = document.getElementById("roomTitle");
  const roomDescription = document.getElementById("roomDescription");
  const closeRoomBtn = document.getElementById("closeRoomBtn");
  const roomCluesContainer = document.getElementById("roomCluesContainer");

  const suspectsList = document.getElementById("suspectsList");
  const clueFilter = document.getElementById("clueFilter");
  const collectedCluesList = document.getElementById("collectedCluesList");

  const accusationForm = document.getElementById("accusationForm");
  const accuseSuspect = document.getElementById("accuseSuspect");
  const accuseWeapon = document.getElementById("accuseWeapon");
  const accuseMotive = document.getElementById("accuseMotive");
  const verdictPanel = document.getElementById("verdictPanel");
  const verdictTitle = document.getElementById("verdictTitle");
  const verdictText = document.getElementById("verdictText");
  const nextCaseBtn = document.getElementById("nextCaseBtn");
  const retryCaseBtn = document.getElementById("retryCaseBtn");

  const clueModal = document.getElementById("clueModal");
  const modalRoomBadge = document.getElementById("modalRoomBadge");
  const modalIllustration = document.getElementById("modalIllustration");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalText = document.getElementById("modalText");
  const closeModalBtn = document.getElementById("closeModalBtn");

  function init() {
    populateCaseDropdown();
    updateSolvedBadge();
    loadCase(CRIMINAL_CASES[0].id);
    bindEvents();
  }

  function populateCaseDropdown() {
    caseSelect.innerHTML = "";
    CRIMINAL_CASES.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c.id;
      const isSolved = solvedCaseIds.has(c.id);
      opt.textContent = `${isSolved ? "✓ " : ""}${c.title}`;
      caseSelect.appendChild(opt);
    });
  }

  function updateSolvedBadge() {
    solvedBadge.textContent = `Gelöst: ${solvedCaseIds.size} / ${CRIMINAL_CASES.length}`;
  }

  function loadCase(caseId) {
    currentCase = CRIMINAL_CASES.find((c) => c.id === Number(caseId)) || CRIMINAL_CASES[0];
    caseSelect.value = currentCase.id;
    activeRoomId = null;
    discoveredClues.clear();
    visitedRooms.clear();

    caseTitle.textContent = currentCase.title;
    caseIntro.textContent = currentCase.intro;

    switchTab("rooms");
    closeRoomView();
    renderRoomsOverview();
    renderSuspects();
    renderCollectedClues();
    populateAccusationForm();
    verdictPanel.classList.add("hidden");
    updateProgress();
  }

  function updateProgress() {
    const foundCount = discoveredClues.size;
    clueCounter.textContent = `${foundCount} / 12`;
    roomCounter.textContent = `${visitedRooms.size} / 4`;
    collectedTabCount.textContent = foundCount;
    const pct = Math.round((foundCount / 12) * 100);
    clueProgressBar.style.width = `${pct}%`;
  }

  function renderRoomsOverview() {
    roomsGrid.innerHTML = "";
    currentCase.rooms.forEach((room) => {
      const foundInRoom = room.clues.filter((cl) => discoveredClues.has(cl.id)).length;
      const asset = ROOM_ASSETS[room.id] || { icon: "🎭", img: "assets/room_salon.svg" };
      const card = document.createElement("article");
      card.className = "room-card";
      card.innerHTML = `
        <div>
          <div class="room-card-art">
            <img src="${asset.img}" alt="${room.name}" />
            <span class="act-tag">${room.subtitle}</span>
          </div>
          <div class="room-card-body">
            <h3>${asset.icon} ${room.name}</h3>
            <p>${room.description}</p>
          </div>
        </div>
        <div class="room-status-footer">
          <span>Hinweise: <strong>${foundInRoom} / 3</strong></span>
          <div class="clue-dots">
            ${room.clues
              .map((cl) => `<span class="clue-dot ${discoveredClues.has(cl.id) ? "found" : ""}"></span>`)
              .join("")}
          </div>
        </div>
      `;
      card.addEventListener("click", () => openRoom(room.id));
      roomsGrid.appendChild(card);
    });
  }

  function openRoom(roomId) {
    const room = currentCase.rooms.find((r) => r.id === roomId);
    if (!room) return;

    activeRoomId = roomId;
    visitedRooms.add(roomId);
    updateProgress();

    roomsGrid.classList.add("hidden");
    activeRoomStage.classList.remove("hidden");

    const asset = ROOM_ASSETS[room.id] || { icon: "🎭", img: "assets/room_salon.svg" };
    roomHeaderImg.src = asset.img;
    roomHeaderImg.alt = room.name;
    roomSubtitle.textContent = room.subtitle;
    roomTitle.textContent = `${asset.icon} ${room.name}`;
    roomDescription.textContent = room.description;

    renderRoomClues(room);
  }

  function closeRoomView() {
    activeRoomId = null;
    activeRoomStage.classList.add("hidden");
    roomsGrid.classList.remove("hidden");
    renderRoomsOverview();
  }

  function renderRoomClues(room) {
    roomCluesContainer.innerHTML = "";
    const roomAsset = ROOM_ASSETS[room.id] || { img: "assets/room_salon.svg" };

    room.clues.forEach((clue, index) => {
      const isRevealed = discoveredClues.has(clue.id);
      const slot = document.createElement("div");
      slot.className = "clue-card-slot";

      if (!isRevealed) {
        slot.innerHTML = `
          <div class="card-back">
            <div class="card-back-inner">
              <img src="${roomAsset.img}" alt="Verdecktes Bühnenindiz" class="card-back-art" />
              <div class="emblem">🎭</div>
              <h4>Hinweiskarte #${index + 1}</h4>
              <span>Klicken, um das Beweisstück in „${room.name}“ aufzudecken</span>
            </div>
          </div>
        `;
        slot.addEventListener("click", () => revealClue(room, clue));
      } else {
        const imgSrc = getClueIllustration(clue);
        slot.innerHTML = `
          <div class="card-front">
            <div>
              <div class="card-front-top">
                <span class="card-cat">${clue.category}</span>
                <span class="card-icon">${clue.icon}</span>
              </div>
              <div class="card-art-frame">
                <img src="${imgSrc}" alt="${clue.title}" />
              </div>
              <h4>${clue.title}</h4>
              <p>${clue.text}</p>
            </div>
            <div class="card-front-footer">Fundort: ${room.name}</div>
          </div>
        `;
      }

      roomCluesContainer.appendChild(slot);
    });
  }

  function revealClue(room, clue) {
    discoveredClues.add(clue.id);
    updateProgress();
    renderRoomClues(room);
    renderCollectedClues();

    const imgSrc = getClueIllustration(clue);
    modalRoomBadge.textContent = `Fundort: ${room.name}`;
    modalIllustration.src = imgSrc;
    modalIllustration.alt = clue.title;
    modalCategory.textContent = `${clue.icon} ${clue.category}`;
    modalTitle.textContent = clue.title;
    modalText.textContent = clue.text;
    clueModal.classList.remove("hidden");
  }

  function renderSuspects() {
    suspectsList.innerHTML = "";
    currentCase.suspects.forEach((s) => {
      const portrait = SUSPECT_PORTRAITS[s.name] || "assets/suspect_inspector.svg";
      const div = document.createElement("div");
      div.className = "suspect-card";
      div.innerHTML = `
        <img src="${portrait}" alt="${s.name}" class="suspect-portrait" />
        <div>
          <h4>${s.name}</h4>
          <span class="suspect-role">${s.role}</span>
          <p>${s.bio}</p>
        </div>
      `;
      suspectsList.appendChild(div);
    });
  }

  function renderCollectedClues() {
    const filterVal = clueFilter.value;
    const foundList = [];

    currentCase.rooms.forEach((room) => {
      room.clues.forEach((clue) => {
        if (discoveredClues.has(clue.id)) {
          if (filterVal === "ALL" || clue.category === filterVal) {
            foundList.push({ ...clue, roomName: room.name });
          }
        }
      });
    });

    if (foundList.length === 0) {
      collectedCluesList.innerHTML = `<p class="empty-msg">Keine passenden Hinweiskarten im Notizbuch vorhanden.</p>`;
      return;
    }

    collectedCluesList.innerHTML = "";
    foundList.forEach((item) => {
      const imgSrc = getClueIllustration(item);
      const div = document.createElement("div");
      div.className = "ledger-clue-item";
      div.innerHTML = `
        <img src="${imgSrc}" alt="${item.title}" class="ledger-clue-thumb" />
        <div class="ledger-clue-content">
          <div class="ledger-clue-meta">
            <span>${item.icon} ${item.category}</span>
            <span>📍 ${item.roomName}</span>
          </div>
          <h4>${item.title}</h4>
          <p>${item.text}</p>
        </div>
      `;
      collectedCluesList.appendChild(div);
    });
  }

  function populateAccusationForm() {
    accuseSuspect.innerHTML = `<option value="">-- Verdächtigen auswählen --</option>`;
    currentCase.suspects.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.name;
      opt.textContent = `${s.name} (${s.role})`;
      accuseSuspect.appendChild(opt);
    });

    accuseWeapon.innerHTML = `<option value="">-- Tatwaffe / Methode auswählen --</option>`;
    currentCase.weaponOptions.forEach((w) => {
      const opt = document.createElement("option");
      opt.value = w;
      opt.textContent = w;
      accuseWeapon.appendChild(opt);
    });

    accuseMotive.innerHTML = `<option value="">-- Tatmotiv auswählen --</option>`;
    currentCase.motiveOptions.forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m;
      opt.textContent = m;
      accuseMotive.appendChild(opt);
    });
  }

  function handleAccusation(e) {
    e.preventDefault();
    const chosenSuspect = accuseSuspect.value;
    const chosenWeapon = accuseWeapon.value;
    const chosenMotive = accuseMotive.value;

    if (!chosenSuspect || !chosenWeapon || !chosenMotive) return;

    const sol = currentCase.solution;
    const isCorrect =
      chosenSuspect === sol.culprit &&
      chosenWeapon === sol.weapon &&
      chosenMotive === sol.motive;

    verdictPanel.classList.remove("hidden", "success", "failure");

    if (isCorrect) {
      verdictPanel.classList.add("success");
      verdictTitle.textContent = "👏 Tosender Applaus! Fall gelöst!";
      verdictText.textContent = sol.explanation;

      solvedCaseIds.add(currentCase.id);
      localStorage.setItem("tatort_theater_solved", JSON.stringify([...solvedCaseIds]));
      updateSolvedBadge();
      populateCaseDropdown();
      caseSelect.value = currentCase.id;
    } else {
      verdictPanel.classList.add("failure");
      verdictTitle.textContent = "🎭 Buhrufe aus den Logen – Falsche Schlussfolgerung!";

      let hints = [];
      if (chosenSuspect !== sol.culprit) hints.push("Der verdächtigte Täter hat ein Alibi oder passt nicht zu allen Spuren.");
      if (chosenWeapon !== sol.weapon) hints.push("Die gewählte Tatwaffe stimmt nicht mit den forensischen Befunden überein.");
      if (chosenMotive !== sol.motive) hints.push("Das vermutete Motiv trifft nicht den wahren Hintergrund der Tat.");

      verdictText.textContent = `Deine Anklage konnte das Ensemble nicht überzeugen: ${hints.join(" ")} Überprüfe noch einmal alle 12 Hinweiskarten in den vier Räumen!`;
    }
  }

  function switchTab(tabName) {
    tabButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    viewSections.forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${tabName}`);
    });
  }

  function bindEvents() {
    caseSelect.addEventListener("change", (e) => loadCase(e.target.value));

    randomCaseBtn.addEventListener("click", () => {
      const randomIndex = Math.floor(Math.random() * CRIMINAL_CASES.length);
      loadCase(CRIMINAL_CASES[randomIndex].id);
    });

    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab(btn.dataset.tab);
      });
    });

    closeRoomBtn.addEventListener("click", closeRoomView);
    clueFilter.addEventListener("change", renderCollectedClues);
    accusationForm.addEventListener("submit", handleAccusation);

    nextCaseBtn.addEventListener("click", () => {
      const nextId = currentCase.id < CRIMINAL_CASES.length ? currentCase.id + 1 : 1;
      loadCase(nextId);
    });

    retryCaseBtn.addEventListener("click", () => {
      verdictPanel.classList.add("hidden");
      switchTab("rooms");
    });

    closeModalBtn.addEventListener("click", () => {
      clueModal.classList.add("hidden");
    });

    clueModal.addEventListener("click", (e) => {
      if (e.target === clueModal) {
        clueModal.classList.add("hidden");
      }
    });
  }

  init();
})();
