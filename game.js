(() => {
  const SAVE_KEY = 'frontline-alpha-0-2-save';
  const MAX_REGION_STACK = 6;
  const MAX_BATTLE_UNITS = 4;

  const UNIT_DEFS = {
    infantry: { name: 'Infanterie', icon: '🪖', cost: 110, hp: 10, move: 3, range: 1, atk: 4, def: 3 },
    tank: { name: 'Panzer', icon: '🛡️', cost: 180, hp: 10, move: 4, range: 1, atk: 6, def: 4 },
    artillery: { name: 'Artillerie', icon: '💥', cost: 160, hp: 9, move: 2, range: 2, atk: 5, def: 2 },
    recon: { name: 'Aufklärer', icon: '🏍️', cost: 130, hp: 8, move: 5, range: 1, atk: 3, def: 2 },
  };

  const TERRAIN_DEFS = {
    plain: { label: 'Ebene', icon: '·', move: 1, cover: 0 },
    forest: { label: 'Wald', icon: '🌲', move: 2, cover: 2 },
    river: { label: 'Fluss', icon: '≈', move: 99, cover: 0 },
    road: { label: 'Straße', icon: '╬', move: 1, cover: 0 },
    town: { label: 'Ort', icon: '🏠', move: 1, cover: 1 },
    hill: { label: 'Hügel', icon: '⛰️', move: 2, cover: 1 },
    bridge: { label: 'Brücke', icon: '≣', move: 1, cover: 0 },
  };

  const REGION_ART = {
    city: '🏙️',
    river: '🌉',
    plains: '🌾',
    hills: '⛰️',
    capital: '🏛️',
    forest: '🌲',
  };

  const BATTLE_TERRAIN = [
    ['forest', 'plain', 'road', 'road', 'plain', 'town', 'plain'],
    ['plain', 'forest', 'road', 'river', 'bridge', 'town', 'hill'],
    ['plain', 'plain', 'road', 'river', 'plain', 'plain', 'forest'],
    ['hill', 'forest', 'road', 'bridge', 'plain', 'forest', 'plain'],
    ['plain', 'plain', 'road', 'river', 'town', 'plain', 'hill'],
    ['forest', 'plain', 'road', 'road', 'plain', 'forest', 'plain'],
  ];

  const OBJECTIVE_CELLS = ['3,2', '3,3', '4,2'];

  let uidCounter = 1;
  const BASE_SCENARIO = {
    maxRounds: 8,
    factions: {
      DE: { name: 'Deutschland', currency: 'RM', money: 420 },
      PL: { name: 'Polen', currency: 'zł', money: 380 },
    },
    regions: [
      {
        id: 'silesia', name: 'Schlesien', owner: 'DE', x: 120, y: 250, income: 110, theme: 'hills',
        connections: ['poznan', 'lodz', 'krakow'],
        garrison: ['tank', 'infantry', 'artillery'].map(type => createUnit('DE', type)),
      },
      {
        id: 'eastPrussia', name: 'Ostpreußen', owner: 'DE', x: 650, y: 70, income: 90, theme: 'river',
        connections: ['corridor', 'warsaw', 'lublin'],
        garrison: ['tank', 'recon', 'infantry'].map(type => createUnit('DE', type)),
      },
      {
        id: 'corridor', name: 'Korridor', owner: 'PL', x: 400, y: 65, income: 70, theme: 'river',
        connections: ['eastPrussia', 'poznan', 'warsaw'],
        garrison: ['infantry', 'recon'].map(type => createUnit('PL', type)),
      },
      {
        id: 'poznan', name: 'Poznań', owner: 'PL', x: 220, y: 110, income: 100, theme: 'plains',
        connections: ['silesia', 'corridor', 'lodz'],
        garrison: ['infantry', 'artillery', 'recon'].map(type => createUnit('PL', type)),
      },
      {
        id: 'lodz', name: 'Łódź', owner: 'PL', x: 360, y: 220, income: 110, theme: 'city',
        connections: ['silesia', 'poznan', 'warsaw', 'krakow'],
        garrison: ['infantry', 'tank', 'artillery'].map(type => createUnit('PL', type)),
      },
      {
        id: 'warsaw', name: 'Warschau', owner: 'PL', x: 540, y: 200, income: 135, theme: 'capital',
        connections: ['corridor', 'eastPrussia', 'lodz', 'lublin'],
        garrison: ['infantry', 'artillery', 'tank'].map(type => createUnit('PL', type)),
      },
      {
        id: 'krakow', name: 'Krakau', owner: 'PL', x: 250, y: 350, income: 95, theme: 'hills',
        connections: ['silesia', 'lodz', 'lublin'],
        garrison: ['infantry', 'recon'].map(type => createUnit('PL', type)),
      },
      {
        id: 'lublin', name: 'Lublin', owner: 'PL', x: 555, y: 340, income: 90, theme: 'forest',
        connections: ['eastPrussia', 'warsaw', 'krakow'],
        garrison: ['infantry', 'recon'].map(type => createUnit('PL', type)),
      },
    ],
  };

  let state = null;
  let els = {};

  function createUnit(owner, type) {
    const def = UNIT_DEFS[type];
    return {
      id: `${owner}-${type}-${uidCounter++}`,
      owner,
      type,
      hp: def.hp,
      exp: 0,
    };
  }

  function clone(data) {
    return JSON.parse(JSON.stringify(data));
  }

  function init() {
    cacheEls();
    bindGlobalEvents();
    const save = loadGame();
    if (save) {
      state = save;
      uidCounter = Math.max(uidCounter, nextUnitId(save));
      els.continueBtn.classList.remove('hidden');
    }
    renderMenu();
  }

  function cacheEls() {
    els = {
      menu: document.getElementById('menu'),
      play: document.getElementById('play'),
      map: document.getElementById('map'),
      hud: document.getElementById('hud'),
      mission: document.getElementById('mission'),
      selection: document.getElementById('selection'),
      actions: document.getElementById('actions'),
      legend: document.getElementById('legend'),
      status: document.getElementById('status'),
      log: document.getElementById('log'),
      mapTitle: document.getElementById('mapTitle'),
      mapMode: document.getElementById('mapMode'),
      mapControls: document.getElementById('mapControls'),
      endBtn: document.getElementById('endBtn'),
      menuBtn: document.getElementById('menuBtn'),
      continueBtn: document.getElementById('continueBtn'),
    };
  }

  function bindGlobalEvents() {
    document.querySelectorAll('[data-start]').forEach(btn => btn.addEventListener('click', () => startNewGame(btn.dataset.start)));
    els.continueBtn.addEventListener('click', continueGame);
    els.endBtn.addEventListener('click', onEndButton);
    els.menuBtn.addEventListener('click', backToMenu);
  }

  function renderMenu() {
    els.menu.classList.remove('hidden');
    els.play.classList.add('hidden');
    els.menuBtn.classList.add('hidden');
  }

  function continueGame() {
    if (!state) return;
    els.menu.classList.add('hidden');
    els.play.classList.remove('hidden');
    els.menuBtn.classList.remove('hidden');
    renderGame();
    if (state.mode === 'battle' && state.battle.activeFaction !== state.playerFaction) {
      queueAIBattleTurn();
    }
  }

  function startNewGame(playerFaction) {
    const scenario = clone(BASE_SCENARIO);
    uidCounter = nextUnitId(scenario);
    scenario.playerFaction = playerFaction;
    scenario.enemyFaction = playerFaction === 'DE' ? 'PL' : 'DE';
    scenario.round = 1;
    scenario.commandPoints = 2;
    scenario.mode = 'strategy';
    scenario.selectedRegionId = null;
    scenario.message = 'Wähle ein eigenes Gebiet und gib dann einen Marsch- oder Angriffsbefehl.';
    scenario.log = ['Neue Kampagne gestartet.'];
    scenario.winner = null;
    state = scenario;
    saveGame();
    els.continueBtn.classList.remove('hidden');
    continueGame();
  }

  function backToMenu() {
    renderMenu();
  }

  function loadGame() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveGame() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (error) { console.warn("Spielstand konnte nicht gespeichert werden.", error); }
  }

  function nextUnitId(snapshot) {
    const units = [...snapshot.regions.flatMap(r => r.garrison), ...(snapshot.battle?.units || [])];
    return Math.max(0, ...units.map(u => Number(u.id.split('-').pop()) || 0)) + 1;
  }

  function currentFactionData(code) {
    return state.factions[code];
  }

  function getRegion(id) {
    return state.regions.find(r => r.id === id);
  }

  function getPlayerRegions(code = state.playerFaction) {
    return state.regions.filter(r => r.owner === code);
  }

  function renderGame() {
    if (!state) return;
    renderHud();
    renderMission();
    renderSelection();
    renderActions();
    renderLog();
    if (state.mode === 'strategy') renderStrategy();
    else renderBattle();
    updateEndButton();
    els.status.textContent = state.message || '';
    saveGame();
  }

  function renderHud() {
    const player = currentFactionData(state.playerFaction);
    const enemy = currentFactionData(state.enemyFaction);
    const roundInfo = state.mode === 'battle' ? `Runde ${state.battle.turn}/${state.battle.maxTurns}` : `Runde ${state.round}/${state.maxRounds}`;
    els.hud.innerHTML = `
      <div class="hud-item"><span>${window.FrontlineUI.factionFlag(state.playerFaction)} Spieler</span><b>${player.name}</b><small>${player.money} ${player.currency}</small></div>
      <div class="hud-item"><span>${window.FrontlineUI.factionFlag(state.enemyFaction)} Gegner</span><b>${enemy.name}</b><small>${enemy.money} ${enemy.currency}</small></div>
      <div class="hud-item"><span>Strategische Befehle</span><b>${state.mode === 'strategy' ? state.commandPoints : '—'}</b><small>${roundInfo}</small></div>
      <div class="hud-item"><span>Aktiver Zug</span><b>${factionName(state.mode === 'battle' ? state.battle.activeFaction : state.playerFaction)}</b><small>${state.mode === 'battle' ? 'Taktisches Gefecht' : 'Strategische Phase'}</small></div>
    `;
  }

  function renderMission() {
    const deOwnsTargets = getRegion('warsaw').owner === 'DE' && getRegion('lodz').owner === 'DE';
    const plRegions = getPlayerRegions('PL').length;
    const objectiveText = state.playerFaction === 'DE'
      ? `<p><b>Historisches Ziel:</b> Erobere bis Ende Runde 8 <b>Warschau</b> und <b>Łódź</b>.</p>
         <div class="info-list"><div class="info-chip">Warschau: ${window.FrontlineUI.ownerTag(getRegion('warsaw').owner)}</div>
         <div class="info-chip">Łódź: ${window.FrontlineUI.ownerTag(getRegion('lodz').owner)}</div>
         <div class="info-chip">Fortschritt: ${deOwnsTargets ? 'Ziel erfüllt' : 'Noch offen'}</div></div>`
      : `<p><b>Historisches Ziel:</b> Halte <b>Warschau</b> und mindestens <b>4 Gebiete</b> bis Ende Runde 8.</p>
         <div class="info-list"><div class="info-chip">Warschau: ${window.FrontlineUI.ownerTag(getRegion('warsaw').owner)}</div>
         <div class="info-chip">Polnische Gebiete: ${plRegions}</div>
         <div class="info-chip">Status: ${plRegions >= 4 && getRegion('warsaw').owner === 'PL' ? 'Verteidigung stabil' : 'Kritisch'}</div></div>`;
    els.mission.innerHTML = `<h3>Einsatzlage</h3>${objectiveText}`;
  }

  function renderSelection() {
    if (state.mode === 'strategy') {
      const region = state.selectedRegionId ? getRegion(state.selectedRegionId) : null;
      if (!region) {
        els.selection.innerHTML = `<h3>Auswahl</h3><p>Tippe ein eigenes Gebiet an, um Garnison, Einnahmen und Rekrutierung zu sehen.</p>`;
        return;
      }
      els.selection.innerHTML = `
        <h3>${region.name}</h3>
        <p>${window.FrontlineUI.ownerTag(region.owner)} · Einkommen <b>${region.income}</b> ${state.factions[region.owner].currency}</p>
        <div class="info-list">
          <div class="info-chip">Gelände: ${window.FrontlineUI.regionTheme(region.theme)}</div>
          <div class="info-chip">Verbände: ${region.garrison.length}/${MAX_REGION_STACK}</div>
          <div class="info-chip">Nachbarn: ${region.connections.map(id => getRegion(id).name).join(', ')}</div>
        </div>
        <h4>Garnison</h4>
        <div class="info-list">${region.garrison.map(u => window.FrontlineUI.unitRow(u)).join('') || '<p>Keine Einheiten.</p>'}</div>
      `;
    } else {
      const battle = state.battle;
      const unit = battle.selectedUnitId ? battle.units.find(u => u.id === battle.selectedUnitId) : null;
      const text = unit
        ? `<h3>${UNIT_DEFS[unit.type].name}</h3>
           <p>${window.FrontlineUI.ownerTag(unit.owner)} · ${UNIT_DEFS[unit.type].move} Bewegung · Reichweite ${UNIT_DEFS[unit.type].range}</p>
           <div class="info-list"><div class="info-chip">Stärke: ${unit.hp}/10</div><div class="info-chip">Aktion: ${unit.moved ? 'Bewegt' : 'Bereit'} / ${unit.attacked ? 'Geschossen' : 'Feuerbereit'}</div><div class="info-chip">Position: ${unit.col},${unit.row}</div></div>`
        : `<h3>Gefecht</h3><p>Wähle eine Einheit. Grün markiert erreichbare Felder, Rot markiert Ziele innerhalb der Feuerreichweite.</p>`;
      els.selection.innerHTML = text;
    }
  }

  function renderActions() {
    if (state.winner) {
      els.actions.innerHTML = `<h3>Kampagnenende</h3><p>${state.winner.message}</p><div class="action-grid"><button class="action-btn" data-ui-action="restart">Neue Partie starten</button><button class="action-btn" data-ui-action="clearSave">Spielstand löschen</button></div>`;
      wireActionButtons();
      return;
    }

    if (state.mode === 'strategy') {
      const region = state.selectedRegionId ? getRegion(state.selectedRegionId) : null;
      if (!region || region.owner !== state.playerFaction) {
        els.actions.innerHTML = `<h3>Befehle</h3><p>Wähle ein eigenes Gebiet, um Rekrutierung und Verstärkung zu steuern.</p>`;
        return;
      }
      const money = currentFactionData(state.playerFaction).money;
      const recruitButtons = Object.entries(UNIT_DEFS).map(([type, def]) => `
        <button class="action-btn" data-recruit="${type}" ${money < def.cost || region.garrison.length >= MAX_REGION_STACK ? 'disabled' : ''}>
          <b>${def.icon} ${def.name}</b>
          <span class="cost">Kosten: ${def.cost} ${currentFactionData(state.playerFaction).currency}</span>
        </button>
      `).join('');
      els.actions.innerHTML = `
        <h3>Regionalbefehle</h3>
        <p>Ausgewähltes Gebiet: <b>${region.name}</b>. Bewegung erfolgt direkt auf der Strategiekarte durch Antippen eines benachbarten Zielgebiets.</p>
        <div class="action-grid">
          <button class="action-btn" data-reinforce ${money < 70 ? 'disabled' : ''}><b>🧰 Verstärken</b><span class="cost">+2 Stärke je Einheit · 70 ${currentFactionData(state.playerFaction).currency}</span></button>
          ${recruitButtons}
        </div>
      `;
      wireActionButtons();
    } else {
      const battle = state.battle;
      const activeIsPlayer = battle.activeFaction === state.playerFaction;
      els.actions.innerHTML = `
        <h3>Gefechtsbefehle</h3>
        <p>${activeIsPlayer ? 'Dein Zug im Gefecht.' : 'Gegnerischer Zug. Die KI führt jetzt ihre Befehle aus.'}</p>
        <div class="info-list">
          <div class="info-chip">Angreifer: ${factionName(battle.attacker)} (${battle.attackersInBattle.length} Einheiten)</div>
          <div class="info-chip">Verteidiger: ${factionName(battle.defender)} (${battle.defendersInBattle.length} Einheiten)</div>
          <div class="info-chip">Zielzone: gelb markierte Felder im Kartenkern</div>
        </div>
      `;
    }
  }

  function wireActionButtons() {
    els.actions.querySelectorAll('[data-recruit]').forEach(btn => btn.addEventListener('click', () => recruit(btn.dataset.recruit)));
    const reinforceBtn = els.actions.querySelector('[data-reinforce]');
    if (reinforceBtn) reinforceBtn.addEventListener('click', reinforceSelectedRegion);
    els.actions.querySelectorAll('[data-ui-action]').forEach(btn => btn.addEventListener('click', onUiAction));
  }

  function onUiAction(event) {
    const action = event.currentTarget.dataset.uiAction;
    if (action === 'restart') renderMenu();
    if (action === 'clearSave') {
      localStorage.removeItem(SAVE_KEY);
      state = null;
      els.continueBtn.classList.add('hidden');
      renderMenu();
    }
  }

  function renderLog() {
    els.log.innerHTML = state.log.slice(-10).reverse().map(line => `<div class="log-entry">${line}</div>`).join('');
  }

  function updateEndButton() {
    if (state.winner) {
      els.endBtn.textContent = 'Kampagne beendet';
      els.endBtn.disabled = true;
      return;
    }
    if (state.mode === 'strategy') {
      els.endBtn.textContent = 'Strategische Runde beenden';
      els.endBtn.disabled = false;
    } else {
      const playerTurn = state.battle.activeFaction === state.playerFaction;
      els.endBtn.textContent = playerTurn ? 'Gefechtszug beenden' : 'Gegner handelt …';
      els.endBtn.disabled = !playerTurn;
    }
  }

  function renderStrategy() {
    els.mapMode.textContent = 'Strategische Ebene';
    els.mapTitle.textContent = 'Operationskarte Polen 1939';
    els.mapControls.innerHTML = `<span class="turn-pill">${window.FrontlineUI.factionFlag(state.playerFaction)} Runde ${state.round} · ${state.commandPoints} Befehle</span>`;
    els.legend.innerHTML = `
      <span><i style="background:${getComputedStyle(document.documentElement).getPropertyValue('--good')}"></i> begehbares Ziel</span>
      <span><i style="background:${getComputedStyle(document.documentElement).getPropertyValue('--warn')}"></i> Angriffsziel</span>
      <span><i style="background:rgba(255,255,255,0.75)"></i> ausgewähltes Gebiet</span>
    `;

    const selected = state.selectedRegionId ? getRegion(state.selectedRegionId) : null;
    let html = '<div class="strategy-map"><div class="strategy-canvas">';
    html += renderRegionLinks();
    for (const region of state.regions) {
      const relation = selected && selected.connections.includes(region.id)
        ? (region.owner === state.playerFaction ? 'movable' : 'attackable')
        : '';
      html += `
        <button class="region owner-${region.owner} ${state.selectedRegionId === region.id ? 'selected' : ''} ${relation}" data-region-id="${region.id}" style="left:${region.x}px; top:${region.y}px;">
          <div class="region-content">
            <div class="region-top">
              <div>
                <div class="region-name">${region.name}</div>
                <div class="region-meta"><span>${window.FrontlineUI.factionFlag(region.owner)} ${factionName(region.owner)}</span></div>
              </div>
              <div class="badge">${region.garrison.length} Verbände</div>
            </div>
            <div class="region-badges">
              <span class="badge">Einkommen ${region.income}</span>
              <span class="badge">${window.FrontlineUI.regionTheme(region.theme)}</span>
            </div>
            <div class="region-art">${REGION_ART[region.theme] || '⬢'}</div>
          </div>
        </button>
      `;
    }
    html += '</div></div>';
    els.map.innerHTML = html;
    els.map.querySelectorAll('[data-region-id]').forEach(btn => btn.addEventListener('click', () => onRegionClick(btn.dataset.regionId)));
  }

  function renderRegionLinks() {
    const seen = new Set();
    return state.regions.flatMap(region => region.connections.map(targetId => {
      const key = [region.id, targetId].sort().join(':');
      if (seen.has(key)) return '';
      seen.add(key);
      const target = getRegion(targetId);
      const x1 = region.x + 80, y1 = region.y + 52;
      const x2 = target.x + 80, y2 = target.y + 52;
      const dx = x2 - x1, dy = y2 - y1;
      const length = Math.sqrt(dx * dx + dy * dy);
      const angle = Math.atan2(dy, dx) * 180 / Math.PI;
      return `<div class="frontline-link" style="left:${x1}px; top:${y1}px; width:${length}px; transform:rotate(${angle}deg);"></div>`;
    })).join('');
  }

  function renderBattle() {
    const battle = state.battle;
    els.mapMode.textContent = 'Taktisches Gefecht';
    els.mapTitle.textContent = `${getRegion(battle.sourceId).name} → ${getRegion(battle.targetId).name}`;
    els.mapControls.innerHTML = `<span class="turn-pill">${window.FrontlineUI.factionFlag(battle.activeFaction)} ${factionName(battle.activeFaction)} · Gefechtsrunde ${battle.turn}/${battle.maxTurns}</span>`;
    els.legend.innerHTML = `
      <span><i style="background:rgba(142,206,132,.8)"></i> Bewegungsreichweite</span>
      <span><i style="background:rgba(220,133,103,.8)"></i> Angriffsreichweite</span>
      <span><i style="background:rgba(255,219,105,.8)"></i> Zielzone</span>
    `;

    let html = '<div class="battle-map"><div class="hex-grid">';
    battle.cells.forEach(cell => {
      const key = `${cell.col},${cell.row}`;
      const selectedUnit = battle.selectedUnitId ? battle.units.find(u => u.id === battle.selectedUnitId) : null;
      const classes = [
        'hex',
        cell.terrain,
        OBJECTIVE_CELLS.includes(key) ? 'objective' : '',
        battle.reachable.includes(key) ? 'reachable' : '',
        battle.targetable.includes(key) ? 'targetable' : '',
        selectedUnit && selectedUnit.col === cell.col && selectedUnit.row === cell.row ? 'selected' : '',
      ].filter(Boolean).join(' ');
      const x = cell.col * 66 + (cell.row % 2 ? 34 : 0);
      const y = cell.row * 56;
      html += `
        <button class="${classes}" data-cell="${key}" style="left:${x}px; top:${y}px;">
          <div class="terrain-icon">${TERRAIN_DEFS[cell.terrain].icon}</div>
          <div class="terrain-label">${TERRAIN_DEFS[cell.terrain].label}</div>
          <div class="coord">${cell.col},${cell.row}</div>
        </button>
      `;
    });

    battle.units.filter(u => u.hp > 0).forEach(unit => {
      const x = unit.col * 66 + (unit.row % 2 ? 34 : 0) + 44;
      const y = unit.row * 56 + 38;
      const def = UNIT_DEFS[unit.type];
      html += `
        <button class="unit owner-${unit.owner} ${battle.selectedUnitId === unit.id ? 'selected' : ''} ${(unit.moved && unit.attacked) ? 'unit-acted' : ''}" data-unit-id="${unit.id}" style="left:${x}px; top:${y}px;">
          <span class="unit-flags">${window.FrontlineUI.shortFaction(unit.owner)}</span>
          <span class="unit-icon">${def.icon}</span>
          <span class="unit-name">${def.name}</span>
          <span class="unit-hp">${unit.hp}</span>
          <span class="unit-bar"><span style="width:${Math.max(4, unit.hp * 10)}%"></span></span>
        </button>
      `;
    });
    html += '</div></div>';
    els.map.innerHTML = html;
    els.map.querySelectorAll('[data-cell]').forEach(btn => btn.addEventListener('click', () => onBattleCellClick(btn.dataset.cell)));
    els.map.querySelectorAll('[data-unit-id]').forEach(btn => btn.addEventListener('click', () => onBattleUnitClick(btn.dataset.unitId)));
  }

  function onRegionClick(regionId) {
    if (state.mode !== 'strategy' || state.winner) return;
    const region = getRegion(regionId);
    const selected = state.selectedRegionId ? getRegion(state.selectedRegionId) : null;

    if (!selected) {
      if (region.owner === state.playerFaction) {
        state.selectedRegionId = regionId;
        state.message = `${region.name} ausgewählt.`;
      } else {
        state.message = 'Wähle zunächst ein eigenes Gebiet.';
      }
      return renderGame();
    }

    if (selected.id === region.id) {
      state.selectedRegionId = null;
      state.message = 'Auswahl aufgehoben.';
      return renderGame();
    }

    if (!selected.connections.includes(region.id)) {
      state.message = 'Dieses Gebiet ist nicht direkt benachbart.';
      return renderGame();
    }

    if (state.commandPoints <= 0) {
      state.message = 'Keine strategischen Befehle mehr übrig.';
      return renderGame();
    }

    if (selected.garrison.length === 0) {
      state.message = 'In diesem Gebiet stehen keine Einheiten.';
      return renderGame();
    }

    if (region.owner === state.playerFaction) {
      moveOneUnit(selected, region);
      state.commandPoints -= 1;
      state.message = `Ein Verband marschiert von ${selected.name} nach ${region.name}.`;
      pushLog(`Marsch: ${selected.name} → ${region.name}`);
      state.selectedRegionId = region.id;
      checkCampaignState();
      return renderGame();
    }

    startBattle(selected.id, region.id, state.playerFaction);
    pushLog(`Angriff auf ${region.name} aus ${selected.name}.`);
    renderGame();
  }

  function moveOneUnit(from, to) {
    if (to.garrison.length >= MAX_REGION_STACK) return;
    const unit = from.garrison.shift();
    if (unit) to.garrison.push(unit);
  }

  function recruit(type) {
    const region = state.selectedRegionId ? getRegion(state.selectedRegionId) : null;
    if (!region || region.owner !== state.playerFaction) return;
    const def = UNIT_DEFS[type];
    const faction = currentFactionData(state.playerFaction);
    if (faction.money < def.cost) {
      state.message = 'Nicht genug Geld für diese Einheit.';
      return renderGame();
    }
    if (region.garrison.length >= MAX_REGION_STACK) {
      state.message = 'Dieses Gebiet kann keine weitere Einheit aufnehmen.';
      return renderGame();
    }
    faction.money -= def.cost;
    region.garrison.push(createUnit(state.playerFaction, type));
    state.message = `${def.name} in ${region.name} rekrutiert.`;
    pushLog(`Rekrutierung: ${def.name} in ${region.name}.`);
    renderGame();
  }

  function reinforceSelectedRegion() {
    const region = state.selectedRegionId ? getRegion(state.selectedRegionId) : null;
    const faction = currentFactionData(state.playerFaction);
    if (!region || region.owner !== state.playerFaction) return;
    if (faction.money < 70) {
      state.message = 'Nicht genug Geld zum Verstärken.';
      return renderGame();
    }
    faction.money -= 70;
    region.garrison.forEach(unit => unit.hp = Math.min(10, unit.hp + 2));
    state.message = `${region.name} wurde verstärkt.`;
    pushLog(`Verstärkung in ${region.name}.`);
    renderGame();
  }

  function startBattle(sourceId, targetId, attacker) {
    const source = getRegion(sourceId);
    const target = getRegion(targetId);
    const defender = target.owner;
    const attackers = source.garrison.splice(0, Math.min(MAX_BATTLE_UNITS, source.garrison.length));
    const defenders = target.garrison.splice(0, Math.min(MAX_BATTLE_UNITS, target.garrison.length));
    const battle = {
      sourceId,
      targetId,
      attacker,
      defender,
      attackerReserve: source.garrison.map(u => u.id),
      defenderReserve: target.garrison.map(u => u.id),
      attackersInBattle: attackers.map(u => u.id),
      defendersInBattle: defenders.map(u => u.id),
      turn: 1,
      maxTurns: 7,
      activeFaction: attacker,
      selectedUnitId: null,
      reachable: [],
      targetable: [],
      cells: buildBattleCells(),
      units: placeBattleUnits(attackers, defenders),
    };
    state.mode = 'battle';
    state.battle = battle;
    state.selectedRegionId = null;
    state.message = `${factionName(attacker)} greift ${getRegion(targetId).name} an.`;
    if (battle.activeFaction !== state.playerFaction) {
      queueAIBattleTurn();
    }
  }

  function buildBattleCells() {
    const cells = [];
    for (let row = 0; row < BATTLE_TERRAIN.length; row += 1) {
      for (let col = 0; col < BATTLE_TERRAIN[row].length; col += 1) {
        cells.push({ row, col, terrain: BATTLE_TERRAIN[row][col] });
      }
    }
    return cells;
  }

  function placeBattleUnits(attackers, defenders) {
    const attackerSpawns = ['0,1', '0,3', '1,2', '1,4'];
    const defenderSpawns = ['6,1', '6,3', '5,2', '5,4'];
    attackers.forEach((u, i) => Object.assign(u, positionFromKey(attackerSpawns[i]), { moved: false, attacked: false }));
    defenders.forEach((u, i) => Object.assign(u, positionFromKey(defenderSpawns[i]), { moved: false, attacked: false }));
    return [...attackers, ...defenders];
  }

  function onBattleUnitClick(unitId) {
    const battle = state.battle;
    if (!battle || battle.activeFaction !== state.playerFaction) return;
    const unit = battle.units.find(u => u.id === unitId && u.hp > 0);
    if (!unit) return;

    if (unit.owner === state.playerFaction) {
      battle.selectedUnitId = unit.id;
      refreshBattleRanges();
      state.message = `${UNIT_DEFS[unit.type].name} ausgewählt.`;
      return renderGame();
    }

    if (battle.targetable.includes(`${unit.col},${unit.row}`)) {
      resolveAttack(battle.selectedUnitId, unit.id);
      return;
    }
  }

  function onBattleCellClick(key) {
    const battle = state.battle;
    if (!battle || battle.activeFaction !== state.playerFaction || !battle.selectedUnitId) return;
    if (battle.reachable.includes(key)) {
      moveBattleUnit(battle.selectedUnitId, key);
      return;
    }
  }

  function refreshBattleRanges() {
    const battle = state.battle;
    const unit = battle.units.find(u => u.id === battle.selectedUnitId);
    if (!unit) {
      battle.reachable = [];
      battle.targetable = [];
      return;
    }
    battle.reachable = unit.moved ? [] : findReachableCells(unit, battle);
    battle.targetable = unit.attacked ? [] : findTargetableCells(unit, battle);
  }

  function moveBattleUnit(unitId, key) {
    const battle = state.battle;
    const unit = battle.units.find(u => u.id === unitId);
    const pos = positionFromKey(key);
    unit.col = pos.col;
    unit.row = pos.row;
    unit.moved = true;
    refreshBattleRanges();
    state.message = `${UNIT_DEFS[unit.type].name} bewegt sich.`;
    if (battle.targetable.length === 0) battle.selectedUnitId = unit.id;
    renderGame();
  }

  function resolveAttack(attackerId, defenderId) {
    const battle = state.battle;
    const attacker = battle.units.find(u => u.id === attackerId);
    const defender = battle.units.find(u => u.id === defenderId);
    if (!attacker || !defender) return;
    const aDef = UNIT_DEFS[attacker.type];
    const dDef = UNIT_DEFS[defender.type];
    const defenderCell = getCell(defender.col, defender.row, battle);
    const attackRoll = aDef.atk + randomInt(0, 2) + Math.floor(attacker.hp / 4);
    const defenseRoll = dDef.def + TERRAIN_DEFS[defenderCell.terrain].cover + randomInt(0, 1);
    const damage = Math.max(1, Math.round((attackRoll - defenseRoll + 3) / 2));
    defender.hp = Math.max(0, defender.hp - damage);
    attacker.attacked = true;
    pushLog(`${UNIT_DEFS[attacker.type].name} trifft ${UNIT_DEFS[defender.type].name} für ${damage}.`);

    if (defender.hp > 0 && hexDistance(attacker, defender) <= dDef.range) {
      const attackerCell = getCell(attacker.col, attacker.row, battle);
      const counter = Math.max(1, Math.round((dDef.atk + Math.floor(defender.hp / 5) - (aDef.def + TERRAIN_DEFS[attackerCell.terrain].cover) + 2) / 3));
      attacker.hp = Math.max(0, attacker.hp - counter);
      pushLog(`${UNIT_DEFS[defender.type].name} kontert für ${counter}.`);
    }

    battle.selectedUnitId = attacker.hp > 0 ? attacker.id : null;
    cleanupBattleUnits();
    refreshBattleRanges();
    checkBattleOutcome();
    state.message = `${UNIT_DEFS[attacker.type].name} greift ${UNIT_DEFS[defender.type].name} an.`;
    renderGame();
  }

  function cleanupBattleUnits() {
    const battle = state.battle;
    battle.units = battle.units.filter(u => u.hp > 0);
    if (battle.selectedUnitId && !battle.units.find(u => u.id === battle.selectedUnitId)) {
      battle.selectedUnitId = null;
      battle.reachable = [];
      battle.targetable = [];
    }
  }

  function findReachableCells(unit, battle) {
    const frontier = [{ col: unit.col, row: unit.row, cost: 0 }];
    const best = new Map([[`${unit.col},${unit.row}`, 0]]);
    const results = [];
    while (frontier.length) {
      const current = frontier.shift();
      for (const n of neighbors(current.col, current.row, 7, 6)) {
        const cell = getCell(n.col, n.row, battle);
        if (!cell) continue;
        if (battle.units.some(u => u.hp > 0 && u.col === n.col && u.row === n.row)) continue;
        const moveCost = TERRAIN_DEFS[cell.terrain].move;
        if (moveCost >= 99) continue;
        const nextCost = current.cost + moveCost;
        const key = `${n.col},${n.row}`;
        if (nextCost > UNIT_DEFS[unit.type].move) continue;
        if (!best.has(key) || nextCost < best.get(key)) {
          best.set(key, nextCost);
          frontier.push({ ...n, cost: nextCost });
          results.push(key);
        }
      }
    }
    return results;
  }

  function findTargetableCells(unit, battle) {
    return battle.units
      .filter(other => other.owner !== unit.owner && hexDistance(unit, other) <= UNIT_DEFS[unit.type].range)
      .map(other => `${other.col},${other.row}`);
  }

  function onEndButton() {
    if (state.winner) return;
    if (state.mode === 'strategy') {
      endStrategicTurn();
    } else if (state.battle.activeFaction === state.playerFaction) {
      endBattleSideTurn();
    }
  }

  function endStrategicTurn() {
    if (state.commandPoints > 0) pushLog(`Spieler beendet Runde mit ${state.commandPoints} ungenutzten Befehlen.`);
    runStrategicAI();
    if (state.winner) return renderGame();
    state.round += 1;
    state.commandPoints = 2;
    collectIncome();
    state.selectedRegionId = null;
    state.message = `Neue strategische Runde ${state.round}. Einnahmen wurden verbucht.`;
    checkCampaignState();
    renderGame();
  }

  function collectIncome() {
    for (const faction of ['DE', 'PL']) {
      const income = state.regions.filter(r => r.owner === faction).reduce((sum, r) => sum + r.income, 0);
      state.factions[faction].money += income;
      pushLog(`${factionName(faction)} erhält ${income} ${state.factions[faction].currency}.`);
    }
  }

  function runStrategicAI() {
    const ai = state.enemyFaction;
    for (let action = 0; action < 2; action += 1) {
      const regions = state.regions.filter(r => r.owner === ai);
      const fronts = regions.filter(r => r.connections.some(id => getRegion(id).owner === state.playerFaction));

      let acted = false;
      for (const region of fronts.sort((a, b) => b.garrison.length - a.garrison.length)) {
        const candidates = region.connections.map(id => getRegion(id)).filter(r => r.owner === state.playerFaction);
        const target = candidates.sort((a, b) => a.garrison.length - b.garrison.length)[0];
        if (target && region.garrison.length >= Math.max(2, target.garrison.length)) {
          startBattle(region.id, target.id, ai);
          pushLog(`KI greift ${target.name} aus ${region.name} an.`);
          resolveFullAIBattle();
          acted = true;
          break;
        }
      }
      if (acted) continue;

      const recruitRegion = fronts.find(r => r.garrison.length < MAX_REGION_STACK && state.factions[ai].money >= UNIT_DEFS.infantry.cost);
      if (recruitRegion) {
        state.factions[ai].money -= UNIT_DEFS.infantry.cost;
        recruitRegion.garrison.push(createUnit(ai, 'infantry'));
        pushLog(`KI rekrutiert Infanterie in ${recruitRegion.name}.`);
        acted = true;
      }
      if (acted) continue;

      const inner = regions.find(r => !fronts.includes(r) && r.garrison.length > 1 && r.connections.some(id => getRegion(id).owner === ai));
      if (inner) {
        const to = inner.connections.map(id => getRegion(id)).find(r => r.owner === ai && r.connections.some(n => getRegion(n).owner === state.playerFaction));
        if (to && to.garrison.length < MAX_REGION_STACK) {
          moveOneUnit(inner, to);
          pushLog(`KI verlegt Kräfte von ${inner.name} nach ${to.name}.`);
          acted = true;
        }
      }
      if (!acted) break;
    }
  }

  function endBattleSideTurn() {
    if (!state.battle) return;
    state.battle.units.filter(u => u.owner === state.battle.activeFaction).forEach(unit => {
      unit.moved = false;
      unit.attacked = false;
    });
    if (state.battle.activeFaction === state.battle.defender) state.battle.turn += 1;
    state.battle.activeFaction = state.battle.activeFaction === state.battle.attacker ? state.battle.defender : state.battle.attacker;
    state.battle.selectedUnitId = null;
    state.battle.reachable = [];
    state.battle.targetable = [];
    checkBattleOutcome();
    if (!state.battle || state.winner) return renderGame();
    if (state.battle.activeFaction !== state.playerFaction) {
      state.message = 'Gegner führt seinen Zug aus …';
      renderGame();
      queueAIBattleTurn();
    } else {
      state.message = 'Dein Zug im Gefecht.';
      renderGame();
    }
  }

  function queueAIBattleTurn() {
    setTimeout(() => {
      if (state && state.mode === 'battle' && state.battle.activeFaction !== state.playerFaction) {
        runBattleAI();
      }
    }, 350);
  }

  function resolveFullAIBattle() {
    while (state.mode === 'battle' && !state.winner) {
      runBattleAI(true);
      if (state.mode !== 'battle') break;
      const playerUnits = state.battle.units.some(u => u.owner === state.playerFaction);
      if (playerUnits && state.battle.activeFaction === state.playerFaction) {
        // Schnellauflösung für gegnerischen Strategiezug: Spieler wird hier automatisiert mit Minimal-KI verteidigt.
        runAutoDefenseTurn();
      }
    }
  }

  function runAutoDefenseTurn() {
    const battle = state.battle;
    if (!battle) return;
    const ownUnits = battle.units.filter(u => u.owner === battle.activeFaction);
    ownUnits.forEach(unit => executeAITacticalUnit(unit, battle));
    endBattleSideTurn();
  }

  function runBattleAI(fast = false) {
    const battle = state.battle;
    if (!battle) return;
    const units = battle.units.filter(u => u.owner === battle.activeFaction).sort((a, b) => b.hp - a.hp);
    units.forEach(unit => executeAITacticalUnit(unit, battle));
    if (!fast) renderGame();
    endBattleSideTurn();
  }

  function executeAITacticalUnit(unit, battle) {
    if (state.battle !== battle) return;
    if (!battle.units.find(u => u.id === unit.id)) return;
    const fresh = battle.units.find(u => u.id === unit.id);
    if (!fresh || fresh.hp <= 0) return;
    const targets = battle.units.filter(other => other.owner !== fresh.owner && hexDistance(fresh, other) <= UNIT_DEFS[fresh.type].range);
    if (targets.length) {
      const weakest = targets.sort((a, b) => a.hp - b.hp)[0];
      resolveAttack(fresh.id, weakest.id);
      return;
    }

    const reach = findReachableCells(fresh, battle);
    if (reach.length) {
      const targetEnemy = battle.units.filter(other => other.owner !== fresh.owner).sort((a, b) => hexDistance(fresh, a) - hexDistance(fresh, b))[0];
      if (targetEnemy) {
        const bestKey = reach.sort((a, b) => {
          const da = hexDistance(positionFromKey(a), targetEnemy);
          const db = hexDistance(positionFromKey(b), targetEnemy);
          return da - db;
        })[0];
        moveBattleUnit(fresh.id, bestKey);
      }
    }

    const updated = battle.units.find(u => u.id === fresh.id);
    if (!updated) return;
    const newTargets = battle.units.filter(other => other.owner !== updated.owner && hexDistance(updated, other) <= UNIT_DEFS[updated.type].range);
    if (newTargets.length && !updated.attacked) {
      const weakest = newTargets.sort((a, b) => a.hp - b.hp)[0];
      resolveAttack(updated.id, weakest.id);
    }
  }

  function checkBattleOutcome() {
    const battle = state.battle;
    if (!battle) return;
    const attackerAlive = battle.units.filter(u => u.owner === battle.attacker);
    const defenderAlive = battle.units.filter(u => u.owner === battle.defender);
    let winner = null;

    if (!attackerAlive.length) winner = battle.defender;
    if (!defenderAlive.length) winner = battle.attacker;
    if (!winner && battle.turn > battle.maxTurns) {
      winner = determineObjectiveWinner(battle);
    }
    if (!winner) return;
    finalizeBattle(winner);
  }

  function determineObjectiveWinner(battle) {
    const score = { [battle.attacker]: 0, [battle.defender]: 0 };
    battle.units.forEach(unit => {
      const key = `${unit.col},${unit.row}`;
      if (OBJECTIVE_CELLS.includes(key)) score[unit.owner] += 2;
      score[unit.owner] += unit.hp;
    });
    return score[battle.attacker] > score[battle.defender] ? battle.attacker : battle.defender;
  }

  function finalizeBattle(winnerFaction) {
    const battle = state.battle;
    const source = getRegion(battle.sourceId);
    const target = getRegion(battle.targetId);
    const attackerSurvivors = battle.units.filter(u => u.owner === battle.attacker).map(stripBattleProps);
    const defenderSurvivors = battle.units.filter(u => u.owner === battle.defender).map(stripBattleProps);

    if (winnerFaction === battle.attacker) {
      target.owner = battle.attacker;
      target.garrison = [...attackerSurvivors].slice(0, MAX_REGION_STACK);
      source.garrison = source.garrison.slice(0, MAX_REGION_STACK);
      pushLog(`${factionName(battle.attacker)} erobert ${target.name}.`);
      state.message = `${target.name} fällt an ${factionName(battle.attacker)}.`;
    } else {
      source.garrison = [...source.garrison, ...attackerSurvivors].slice(0, MAX_REGION_STACK);
      target.garrison = [...target.garrison, ...defenderSurvivors].slice(0, MAX_REGION_STACK);
      pushLog(`${factionName(battle.defender)} hält ${target.name}.`);
      state.message = `${factionName(battle.defender)} verteidigt ${target.name}.`;
    }

    state.mode = 'strategy';
    state.battle = null;
    if (winnerFaction === state.playerFaction) state.commandPoints = Math.max(0, state.commandPoints - 1);
    checkCampaignState();
  }

  function stripBattleProps(unit) {
    const { moved, attacked, col, row, ...rest } = unit;
    return rest;
  }

  function checkCampaignState() {
    if (state.winner) return;
    const warsaw = getRegion('warsaw').owner;
    const lodz = getRegion('lodz').owner;
    const deRegions = getPlayerRegions('DE').length;
    const plRegions = getPlayerRegions('PL').length;

    if (deRegions === 0 || plRegions === 0) {
      const victor = deRegions ? 'DE' : 'PL';
      endCampaign(victor, `${factionName(victor)} kontrolliert das gesamte Operationsgebiet.`);
      return;
    }

    if (state.round > state.maxRounds) {
      if (warsaw === 'DE' && lodz === 'DE') endCampaign('DE', 'Deutschland hat Warschau und Łódź bis zum Ende der Kampagne besetzt.');
      else endCampaign('PL', 'Polen hält die strategischen Ziele bis zum Ende der Kampagne.');
      return;
    }

    if (state.playerFaction === 'DE' && warsaw === 'DE' && lodz === 'DE') {
      endCampaign('DE', 'Die deutschen Operationsziele sind erreicht.');
      return;
    }

    if (state.playerFaction === 'PL' && state.round === state.maxRounds && warsaw === 'PL' && plRegions >= 4) {
      endCampaign('PL', 'Die polnische Verteidigung hält bis zum Kampagnenende stand.');
    }
  }

  function endCampaign(faction, message) {
    state.winner = { faction, message };
    pushLog(`Kampagnenende: ${message}`);
    state.message = message;
  }

  function factionName(code) {
    return state.factions[code].name;
  }

  function pushLog(text) {
    state.log.push(text);
  }

  function randomInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  function neighbors(col, row, cols, rows) {
    const odd = row % 2 === 1;
    const dirs = odd
      ? [[-1, 0], [1, 0], [0, -1], [1, -1], [0, 1], [1, 1]]
      : [[-1, 0], [1, 0], [-1, -1], [0, -1], [-1, 1], [0, 1]];
    return dirs
      .map(([dc, dr]) => ({ col: col + dc, row: row + dr }))
      .filter(p => p.col >= 0 && p.row >= 0 && p.col < cols && p.row < rows);
  }

  function getCell(col, row, battle = state.battle) {
    return battle.cells.find(c => c.col === col && c.row === row);
  }

  function positionFromKey(key) {
    const [col, row] = key.split(',').map(Number);
    return { col, row };
  }

  function hexDistance(a, b) {
    const ac = offsetToCube(a.col, a.row);
    const bc = offsetToCube(b.col, b.row);
    return Math.max(Math.abs(ac.x - bc.x), Math.abs(ac.y - bc.y), Math.abs(ac.z - bc.z));
  }

  function offsetToCube(col, row) {
    const x = col - ((row - (row & 1)) / 2);
    const z = row;
    const y = -x - z;
    return { x, y, z };
  }

  window.FrontlineGame = { init };
})();
