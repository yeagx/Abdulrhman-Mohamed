/* =============================================================
   play.js — the Clash Royale panel on the off-duty page.

   The YouTube panel is js/youtube.js, which owns its own feed
   race and fallback. Loads on play.html only.
   ============================================================= */
(function () {
  'use strict';

  const { $, esc } = window.SITE;

  function clash() {
    const u = $('#crUpdated');
    if (u) u.textContent = `updated ${CLASH.updated}`;

    const c = $('#clash');
    if (!c) return;
    c.innerHTML = `
      <div class="cr__hd">
        <b>${esc(CLASH.player.name)}</b>
        <span>${esc(CLASH.player.tag)}</span>
      </div>
      <dl class="cr__met">
        ${CLASH.metrics.map((m) => `<div><dt>${esc(m.label)}</dt><dd>${esc(m.value)}</dd></div>`).join('')}
      </dl>
      <div class="cr__deckhd">
        <b>${esc(CLASH.deck.name)}</b>
        <span>avg elixir ${CLASH.deck.avgElixir.toFixed(1)}</span>
      </div>
      <div class="cr__deck">
        ${CLASH.deck.cards.map((k) => `
          <div class="cr__c${k.fav ? ' fav' : ''}">
            <span class="e">${k.elixir}</span>
            <img src="${k.img}" alt="${esc(k.name)}" loading="lazy" decoding="async">
            <b>${esc(k.name)}</b>
          </div>`).join('')}
      </div>
      <p class="cr__note">${esc(CLASH.note)}</p>`;
  }

  /* =========================================================
     THE PAUSE SCREEN
     The arcade's half of the shutdown. The plant posts a notice;
     the arcade pauses the game, because that is what this room's
     material does when its player steps away. Before the date it
     announces the side quest with a countdown, during it the
     readout counts the time away. The panels under it stay live:
     a paused game still shows the board.
     ========================================================= */
  function pause() {
    const S = window.SITE.service;
    if (!S.phase || typeof SERVICE === 'undefined') return;

    const hd = $('.off__hd');
    const h1 = hd && hd.querySelector('h1');
    if (!h1) return;

    const away = S.phase === 'away';
    const C = away ? SERVICE.arcade.away : SERVICE.arcade.soon;
    const tail = away
      ? `<div class="pause__cont">${esc(C.cont)} <span>${esc(S.untilLabel ? `back ${S.untilLabel}` : 'return date TBC')}</span><i aria-hidden="true"></i></div>`
      : '';

    const el = document.createElement('div');
    el.className = `pause${away ? ' is-away' : ''}`;
    el.innerHTML = `
      <div class="pause__hd"><span>Player 1</span><span>${esc(away ? `since ${S.fromLabel}` : S.fromLabel)}</span></div>
      <div class="pause__big">${esc(C.big)}</div>
      <div class="pause__sub">${esc(C.sub)}</div>
      <div class="pause__ro"><span>${esc(C.ro)}</span><b class="num" id="pauseClk"></b></div>
      ${tail}`;
    hd.insertBefore(el, h1);

    const clk = $('#pauseClk');
    window.SITE.ticker(() => { clk.textContent = S.readout().replace(/^T[−+]/, ''); });
  }

  window.SITE.boot.push(clash, pause);
})();
