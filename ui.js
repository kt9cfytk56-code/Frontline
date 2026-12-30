(() => {
  const FLAGS = {
    DE: '<span class="flag de" aria-hidden="true"></span>',
    PL: '<span class="flag pl" aria-hidden="true"></span>',
  };

  function factionFlag(code) {
    return FLAGS[code] || code;
  }

  function shortFaction(code) {
    return code === 'DE' ? 'DE' : 'PL';
  }

  function ownerTag(code) {
    return `${factionFlag(code)} ${code === 'DE' ? 'Deutschland' : 'Polen'}`;
  }

  function unitRow(unit) {
    const names = {
      infantry: 'Infanterie',
      tank: 'Panzer',
      artillery: 'Artillerie',
      recon: 'Aufklärer',
    };
    const icons = {
      infantry: '🪖',
      tank: '🛡️',
      artillery: '💥',
      recon: '🏍️',
    };
    return `<div class="unit-row"><span>${icons[unit.type]} <b>${names[unit.type]}</b><br><small>${ownerTag(unit.owner)}</small></span><span><b>${unit.hp}/10</b><br><small>Exp ${unit.exp || 0}</small></span></div>`;
  }

  function regionTheme(theme) {
    const map = {
      city: 'Industrieregion',
      river: 'Flussraum',
      plains: 'Offenes Land',
      hills: 'Hügelland',
      capital: 'Hauptstadt',
      forest: 'Waldgebiet',
    };
    return map[theme] || theme;
  }

  window.FrontlineUI = {
    factionFlag,
    shortFaction,
    ownerTag,
    unitRow,
    regionTheme,
  };

  document.addEventListener('DOMContentLoaded', () => {
    if (window.FrontlineGame?.init) {
      window.FrontlineGame.init();
    }
  });
})();
