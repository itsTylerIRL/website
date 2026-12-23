/* Page scripts for index.html: the homepage is the Objects index, a catalog of every system page on the site
   with a live preview of the selected one. The tylerirl.com object (key 'home') is the default; it's this page,
   so instead of a preview it spotlights featured pages (FEATURED). The Host panel (#g-home) is static markup. */

// ---------- Catalog (edit here to add / update pages) ----------
// type: 'collection' | 'program' | 'tool' | 'feed' | 'page' | 'live' | 'external'
// live: a live connection (url: the profile); dossier: the Host dossier card it mirrors in the preview, and
// its row's status line comes from that card's script (js/presence.js, js/music.js, js/socials.js, js/index.js)
// workspace: true once the page is on the DEEPDISH workspace template (css/workspace.css)
// embed: the live preview frames the page in embed mode (js/embed.js): it's used in place at full size and
// its data-embed="side" panels show under Results (the page has to load js/embed.js first)
// page: an external object's own workspace page on this site (embed: true frames it in the preview); url, the
// OPEN button and the featured card still go to the external host
// icon: small icon from assets/object-icons/ (leave empty to show the name's initial)
// screen: the live preview pane's title while the object is showing (else 'Live Preview')
// tag: the Results subtitle when there's no live line for the object (js/live-rows.js); the path moves to its tooltip
// hidden: true keeps an entry archived here but out of results, search, navigation and counts.
// onHost: a live connection the Host panel already shows (its comms tile and dossier card), kept out of Results
// and the counts like a parent's projects; the NOW strip, the Signal Log and the command palette still open it.
// parent: a project listed on another object's page (DeepDish's directory) rather than in Results and the counts.
// unlisted: kept out of Results and the counts, but still found by search (the command palette) and opened by link.
// azimuth: an Urbit ID ('star' | 'planet'): listed in the rail's Azimuth IDs panel instead of Results (and its count),
// with the same live line; search, links, the idle tour and the featured cards still find it. Its header has a
// SHIP switch: on, the preview loads the ship itself (shipPath on its host, else Landscape behind its own +code
// login) in place of its relay page; remembered per ship in this browser (the idle tour always shows the relay).
// shipFull: the ship's screen has its own title and tray bars (%vantage), so in ship view it takes the whole main
// panel: the object header and the preview's title bar step aside and the SHIP switch moves to the top bar.
// explorer: true lists an Urbit ID in Results as well.
// It can still be opened by link (/#key), the command palette and the idle tour; while it's showing, its parent's
// row stays lit and the header offers a way back.
// Links: /#key selects an object, /#key/part also takes its page to a part of it (a card or section the page
// marks with data-anchor, or whatever the page's own #hash means: a gallery piece, a like, a docs section).
const OBJECTS = [
    { key: 'home', name: 'Tyler (in real life)', url: '/', type: 'page', workspace: true, icon: '/assets/object-icons/vip.webp', desc: 'home base: welcome to my personal website', tag: 'you are here · home base' },
    { key: 'likes', name: 'Things I Like', url: '/pages/likes.html', type: 'collection', workspace: true, embed: true, icon: '/assets/object-icons/likes-full.webp', desc: 'crypto, tech and fun, catalogued around a 3D icon cloud', screen: 'Signal Cloud', tag: 'a spinning cloud of good taste' },
    { key: 'deepdish', name: 'DeepDish', url: '/pages/deepdish.html', type: 'program', workspace: true, embed: true, icon: '/assets/object-icons/deepdish-rack.webp', desc: 'the homelab: a custom-built machine and what\'s built on it, OCS, TOP, RADactedBot and RadGotchi, five games (the cancel is coming, the network is growing, DigiFlip, Jet and Middle Management) and the Urbit apps %vantage, %shortwave, %sextant, %drift, %chibi and %iron', screen: 'Rack Directory', tag: 'the homelab' },
    { key: 'gallery', name: 'NFT Gallery', url: '/pages/gallery.html', type: 'collection', workspace: true, embed: true, icon: '/assets/object-icons/oh-ive-seen.webp', desc: 'non fungible tylers: PFPs, schizoposters and remilia pieces with a zoomable viewer', screen: 'Vault Viewer', tag: 'pfps, schizoposters + remilia · zoom in close' },
    { key: 'cancel', name: 'the cancel is coming', url: 'https://cancel.tylerirl.com', page: '/pages/cancel.html', embed: true, type: 'external', icon: '/assets/object-icons/cancel.webp', desc: 'neochibi roguelite autobattler, with its companion idle clicker the network is growing: crowns, hall of fame, runs and both games\' leaderboards', screen: 'Crown Uplink', tag: 'neochibi roguelite · fight for the crown' },
    { key: 'network', hidden: true, name: 'the network is growing', url: 'https://clicker.tylerirl.com', type: 'external', icon: '/assets/object-icons/network.webp', desc: 'neochibi idle clicker, sibling to the cancel is coming', screen: 'Clicker Uplink', tag: 'click, grow, repeat · it never stops growing' }, // now a section of the cancel's page
    { key: 'kol', name: 'Kingdom of Loathing', url: '/pages/kol.html', type: 'collection', workspace: true, embed: true, icon: '/assets/object-icons/kol.webp', desc: 'TylerIRL in the Kingdom: live moons and calendar, display case with mall prices and what\'s new in KoLmafia', screen: 'Kingdom Uplink', tag: 'radbro of the kingdom since 2005' },
    { key: 'rocketry', name: 'Missile Program', url: '/pages/rocketry.html', type: 'program', workspace: true, embed: true, icon: '/assets/object-icons/rocketry.webp', desc: 'high power rocketry: vehicle builds, milestones, flight footage and launch status', screen: 'Range Control', tag: 'builds, burns + flight footage · go for launch' },
    { key: 'jet', name: 'Jet', url: '/pages/jet.html', type: 'program', workspace: true, embed: true, icon: '/assets/object-icons/jet.webp', desc: 'sprite-stacked pixel-art fighter jet over procedural islands: dogfights with cannon and lock-on missiles, ejections, a training flight, three cameras and live flight data', screen: 'Flight Deck', tag: 'point to steer · right-click to fire · M for missiles' },
    { key: 'ocs', parent: 'deepdish', name: 'DeepDish OCS', url: '/pages/deepdish_ocs.html', type: 'program', workspace: true, embed: true, icon: '/assets/object-icons/ocs-sentinel.webp', desc: 'optical control system: a face-tracking animated eye for the Gakken Worldeye, with technical docs', screen: 'Optic Feed', tag: 'a robot eye that watches you back' },
    { key: 'ocs-demo', hidden: true, name: 'OCS Web UI Demo', url: '/pages/OCS-web-ui-demo.html', type: 'program', icon: '/assets/object-icons/ocs-demo.webp', desc: 'interactive demo of the DeepDish OCS web interface' },
    { key: 'top', parent: 'deepdish', name: 'DeepDish TOP', url: '/pages/deepdish_top.html', type: 'program', workspace: true, embed: true, icon: '/assets/object-icons/top.webp', desc: 'terminal operations panel: host and cluster monitoring, Docker, OCS and a technical reference', screen: 'Ops Console', tag: 'host + cluster telemetry · all systems nominal' },
    { key: 'sin', parent: 'deepdish', name: 'RADactedBot', url: '/pages/deepdish_sin.html', type: 'program', workspace: true, embed: true, icon: '/assets/object-icons/sin-defcon4.webp', desc: 'Discord and Telegram bot: economy, games, relays, LLM agents and moderation', screen: 'Bot Intel', tag: 'economy, games + llm agents · discord / telegram' },
    { key: 'radgotchi', name: 'RadGotchi', url: '/pages/deepdish_rg.html', type: 'program', workspace: true, embed: true, icon: '/assets/object-icons/radgotchi-shades.webp', desc: 'desktop + web pixel-art companion: system telemetry, local-AI chat with tools, XP and a LAN mesh, with technical docs', screen: 'Companion Link', tag: 'a pixel radbro that lives on your desktop' },
    { key: 'grep', hidden: true, name: 'grep dojo', url: '/pages/grep.html', type: 'tool', icon: '/assets/object-icons/grep.webp', desc: 'master grep through interactive terminal challenges' },
    { key: 'studio', unlisted: true, name: 'Studio', url: '/pages/studio.html', type: 'program', workspace: true, embed: true, icon: '', desc: 'a mini DAW in the browser: two synths, an eight-voice drum machine, four patterns per track and a looping 16-bar arrangement, with a mixer, keyboard recording and WAV export', screen: 'Mix Console', tag: 'synths, drums + loops · press space' },
    { key: 'memes', name: 'Meme Generator', url: '/pages/memes.html', type: 'tool', workspace: true, embed: true, icon: '/assets/object-icons/memes.webp', desc: 'paste any image, add impact text, bulge it and deep fry it, then save it at full resolution', screen: 'Meme Lab', tag: 'top text · bottom text · deep fried' },
    { key: 'digiflip', name: 'DigiFlip', url: '/pages/digimon.html', type: 'tool', workspace: true, embed: true, icon: '/assets/object-icons/digiflip.webp', desc: 'digimon ver.20th virtual pet for the flipper zero, in your browser', screen: 'Device Bay', tag: 'digimon v20th for the flipper zero · now in wasm' },
    { key: 'timer', unlisted: true, name: 'speedcube timer', url: '/pages/timer.html', type: 'tool', workspace: true, embed: true, icon: '/assets/object-icons/timer.webp', desc: 'minimal speedcube timer with session stats saved in your browser', screen: 'Solve Station', tag: 'hold space · release · solve' },
    { key: 'markets', unlisted: true, name: 'Neochibi Markets', url: '/pages/markets.html', type: 'tool', workspace: true, embed: true, icon: '/assets/object-icons/markets.webp', desc: 'live floor, volume and price trends for the neochibi collections, plus the CULT chart', screen: 'Market Terminal', tag: 'neochibi floors, volume + the CULT chart' },
    // The coin feeds: unlisted, as the home page's Assets monitor (js/assets-monitor.js) is their way in
    { key: 'btc', unlisted: true, name: 'Bitcoin', url: '/pages/btc.html', type: 'feed', workspace: true, embed: true, icon: '/assets/object-icons/btc.svg', desc: 'live BTC-USD price feed: interactive candles from 1m to 1D, volume, moving averages, a live trade tape and market data', screen: 'Price Terminal', tag: 'btc-usd · live candles + trade tape' },
    { key: 'eth', unlisted: true, name: 'Ethereum', url: '/pages/eth.html', type: 'feed', workspace: true, embed: true, icon: '/assets/object-icons/eth.svg', desc: 'live ETH-USD price feed: interactive candles from 1m to 1D, volume, moving averages, a live trade tape and market data', screen: 'Price Terminal', tag: 'eth-usd · live candles + trade tape' },
    { key: 'link', unlisted: true, name: 'Chainlink', url: '/pages/link.html', type: 'feed', workspace: true, embed: true, icon: '/assets/object-icons/link.svg', desc: 'live LINK-USD price feed: interactive candles from 1m to 1D, volume, moving averages, a live trade tape and market data', screen: 'Price Terminal', tag: 'link-usd · live candles + trade tape' },
    { key: 'cornhub', hidden: true, name: 'CornHub', url: '/pages/cornhub.html', type: 'page', icon: '/assets/object-icons/cornhub.webp', desc: 'cornhub intl inc. - yet another shitcoin' },
    { key: 'live-discord', onHost: true, name: 'Discord', url: 'https://discordapp.com/users/367487663990898689', type: 'live', dossier: 'discord', icon: '/assets/object-icons/live-discord.svg', desc: 'live status: online, idle or gaming, custom status, and when last seen', screen: 'Comms Channel', tag: 'dm open · say hi' },
    { key: 'live-music', onHost: true, name: 'TIDAL', url: 'https://www.last.fm/user/tylerIRL', type: 'live', dossier: 'music', icon: '/assets/object-icons/live-tidal.svg', desc: 'now playing, or the last track played, by way of Last.fm scrobbles', screen: 'Audio Feed', tag: 'what\'s in the headphones' },
    { key: 'live-steam', onHost: true, name: 'Steam', url: 'https://steamcommunity.com/id/11111x11111', type: 'live', dossier: 'steam', icon: '/assets/object-icons/live-steam.svg', desc: 'online or in-game, and recently played games with hours', screen: 'Game Feed', tag: 'what\'s on the second monitor' },
    { key: 'live-soundcloud', onHost: true, name: 'SoundCloud', url: 'https://soundcloud.com/itstylerirl', type: 'live', dossier: 'soundcloud', icon: '/assets/object-icons/live-soundcloud.svg', desc: 'the latest upload, with followers, likes and tracks', screen: 'Upload Feed', tag: 'mixes, originals + collabs' },
    { key: 'live-x', onHost: true, name: 'X', url: 'https://x.com/itsTylerIRL', type: 'live', dossier: 'x', icon: '/assets/object-icons/live-x.svg', desc: 'the latest post, with followers and post counts', screen: 'Broadcast Feed', tag: 'posting through it' },
    { key: 'live-github', onHost: true, name: 'GitHub', url: 'https://github.com/itstylerirl', type: 'live', dossier: 'github', icon: '/assets/object-icons/live-github.svg', desc: 'a year of contributions, with streaks and active days', screen: 'Commit Feed', tag: 'commits, streaks + green squares' },
    { key: 'live-reminet', onHost: true, name: 'RemiNET', url: 'https://remilia.net/~tyler', type: 'live', dossier: 'reminet', icon: '/assets/remilianet-symbol.svg', desc: 'social credit, frens, views, beetles and pokes on remilia.net', screen: 'Credit Feed', tag: 'social credit, frens + beetles' },
    { key: 'nosfyl', azimuth: 'star', explorer: true, name: '~nosfyl', url: 'https://nosfyl.tylerirl.com', page: '/pages/nosfyl.html', embed: true, type: 'external', icon: '/assets/object-icons/nosfyl.webp', desc: 'urbit star', screen: 'Star Relay', tag: 'urbit star · the galaxy\'s middle child' },
    { key: 'raddem', azimuth: 'planet', name: '~raddem-tidwyt', url: 'https://urbit.tylerirl.com', shipPath: '/', shipFull: true, page: '/pages/raddem.html', embed: true, type: 'external', icon: '/assets/object-icons/raddem.webp', desc: 'urbit planet', screen: 'Planet Relay', tag: 'urbit planet · home ship' },
    { key: 'guest-book', name: 'Guest Book', url: '/pages/guest-book.html', type: 'page', workspace: true, embed: true, icon: '/assets/object-icons/guest-book.webp', desc: 'leave a message and connect via urbit', screen: 'Comms Relay', tag: 'sign the book · uplink via urbit' }
];

// ---------- Featured pages (shown while tylerirl.com is selected; edit here to change the spotlight) ----------
// key: an OBJECTS key (name, link and description come from there); art: image (round: ringed circle);
// sprites: [frame names, ms per frame] plays RadGotchi sprites from assets/rg/sprites/ instead of art;
// badge: art is a KoL avatar (black ink on white), cropped to the character, tinted and refreshed hourly;
// accent: r,g,b; cta: button label; blurb: the card's short subtext (the full desc stays in the header)
// info: the card selects the object here (its info view, which links out) instead of opening it
// live: the card's subtext shows the object's live telemetry (js/live-rows.js) once it lands, else the blurb
const FEATURED = [
    { key: 'cancel', art: '/assets/featured/cancel.webp', accent: '255,222,23', cta: 'INFO', info: true, blurb: 'roguelite autobattler' },
    { key: 'deepdish', art: '/assets/featured/deepdish.webp', accent: '255,85,85', cta: 'INFO', info: true, blurb: 'the homelab' },
    { key: 'raddem', art: '/assets/featured/raddem.webp', round: true, accent: '98,160,255', cta: 'INFO', info: true, live: true, blurb: 'urbit planet' },
    { key: 'kol', art: 'https://sigs.kingdomofloathing.com/player_571951/mode_avatar/playerfeed_571951.gif', badge: true, accent: '139,233,253', cta: 'INFO', info: true, blurb: 'it\'s not even funny' },
    { key: 'nosfyl', art: '/assets/featured/nosfyl.webp', round: true, accent: '189,147,249', cta: 'INFO', info: true, live: true, blurb: 'urbit star' },
    { key: 'guest-book', art: '/assets/featured/guest-book.webp', round: true, accent: '80,250,123', cta: 'SIGN', info: true, blurb: 'leave a message' }
];

// ---------- Workspace ----------
(function() {
    const header = document.getElementById('g-objhead');
    if (!header) return;

    const TYPES = {
        collection: { name: 'Collection', tone: 'blue' },
        program: { name: 'Program', tone: 'green' },
        tool: { name: 'Tool', tone: 'orange' },
        feed: { name: 'Feed', tone: 'cyan' },
        page: { name: 'Page', tone: 'muted' },
        live: { name: 'Live', tone: 'cyan' },
        external: { name: 'External', tone: 'red' }
    };
    const typeName = (t) => (TYPES[t] || {}).name || t;
    const toneOf = (t) => (TYPES[t] || {}).tone || 'muted';
    const HOME = 'home'; // this page: shows the hero instead of a live preview
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    // Virtual viewport the live preview renders pages at before scaling down: always VIEW_W wide, and as
    // tall as the panel's shape makes it (scalePreview), so the page fills the panel edge to edge
    const VIEW_W = 1440;
    let viewH = 900;

    const els = {
        activity: document.getElementById('g-activity'),
        results: document.getElementById('g-results'),
        resultsMeta: document.getElementById('g-results-meta'),
        azimuth: document.getElementById('g-azimuth'),
        azimuthMeta: document.getElementById('g-azimuth-meta'),
        search: document.getElementById('g-search'),
        crumb: document.getElementById('g-crumb'),
        crumbType: document.getElementById('g-crumb-type'),
        preview: document.getElementById('g-preview'),
        shipExit: document.getElementById('g-ship-exit'), // the SHIP switch in the top bar (OBJECTS shipFull)
        shipFs: document.getElementById('g-ship-fs'), // and its FULL SCREEN button (hidden where the browser can't)
        previewTitle: document.getElementById('g-preview-title'),
        featured: document.getElementById('g-featured'),
        screen: document.getElementById('g-preview-screen'),
        previewMeta: document.getElementById('g-preview-meta'),
        keys: document.getElementById('g-keys'),
        // Where an embedded page's column panels go: its side column under Results, its left column (rail)
        // between the explorer and Recently Viewed
        embedSlots: { side: document.getElementById('g-embed-side'), rail: document.getElementById('g-embed-rail') },
        dock: document.getElementById('g-dock'),
        statusObjects: document.getElementById('g-status-objects'),
        clock: document.getElementById('g-clock')
    };

    const objects = OBJECTS.map((o, i) => {
        // Live connections open their profile on another site, like external hosts
        const external = o.type === 'external' || o.type === 'live';
        let host = 'tylerirl.com';
        try { host = new URL(o.url, location.href).host.replace(/^www\./, '') || host; } catch (_) {}
        return {
            ...o,
            id: 'OBJ-' + String(i + 1).padStart(4, '0'),
            external,
            host: external ? host : 'tylerirl.com',
            format: o.type === 'live' ? 'live' : external ? 'external' : (o.workspace ? 'workspace' : 'legacy')
        };
    }).filter((o) => !o.hidden);
    const types = Object.keys(TYPES).filter((t) => objects.some((o) => o.type === t && !o.parent && !o.onHost && !o.unlisted));

    let current = null;
    // Recently viewed, newest first: [{ o, t }] with t in ms. Kept in localStorage so it survives
    // leaving the page (opening an object, reloads, coming back later).
    const HISTORY_KEY = 'tirl_objects_viewed';
    const HISTORY_MAX = 12;
    const viewed = [];
    try {
        (JSON.parse(localStorage.getItem(HISTORY_KEY)) || []).forEach(({ key, t }) => {
            const o = objects.find((x) => x.key === key);
            if (o && !viewed.some((h) => h.o === o)) viewed.push({ o, t: Number(t) || Date.now() });
        });
        viewed.length = Math.min(viewed.length, HISTORY_MAX);
    } catch (_) {}

    const listed = objects.filter((o) => !o.parent && !o.onHost && !o.unlisted && (!o.azimuth || o.explorer));
    const ships = objects.filter((o) => o.azimuth); // the Azimuth IDs panel
    const visible = () => listed; // the Object Explorer lists everything listed (it once had a filter by type)
    const parentOf = (o) => o && o.parent ? objects.find((x) => x.key === o.parent) : null;
    const rowOf = (o) => parentOf(o) || o; // the Results row that stands for it
    const iconHtml = (o, cls) => o.icon
        ? `<img class="${cls}" src="${esc(o.icon)}" alt="" loading="lazy" decoding="async">`
        : `<span class="${cls} g-noimg">${esc(o.name.charAt(0).toUpperCase())}</span>`;

    // ---------- Object Explorer (the list of objects; #g-results, called Results in the comments here) ----------
    // Live telemetry per row (set by js/live-rows.js through window.ObjectsLive): key -> { text, tone }.
    // A live row shows it under the name in place of its tag (OBJECTS tag), else the path; the path is always the tooltip.
    // Rows with a live source say "acquiring signal" until it answers (or for 10 s, then fall back to the
    // tag), and their first line decodes in (js/arrive.js)
    const live = {};
    // Lines whose words changed (not just their numbers ticking: a countdown, an uptime): key -> when. Ambient
    // mode's tour visits these first (tourNext)
    const fresh = new Map();
    const freshHash = new Map(); // and where in the page the news is (a part to open it at)
    const gist = (t) => String(t || '').replace(/[\d.,:]+/g, '#').replace(/\s+/g, ' ').trim();
    const LIVE_KEYS = new Set(['home', 'likes', 'kol', 'cancel', 'radgotchi', 'digiflip', 'timer', 'studio', 'nosfyl', 'raddem', 'deepdish', 'gallery', 'rocketry', 'markets',
        ...objects.filter((o) => o.type === 'live').map((o) => o.key)]);
    const waiting = new Set(LIVE_KEYS);
    setTimeout(() => {
        const late = [...waiting];
        waiting.clear();
        late.forEach((key) => window.ObjectsLive(key, null));
    }, 10000);
    const pathOf = (o) => (o.external ? o.host : o.url);
    const descHtml = (o) => live[o.key]
        ? `<i class="g-live-dot tone-${esc(live[o.key].tone || 'green')}"></i><span class="g-live-text">${esc(live[o.key].text)}</span>`
        : waiting.has(o.key) ? '<span class="g-acquire">acquiring signal&hellip;</span>' : esc(o.tag || pathOf(o));
    // Each line is also announced as 'tirl:live' (the home object's NOW strip, js/now.js; the Signal Log,
    // js/signals.js; the boot screen in index.html)
    window.ObjectsLive = (key, text, tone) => {
        const was = live[key] && live[key].text;
        if (was && text && gist(was) !== gist(text)) fresh.set(key, Date.now());
        if (text) live[key] = { text, tone }; else delete live[key];
        const first = !!text && waiting.delete(key);
        window.dispatchEvent(new CustomEvent('tirl:live', { detail: { key, text: text || null, tone } }));
        const desc = els.results.querySelector(`.g-res[data-key="${CSS.escape(key)}"] .g-res-desc`);
        const o = objects.find((x) => x.key === key);
        if (o && o.azimuth) renderAzimuth(first ? key : null);
        if (!desc || !o) return;
        desc.classList.toggle('is-live', !!live[key]);
        desc.innerHTML = descHtml(o);
        if (first) window.tirlArrive?.arrive(desc.querySelector('.g-live-text'));
        const featDesc = els.featured.querySelector(`.g-feat[data-live="${CSS.escape(key)}"] .g-feat-desc`);
        if (featDesc) featDesc.innerHTML = featDescHtml(FEATURED.find((f) => f.key === key), o);
    };
    const featDescHtml = (f, o) => f.live && live[o.key]
        ? `<i class="g-live-dot tone-${esc(live[o.key].tone || 'green')}"></i>${esc(live[o.key].text)}`
        : esc(f.blurb || o.desc);
    function renderResults() {
        const list = visible();
        els.resultsMeta.textContent = `${list.length} object${list.length === 1 ? '' : 's'}`;
        els.results.innerHTML = list.length ? list.map((o) => `<li><button type="button" class="g-res" data-key="${o.key}" aria-current="${o === rowOf(current)}">
                ${iconHtml(o, 'g-res-icon')}
                <span class="g-res-text"><span class="g-res-title">${esc(o.name)}</span>
                    <span class="g-res-desc${live[o.key] ? ' is-live' : ''}" title="${esc(pathOf(o))}">${descHtml(o)}</span></span>
                <i class="g-dot tone-${toneOf(o.type)}" title="${esc(typeName(o.type))}"></i>
            </button></li>`).join('')
            : '<li class="g-no-results">No matching objects</li>';
    }
    els.results.addEventListener('click', (e) => {
        const b = e.target.closest('.g-res');
        if (b) select(objects.find((o) => o.key === b.dataset.key));
    });

    // ---------- Azimuth IDs (the rail panel under User Login): the Urbit ships, with their live line ----------
    function renderAzimuth(arrived) {
        if (!els.azimuth) return;
        const up = ships.filter((o) => live[o.key] && live[o.key].tone === 'green').length;
        els.azimuthMeta.textContent = ships.some((o) => live[o.key]) ? `${up}/${ships.length} ONLINE` : `${ships.length} ID${ships.length === 1 ? '' : 'S'}`;
        els.azimuth.innerHTML = ships.map((o) => `<li><button type="button" class="g-res" data-key="${o.key}" aria-current="${current === o}">
                ${iconHtml(o, 'g-res-icon')}
                <span class="g-res-text"><span class="g-res-title">${esc(o.name)}</span>
                    <span class="g-res-desc${live[o.key] ? ' is-live' : ''}" title="${esc(o.host || pathOf(o))}">${descHtml(o)}</span></span>
                <span class="g-az-rank">${esc(o.azimuth)}</span>
            </button></li>`).join('');
        if (arrived) window.tirlArrive?.arrive(els.azimuth.querySelector(`[data-key="${CSS.escape(arrived)}"] .g-live-text`));
    }
    els.azimuth?.addEventListener('click', (e) => {
        const b = e.target.closest('.g-res');
        if (b) select(objects.find((o) => o.key === b.dataset.key));
    });

    function refresh() {
        renderResults();
        renderAzimuth();
        updateStatus();
        if (current) renderHeader(current);
    }

    // ---------- Object header ----------
    const openAttrs = (o) => o.external ? ' target="_blank" rel="noopener"' : '';
    // Framed live in the preview: an embed page here, or an external object's own page here (OBJECTS page)
    const embeds = (o) => !!o.embed && (!o.external || !!o.page);
    // Azimuth IDs: the ship itself in the preview instead of its relay page (the SHIP switch in the header)
    const SHIP_KEY = 'tirl_ship_view';
    const shipView = new Set();
    try { (JSON.parse(localStorage.getItem(SHIP_KEY)) || []).forEach((k) => shipView.add(k)); } catch (_) {}
    const shipOn = (o) => !!o.azimuth && shipView.has(o.key) && !ambient;
    const shipUrl = (o) => o.url.replace(/\/$/, '') + (o.shipPath || '/apps/landscape/');
    function setShip(o, on) {
        if (on) shipView.add(o.key); else shipView.delete(o.key);
        try { localStorage.setItem(SHIP_KEY, JSON.stringify([...shipView])); } catch (_) {}
        renderHeader(o);
        renderPreview(o);
        // The switch may have moved between the header and the top bar: keep the keyboard on it
        (els.shipExit && !els.shipExit.hidden ? els.shipExit : header.querySelector('[data-ship]'))?.focus({ preventScroll: true });
    }
    // Full screen: the same frame, so the ship keeps its session and open windows; the browser's own Esc leaves it
    // (this page never sees the keys while the ship has the keyboard)
    els.shipFs?.addEventListener('click', async () => {
        try { await els.preview.requestFullscreen(); embedEl?.focus(); } catch (_) {}
    });
    els.shipExit?.addEventListener('click', () => { if (current) setShip(current, false); });
    function renderHeader(o) {
        const list = visible();
        const parent = parentOf(o);
        const idx = list.indexOf(rowOf(o));
        const tone = toneOf(o.type);
        const formatLabel = { workspace: 'DEEPDISH WORKSPACE', legacy: 'LEGACY TEMPLATE', live: 'LIVE CONNECTION', external: 'EXTERNAL HOST' }[o.format];
        const info = `<p class="g-summary">${esc(o.desc)}</p>
            <div class="g-objmeta">
                <span>PATH</span><b>${esc(o.url)}</b>
                <span>FORMAT</span><b class="tone-${o.format === 'workspace' ? 'green' : o.format === 'legacy' ? 'orange' : o.format === 'live' ? 'cyan' : 'red'} g-format">${formatLabel}</b>
                <span>HOST</span><b>${esc(o.host)}</b>
            </div>`;
        header.innerHTML = `<div class="g-objrow">
                <div class="g-objicon g-objicon-img">${iconHtml(o, 'g-objimg')}</div>
                <div class="g-objtitle">
                    <div class="g-objtype">OBJECT &middot; ${esc(typeName(o.type).toUpperCase())} &middot; ${o.id}${parent ? ` &middot; <span class="g-objparent">IN ${esc(parent.name.toUpperCase())}</span>` : ''}</div>
                    <h1>${esc(o.name)}</h1>
                </div>
                <span class="g-chip tone-${tone}"><i class="g-dot tone-${tone}"></i>${esc(typeName(o.type))}</span>
                ${o.azimuth ? `<button type="button" class="g-ship-switch" role="switch" aria-checked="${shipView.has(o.key)}" data-ship
                    title="${shipView.has(o.key) ? 'Showing the ship: switch back to its relay page' : `Load ${esc(o.name)} itself here (you log in with its +code)`}"><i aria-hidden="true"></i>SHIP</button>` : ''}
                <div class="g-objnav">
                    ${swipeHint() ? '<span class="g-swipe-hint" aria-hidden="true">&lsaquo; swipe &rsaquo;</span>' : ''}
                    ${parent ? `<button type="button" class="g-btn g-up" data-up="${esc(parent.key)}" title="Back to ${esc(parent.name)}">&#8624; ${esc(parent.name.toUpperCase())}</button>` : ''}
                    <button type="button" class="g-btn" data-step="-1" aria-label="Previous object" ${list.length < 2 ? 'disabled' : ''}>&lsaquo;</button>
                    <span>${idx === -1 ? '&ndash;' : idx + 1} / ${list.length}</span>
                    <button type="button" class="g-btn" data-step="1" aria-label="Next object" ${list.length < 2 ? 'disabled' : ''}>&rsaquo;</button>
                    ${o.key === HOME ? '' : `<a class="g-btn g-visit" href="${esc(o.url)}"${openAttrs(o)}>OPEN &nearr;</a>`}
                </div>
            </div>
            ${o.key === HOME ? `${info}
            <div class="g-now" id="g-now"></div>` : info}`;
        header.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => step(+b.dataset.step)));
        header.querySelector('[data-up]')?.addEventListener('click', (e) => select(objectByKey(e.currentTarget.dataset.up), { dir: -1 }));
        header.querySelector('[data-ship]')?.addEventListener('click', () => setShip(o, !shipView.has(o.key)));
        // Home: the greeting and what changed since your last visit (js/now.js). Your stats from the games are in
        // the rail's User Login panel (js/player.js).
        if (o.key === HOME) window.TirlNow?.mount(header.querySelector('#g-now'));
    }

    // ---------- Live preview ----------
    // Internal pages render in a scaled-down iframe (VIEW_W x viewH virtual viewport); external hosts
    // may refuse to be framed, so they get a "preview disabled" screen. Objects in NATIVE draw their own
    // readable preview instead (the live connections' cards). Embed pages (OBJECTS embed: true, including external
    // objects with a page of their own here)
    // load unscaled and live, and hand their column panels over (mountPanels). Loading waits a beat so
    // arrowing through the list doesn't spin up every page.
    const NATIVE = {};
    // Live connections preview their Host dossier card, enlarged and kept in step with it
    objects.filter((o) => o.type === 'live').forEach((o) => {
        NATIVE[o.key] = { title: 'Live Connection', renderer: () => ({ render: (screen, meta) => mirrorCard(o, screen, meta) }) };
    });
    // A copy of the dossier card that follows it: small changes (a ticking clock, a progress bar) are applied to
    // the matching node in the copy, so images and animations aren't restarted; a full redraw of the card is
    // copied whole, reusing the copy's images that are still there. Returns the cleanup.
    function mirrorCard(o, screen, meta) {
        const src = document.querySelector(`#g-dossier [data-slide="${o.dossier}"]`);
        screen.innerHTML = `<div class="g-live-mirror">
                <div class="g-live-mirror-card"></div>
                <a class="g-btn g-visit" href="${esc(o.url)}" target="_blank" rel="noopener">OPEN ${esc(o.host)} &nearr;</a>
            </div>`;
        const slot = screen.querySelector('.g-live-mirror-card');
        meta.textContent = 'LIVE · FROM THE HOST DOSSIER';
        let copy = null;
        function full() {
            if (!src || src.hidden) {
                copy = null;
                slot.innerHTML = '<div class="g-preview-wait">WAITING FOR SIGNAL&hellip;</div>';
                return;
            }
            const keep = new Map([...slot.querySelectorAll('img')].map((img) => [img.src, img]));
            copy = src.cloneNode(true);
            copy.removeAttribute('id');
            copy.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
            copy.querySelectorAll('img').forEach((img) => {
                const old = keep.get(img.src);
                if (old) { img.replaceWith(old); keep.delete(img.src); }
            });
            slot.replaceChildren(copy);
        }
        const pathTo = (node) => {
            const path = [];
            while (node && node !== src) {
                if (!node.parentNode) return null;
                path.unshift(Array.prototype.indexOf.call(node.parentNode.childNodes, node));
                node = node.parentNode;
            }
            return node === src ? path : null;
        };
        const twinOf = (node) => {
            const path = pathTo(node);
            return path && copy && path.reduce((n, i) => n && n.childNodes[i], copy);
        };
        const watch = new MutationObserver((list) => {
            for (const m of list) {
                if (!copy || (m.target === src && m.type === 'childList') || (m.target === src && m.attributeName === 'hidden')) return full();
                const twin = twinOf(m.target);
                if (!twin) return full();
                if (m.type === 'characterData') twin.data = m.target.data;
                else if (m.type === 'childList') twin.replaceChildren(...[...m.target.childNodes].map((n) => n.cloneNode(true)));
                else if (m.attributeName !== 'id') {
                    const v = m.target.getAttribute(m.attributeName);
                    if (v === null) twin.removeAttribute(m.attributeName); else twin.setAttribute(m.attributeName, v);
                }
            }
        });
        if (src) watch.observe(src, { subtree: true, childList: true, characterData: true, attributes: true });
        full();
        return () => watch.disconnect();
    }
    let previewTimer = null;
    let clearNativePreview = null;
    let deepHash = null;
    // The embedded page showing, once framed (js/embed.js reports through TirlEmbedHost with its window), and
    // its latest status line
    let embedEl = null;
    let embedStatus = '';
    // Channel change (css/objects.css): static while the next object connects, then the screen switches on
    function tune() {
        els.preview.classList.remove('is-on');
        els.preview.classList.add('is-tuning');
    }
    function tuned() {
        els.preview.classList.remove('is-tuning', 'is-on');
        void els.preview.offsetWidth; // restart the switch-on
        els.preview.classList.add('is-on');
    }
    els.preview.addEventListener('animationend', (e) => { if (e.target === els.screen) els.preview.classList.remove('is-on'); });
    function scalePreview() {
        if (els.screen.classList.contains('is-native') || els.screen.classList.contains('is-embed')) return 1;
        const r = els.preview.getBoundingClientRect();
        const k = Math.max(0.05, r.width / VIEW_W);
        viewH = Math.max(1, Math.round(r.height / k));
        els.screen.style.height = `${viewH}px`;
        els.screen.style.setProperty('--view-h', `${viewH}px`);
        els.screen.style.transform = `translate(-50%, -50%) scale(${k})`;
        return k;
    }
    function renderPreview(o) {
        clearTimeout(previewTimer);
        if (clearNativePreview) { clearNativePreview(); clearNativePreview = null; }
        const native = NATIVE[o.key]?.renderer() ? NATIVE[o.key] : null;
        const nativeClasses = ['is-native', ...Object.keys(NATIVE).map((k) => 'is-' + k)];
        els.preview.classList.remove(...nativeClasses, 'is-embed');
        els.screen.classList.remove(...nativeClasses, 'is-embed', 'ready');
        if (native) els.preview.classList.add('is-native', 'is-' + o.key);
        leavePanels(o);
        embedEl = null;
        embedStatus = '';
        keys();
        tune();
        const ship = shipOn(o);
        const embed = ship || embeds(o);
        els.preview.classList.toggle('is-ship', ship);
        const full = ship && !!o.shipFull;
        document.getElementById('gotham').classList.toggle('is-ship-full', full);
        if (els.shipExit) els.shipExit.hidden = !full;
        if (els.shipFs) els.shipFs.hidden = !full || !document.fullscreenEnabled;
        if (!ship && document.fullscreenElement === els.preview) document.exitFullscreen();
        if (embed) {
            els.preview.classList.add('is-embed');
            els.screen.classList.add('is-embed');
            els.screen.style.transform = '';
            els.screen.style.height = '';
        }
        // tylerirl.com is this page (framing it would recurse): spotlight what's new instead
        const home = o.key === HOME;
        els.preview.hidden = home;
        els.featured.hidden = !home;
        // Each object names its screen; the name decodes in on the switch (js/arrive.js)
        const title = home ? 'Featured' : ship ? `${o.name} · Landscape` : o.screen || native?.title || 'Live Preview';
        if (els.previewTitle.textContent !== title) {
            els.previewTitle.textContent = title;
            window.tirlArrive?.arrive(els.previewTitle);
        }
        if (home) {
            els.preview.classList.remove('is-tuning');
            els.screen.replaceChildren(); // unload the last framed page
            renderFeatured();
            return;
        }
        if (native) {
            els.screen.classList.remove('offline');
            els.screen.classList.add('is-native', 'is-' + o.key);
            els.screen.style.transform = '';
            els.screen.style.height = '';
            clearNativePreview = native.renderer().render(els.screen, els.previewMeta, o.url);
            tuned();
            return;
        }
        if (o.external && !embed) {
            els.screen.classList.add('offline');
            els.screen.innerHTML = `<div class="g-preview-off">
                    ${iconHtml(o, 'g-preview-off-icon')}
                    <strong>[ EXTERNAL HOST &middot; PREVIEW DISABLED ]</strong>
                    <span>${esc(o.host)} is served outside tylerirl.com &mdash; open it to connect</span>
                    <a class="g-btn g-visit" href="${esc(o.url)}"${openAttrs(o)}>OPEN ${esc(o.host)} &nearr;</a>
                </div>`;
            els.previewMeta.textContent = 'EXTERNAL · NOT FRAMED';
            scalePreview();
            tuned();
            return;
        }
        els.screen.classList.remove('offline');
        els.screen.innerHTML = '<div class="g-preview-wait">ESTABLISHING LINK&hellip;</div>';
        els.previewMeta.textContent = 'CONNECTING…';
        const k = scalePreview();
        previewTimer = setTimeout(() => {
            if (current !== o) return;
            const frame = document.createElement('iframe');
            frame.src = ship ? shipUrl(o) : embed ? `${o.page || o.url}?embed${deepHash ? '#' + encodeURIComponent(deepHash) : ''}` : o.url;
            frame.title = ship ? `${o.name} (Landscape)` : `${o.name} preview`;
            if (ship) {
                // The ship's own pages, from its own host: its login cookie is same-site with tylerirl.com, so a
                // session from another tab carries over. Nothing is handed over to the columns (it has no TirlEmbed).
                frame.allow = 'clipboard-write; fullscreen';
                embedStatus = `SHIP · ${o.host.toUpperCase()}`;
            }
            if (embed) {
                embedFrame(o, frame);
                els.screen.replaceChildren(frame);
                embedEl = frame;
                return;
            }
            frame.tabIndex = -1;
            frame.setAttribute('aria-hidden', 'true');
            frame.addEventListener('load', () => {
                if (current !== o) return;
                els.screen.classList.add('ready');
                els.previewMeta.textContent = `LIVE · ${VIEW_W}×${viewH} @ ${Math.round(k * 100)}%`;
                tuned();
            });
            // The preview is look-only: a click anywhere opens the real page
            const open = document.createElement('a');
            open.className = 'g-preview-open';
            open.href = o.url;
            open.setAttribute('aria-label', `Open ${o.name}`);
            open.innerHTML = '<span>OPEN &nearr;</span>';
            els.screen.replaceChildren(frame, open);
        }, 280);
    }
    // An embedded page is live: no click-through cover, it can take the keyboard, and once it has loaded its
    // side panels move under Results. This page's cursor stands aside over it while the page draws its own.
    function embedFrame(o, frame) {
        let mounted = false;
        let uncover = () => {};
        const cursor = document.querySelector('.custom-cursor');
        const showCursor = (on) => { if (cursor) cursor.style.opacity = on ? '1' : '0'; };
        frame.addEventListener('pointerenter', () => showCursor(false));
        frame.addEventListener('pointerleave', () => showCursor(true));
        frame.addEventListener('load', () => {
            if (current !== o || mounted) return;
            mounted = true;
            els.screen.classList.add('ready');
            els.previewMeta.textContent = embedStatus || 'LIVE · IN PLACE';
            tuned();
            keys();
            mountPanels(o, frame);
            uncover = coverEmbed(o, frame);
            // Touring: the page runs its own little demo while it's showing (js/embed.js, js/display.js)
            if (ambient) onDisplay(frame, true);
            // Pages that ask for it take the keyboard straight away (space arms the timer) unless you're typing
            // here; ← → / and Escape still reach this page from inside them (js/embed.js)
            const el = document.activeElement;
            let wants = false;
            try { wants = !!frame.contentWindow.TirlEmbed?.focus; } catch (_) {}
            if (wants && !ambient && !(el && el.closest('input, textarea, select, [contenteditable="true"]'))) frame.contentWindow.focus();
        });
        clearNativePreview = () => {
            onDisplay(frame, false);
            uncover();
            if (frame.matches(':hover')) showCursor(true); // switched away with the pointer still over it
        };
    }
    // Where the keyboard goes while a page is embedded: the chip in the preview's title bar says so and hands it
    // over on a click, and the preview's corners light up while the page has it
    function keys() {
        const on = !!embedEl && document.activeElement === embedEl;
        els.preview.classList.toggle('has-keys', on);
        els.keys.hidden = !embedEl || !els.screen.classList.contains('ready');
        els.keys.textContent = on ? 'KEYS ▸ PAGE' : 'KEYS ▸ HOME';
        els.keys.title = on ? 'The page has the keyboard (Escape goes home)' : 'Click to hand the keyboard to the page';
        els.keys.setAttribute('aria-pressed', on);
    }
    window.addEventListener('blur', () => setTimeout(keys));
    window.addEventListener('focus', keys);
    document.addEventListener('focusin', keys);
    els.keys.addEventListener('mousedown', (e) => e.preventDefault()); // leave focus where it is until the click decides
    els.keys.addEventListener('click', () => {
        if (!embedEl) return;
        if (document.activeElement === embedEl) embedEl.blur();
        else embedEl.contentWindow.focus();
        keys();
    });
    // The embedded page's column panels, moved (not copied) into shadow roots in this page's columns: its scripts
    // keep the elements they hold, and its stylesheets, loaded in each shadow root, style them without reaching
    // this page (css/workspace.css, .is-embed-side).
    // Switching (css/objects.css): the panels showing fade out toward their edge (leavePanels). If the next
    // object is a page that may hand over panels of its own, the column keeps their room while it tunes in
    // (static, like the preview), so nothing below jumps; otherwise it closes, the panels under it easing up.
    // When the new panels' styles have loaded, the column eases from the room it kept to theirs as they slide in
    // (mountPanels). Each change bumps the slot's gen, so a later switch overrides anything still in flight.
    const slots = Object.values(els.embedSlots);
    const slotState = new Map(slots.map((slot) => [slot, { gen: 0, holding: false, timer: null }]));
    const hostOf = (slot) => slot.querySelector('.g-embed-host');
    // The clearance level (js/eggs.js, html[data-classif]) can't be seen from inside a shadow root, so each handed-over
    // column carries a copy of it for css/workspace.css to colour its panels by (--g-lvl inherits in on its own)
    const syncClassif = (wrap) => {
        const level = document.documentElement.dataset.classif;
        if (level) wrap.dataset.classif = level; else delete wrap.dataset.classif;
    };
    new MutationObserver(() => slots.forEach((slot) => {
        const wrap = hostOf(slot).shadowRoot?.querySelector('.is-embed-side');
        if (wrap) syncClassif(wrap);
    })).observe(document.documentElement, { attributes: true, attributeFilter: ['data-classif'] });
    const LEAVE_MS = 180;
    function release(slot) {
        const st = slotState.get(slot);
        st.holding = false;
        clearTimeout(st.timer);
        slot.style.height = '';
        slot.style.flex = '';
        slot.classList.remove('is-holding');
    }
    function collapse(slot) {
        tweenHeight(slot, () => {
            release(slot);
            slot.hidden = true;
            hostOf(slot).shadowRoot?.replaceChildren();
        });
    }
    function leavePanels(next) {
        const hold = embeds(next);
        slots.forEach((slot) => {
            const st = slotState.get(slot);
            const gen = ++st.gen;
            if (slot.hidden) return;
            const host = hostOf(slot);
            const label = slot.querySelector('.g-embed-label');
            label.classList.toggle('is-tuning', hold);
            if (hold) {
                label.querySelector('b').textContent = next.name;
                window.tirlArrive?.arrive(label.querySelector('b'));
            }
            host.classList.remove('is-entering', 'is-pending');
            host.classList.add('is-leaving');
            setTimeout(() => {
                if (st.gen !== gen) return;
                host.classList.remove('is-leaving');
                if (!hold) return collapse(slot);
                if (!st.holding) {
                    slot.style.height = `${slot.getBoundingClientRect().height}px`; // measured before it's emptied
                    slot.style.flex = 'none';
                    slot.classList.add('is-holding');
                    st.holding = true;
                }
                host.shadowRoot?.replaceChildren();
                // A page that never loads (or never hands anything over) doesn't keep the room for long
                clearTimeout(st.timer);
                st.timer = setTimeout(() => { if (st.gen === gen) collapse(slot); }, 8000);
            }, reducedMotion() ? 0 : LEAVE_MS);
        });
    }
    function mountPanels(o, frame) {
        let api = null;
        try { api = frame.contentWindow.TirlEmbed; } catch (_) {}
        Object.entries(els.embedSlots).forEach(([col, slot]) => {
            const st = slotState.get(slot);
            const gen = ++st.gen;
            const panels = api && api[col] && api[col].length ? api[col] : null;
            if (!panels) {
                if (!slot.hidden) collapse(slot);
                return;
            }
            const host = hostOf(slot);
            const root = host.shadowRoot || host.attachShadow({ mode: 'open' });
            const links = api.styles.map((href) => Object.assign(document.createElement('link'), { rel: 'stylesheet', href }));
            const wrap = document.createElement('div');
            wrap.className = 'gotham is-embed-side';
            syncClassif(wrap);
            const column = document.createElement('aside');
            column.className = col === 'rail' ? 'g-rail' : 'g-side';
            column.append(...panels);
            wrap.append(column);
            // Unseen until its styles are in (the column may be holding room, so it's on screen)
            host.classList.remove('is-leaving', 'is-entering');
            host.classList.add('is-pending');
            root.replaceChildren(...links, wrap);
            const label = slot.querySelector('.g-embed-label');
            Promise.all(links.map((l) => new Promise((done) => { l.onload = l.onerror = done; }))).then(() => {
                if (st.gen !== gen) return;
                tweenHeight(slot, () => {
                    release(slot);
                    slot.hidden = false;
                    host.classList.remove('is-pending');
                    host.classList.add('is-entering');
                });
                // The titles decode as the panels slide in (js/arrive.js)
                const was = label.querySelector('b').textContent;
                label.classList.remove('is-tuning');
                label.querySelector('b').textContent = o.name;
                if (was !== o.name) window.tirlArrive?.arrive(label.querySelector('b'));
                column.querySelectorAll('.g-panel-title').forEach((t) => window.tirlArrive?.arrive(t));
            });
        });
    }
    // Eases el's height from what it is now to what change() leaves it at (0 if it hides el), so what's around it
    // follows frame by frame instead of jumping. A tween already running on el is taken over from where it got to.
    // In a flex column the box gives up its gap as it closes, so the panels below land exactly.
    // The system's reduced motion, or Calm motion in the SYS settings (js/sys.js)
    const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('sys-calm');
    function tweenHeight(el, change, ms = 300) {
        const from = el.hidden ? 0 : el.getBoundingClientRect().height;
        el.getAnimations().forEach((a) => { if (a.id === 'g-tween') a.cancel(); });
        change();
        const hide = el.hidden;
        if (reducedMotion()) return;
        if (hide) el.hidden = false;
        const to = hide ? 0 : el.getBoundingClientRect().height;
        if (Math.abs(to - from) < 1) { el.hidden = hide; return; }
        const parent = el.parentElement && getComputedStyle(el.parentElement);
        const gap = parent && parent.display === 'flex' && parent.flexDirection === 'column' ? parseFloat(parent.rowGap) || 0 : 0;
        const frame = (h, shut) => ({ height: `${h}px`, flex: 'none', minHeight: '0px', overflow: 'hidden', marginBottom: shut ? `${-gap}px` : '0px' });
        const a = el.animate([frame(from, from === 0), frame(to, hide)], { duration: ms, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' });
        a.id = 'g-tween';
        if (hide) a.finished.then(() => { el.hidden = true; }, () => {});
    }
    window.ObjectsTween = tweenHeight; // the Pet panel eases its column the same way (js/pet-panel.js)
    const spriteSrc = (name) => `/assets/rg/sprites/${name.toUpperCase()}.png`;
    let spriteTimer = null;
    function renderFeatured() {
        const items = FEATURED.map((f) => ({ ...f, o: objects.find((x) => x.key === f.key) })).filter((f) => f.o);
        els.previewMeta.textContent = 'MORE IN THE OBJECT EXPLORER';
        // An hourly key keeps KoL avatar outfit changes current
        const artHtml = ({ art, round, sprites, badge }) => sprites
            ? `<span class="g-feat-art is-sprite"><img src="${spriteSrc(sprites[0][0])}" alt="" decoding="async" data-sprite></span>`
            : badge
                ? `<span class="g-feat-art is-badge"><img src="${esc(art)}?_=${Math.floor(Date.now() / 3600000)}" alt="" decoding="async"></span>`
                : `<span class="g-feat-art${round ? ' is-round' : ''}"><img src="${esc(art)}" alt="" decoding="async"></span>`;
        els.featured.innerHTML = `<div class="g-feat-grid">${items.map((f, i) => `
                <a class="g-feat g-spot" ${f.info ? `href="/#${esc(f.o.key)}" data-key="${esc(f.o.key)}"` : `href="${esc(f.o.url)}"${openAttrs(f.o)}`} style="--feat: ${esc(f.accent)}; --i: ${i}"${f.live ? ` data-live="${esc(f.o.key)}"` : ''}>
                    <span class="g-feat-body">
                        ${artHtml(f)}
                        <span class="g-feat-text">
                            <span class="g-feat-head"><strong class="g-feat-name">${esc(f.o.name)}</strong></span>
                            <span class="g-feat-desc">${featDescHtml(f, f.o)}</span>
                        </span>
                        <span class="g-btn g-feat-cta">${esc(f.cta)} ${f.o.external && !f.info ? '&nearr;' : '&rarr;'}</span>
                    </span>
                </a>`).join('')}
            </div>`;
        // Animated sprite cards step through their frames while the spotlight is showing
        clearInterval(spriteTimer);
        const anim = items.filter((f) => f.sprites);
        if (!anim.length || reducedMotion()) return;
        anim.forEach((f) => f.sprites[0].forEach((n) => { new Image().src = spriteSrc(n); })); // preload
        let step = 0;
        const imgs = els.featured.querySelectorAll('[data-sprite]');
        spriteTimer = setInterval(() => {
            if (els.featured.hidden) { clearInterval(spriteTimer); return; }
            step++;
            anim.forEach((f, i) => { if (imgs[i]) imgs[i].src = spriteSrc(f.sprites[0][step % f.sprites[0].length]); });
        }, anim[0].sprites[1]);
    }
    // The preview stretches with the layout, not just the window, so watch its own box
    new ResizeObserver(() => {
        if (!current || current.key === HOME || els.screen.classList.contains('is-embed')) return;
        const k = scalePreview();
        if (els.screen.classList.contains('ready')) els.previewMeta.textContent = `LIVE · ${VIEW_W}×${viewH} @ ${Math.round(k * 100)}%`;
    }).observe(els.preview);

    // ---------- Recently viewed ----------
    const pad2 = (n) => String(n).padStart(2, '0');
    // HH:MM:SS today; older entries lead with the date
    function stamp(t) {
        const d = new Date(t);
        const time = [d.getHours(), d.getMinutes(), d.getSeconds()].map(pad2).join(':');
        return d.toDateString() === new Date().toDateString() ? time : `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${time}`;
    }
    function remember(o) {
        const prev = viewed.findIndex((h) => h.o === o);
        if (prev !== -1) viewed.splice(prev, 1);
        viewed.unshift({ o, t: Date.now() });
        viewed.length = Math.min(viewed.length, HISTORY_MAX);
        try { localStorage.setItem(HISTORY_KEY, JSON.stringify(viewed.map((h) => ({ key: h.o.key, t: h.t })))); } catch (_) {}
        renderHistory();
    }
    function renderHistory() {
        els.activity.innerHTML = viewed.map((h) => `<li><i class="g-dot tone-${toneOf(h.o.type)}"></i><div>
            <time>${stamp(h.t)}</time><button type="button" class="g-act-link" data-key="${h.o.key}">${esc(h.o.name)}</button>
            <span class="g-act-cat">${esc(h.o.external ? h.o.host : h.o.url)}</span></div></li>`).join('');
    }
    els.activity.addEventListener('click', (e) => {
        const b = e.target.closest('.g-act-link');
        if (b) select(objects.find((o) => o.key === b.dataset.key));
    });
    // Info cards open the object's view in place, same as picking it from Results
    els.featured.addEventListener('click', (e) => {
        const a = e.target.closest('.g-feat[data-key]');
        if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        select(objects.find((o) => o.key === a.dataset.key));
        header.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });

    // ---------- Selection ----------
    // opts.hash deep-links an embedded page (#piece, #section: the command palette), loading it there or, if it's
    // already showing, sending it there
    function select(o, opts = {}) {
        if (!o) return;
        const changed = o !== current;
        const first = !current;
        current = o;
        deepHash = opts.hash || null;
        // A switch eases the header to its new height (the preview below follows) and its rows rise in turn, or
        // come in from the side when stepping (← →, the header's buttons, a swipe)
        if (changed && !first) {
            header.dataset.from = opts.dir > 0 ? 'next' : opts.dir < 0 ? 'prev' : '';
            tweenHeight(header, () => renderHeader(o), 280);
            header.classList.remove('is-switch');
            void header.offsetWidth;
            header.classList.add('is-switch');
        } else renderHeader(o);
        if (changed) renderPreview(o);
        else if (deepHash && embedEl) {
            try {
                const w = embedEl.contentWindow;
                if (w.location.hash.slice(1) === deepHash) w.dispatchEvent(new w.HashChangeEvent('hashchange'));
                else w.location.hash = deepHash;
            } catch (_) {}
        }
        els.crumb.textContent = o.name;
        els.crumbType.textContent = typeName(o.type);
        window.ObjectsCurrent = o.key;
        if (changed) window.dispatchEvent(new CustomEvent('tirl:select', { detail: { key: o.key } })); // js/assets-monitor.js
        renderDock(o, changed && !first ? opts.dir || 0 : null);
        els.azimuth?.querySelectorAll('.g-res').forEach((b) => b.setAttribute('aria-current', b.dataset.key === o.key));
        els.results.querySelectorAll('.g-res').forEach((b) => {
            const on = b.dataset.key === rowOf(o).key;
            b.setAttribute('aria-current', on);
            if (on && !opts.noScroll) b.scrollIntoView({ block: 'nearest' });
        });
        if (!opts.quiet) remember(o); // ambient mode's tour stays out of Recently Viewed
    }
    function step(dir) {
        const list = visible();
        if (!list.length) return;
        const i = list.indexOf(rowOf(current)); // from a project, on from its parent's place
        select(list[(i + dir + list.length) % list.length], { dir });
    }

    // ---------- Dock (phones) ----------
    // A bar along the bottom in thumb reach (css/objects.css shows it under 900px): ‹ and › step through the
    // objects, and the middle (what's showing) opens the command palette, which lists every object and what's in
    // them. Stepping from the dock brings the object's header into view if it's scrolled away.
    const phone = () => matchMedia('(max-width: 899px)').matches;
    function renderDock(o, dir) {
        if (!els.dock) return;
        const list = visible();
        const idx = list.indexOf(rowOf(o));
        const cur = els.dock.querySelector('.g-dock-cur');
        cur.innerHTML = `${iconHtml(o, 'g-dock-icon')}<span class="g-dock-text"><b>${esc(o.name)}</b>
            <small>${idx === -1 ? '&ndash;' : idx + 1} / ${list.length} &middot; ${esc(typeName(o.type))}</small></span>
            <svg class="g-dock-find" viewBox="0 0 16 16" aria-hidden="true"><path d="M11.7 10.3a6 6 0 1 0-1.4 1.4l3.6 3.6 1.4-1.4-3.6-3.6zM6.5 11a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z"/></svg>`;
        cur.setAttribute('aria-label', `${o.name}: search everything`);
        if (dir === null) return;
        cur.dataset.from = dir > 0 ? 'next' : dir < 0 ? 'prev' : '';
        cur.classList.remove('is-switch');
        void cur.offsetWidth;
        cur.classList.add('is-switch');
    }
    els.dock?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-dock]');
        if (!b) return;
        if (b.dataset.dock === 'search') return openPalette();
        step(+b.dataset.dock);
        const r = header.getBoundingClientRect();
        if (r.top < 90 || r.top > innerHeight * 0.55) header.scrollIntoView({ block: 'start', behavior: reducedMotion() ? 'auto' : 'smooth' });
    });

    // ---------- Tap to use (phones) ----------
    // A page embedded in the preview would take every touch that lands on it, so scrolling down the page could get
    // stuck in it. On touch screens it starts behind a cover: scrolling passes over it, a tap hands it the touch
    // (DONE, or scrolling it mostly out of view, covers it again).
    function coverEmbed(o, frame) {
        if (!phone() || !matchMedia('(pointer: coarse)').matches) return () => {};
        const cover = document.createElement('button');
        cover.type = 'button';
        cover.className = 'g-embed-cover';
        cover.innerHTML = `<span class="g-embed-cover-pill"><i class="g-dot tone-green"></i>TAP TO USE &middot; ${esc((o.screen || o.name).toUpperCase())}</span>`;
        const done = document.createElement('button');
        done.type = 'button';
        done.className = 'g-embed-done';
        done.hidden = true;
        done.textContent = 'DONE';
        const lock = (on) => {
            cover.hidden = !on;
            done.hidden = on;
            els.preview.classList.toggle('is-touch-live', !on);
        };
        cover.addEventListener('click', () => lock(false));
        done.addEventListener('click', () => lock(true));
        els.screen.append(cover, done);
        const io = new IntersectionObserver(([en]) => { if (en.intersectionRatio < 0.35 && cover.hidden) lock(true); }, { threshold: [0, 0.35] });
        io.observe(els.preview);
        return () => { io.disconnect(); els.preview.classList.remove('is-touch-live'); };
    }

    // ---------- Swipe (touch) ----------
    // On a touch screen, swiping the object header sideways steps to the previous / next object, as ← → do: the
    // header follows the finger (with some resistance) as the neighbour's name slides in at the edge it's coming
    // from, and past a quarter of the width, or with a flick, it switches. Anything less springs back. Vertical
    // drags stay the page's scroll (css/objects.css: touch-action: pan-y). Phones get a "swipe" hint in the
    // header until the first swipe.
    const SWIPED = 'tirl_swiped';
    function swipeHint() {
        if (!matchMedia('(pointer: coarse)').matches) return false;
        try { return !localStorage.getItem(SWIPED); } catch (_) { return false; }
    }
    (function swipe() {
        let id = null, on = false, x0 = 0, y0 = 0, t0 = 0, dx = 0, edges = null, quietUntil = 0;
        const neighbour = (dir) => {
            const list = visible();
            const i = list.indexOf(rowOf(current));
            return list.length > 1 ? list[(i + dir + list.length) % list.length] : null;
        };
        header.addEventListener('pointerdown', (e) => {
            if (e.pointerType !== 'touch' || id !== null) return;
            id = e.pointerId;
            x0 = e.clientX;
            y0 = e.clientY;
            t0 = performance.now();
            dx = 0;
            on = false;
        });
        header.addEventListener('pointermove', (e) => {
            if (e.pointerId !== id) return;
            const mx = e.clientX - x0, my = e.clientY - y0;
            if (!on) {
                if (Math.abs(my) > 10 && Math.abs(my) > Math.abs(mx)) { id = null; return; } // scrolling
                if (Math.abs(mx) < 10) return;
                on = true;
                try { header.setPointerCapture(id); } catch (_) {}
                const prev = neighbour(-1), next = neighbour(1);
                edges = document.createElement('div');
                edges.className = 'g-swipe-edges';
                edges.setAttribute('aria-hidden', 'true');
                edges.innerHTML = `<span class="prev">&lsaquo; ${esc(prev ? prev.name : '')}</span><span class="next">${esc(next ? next.name : '')} &rsaquo;</span>`;
                header.append(edges);
                header.classList.add('is-swiping');
            }
            dx = mx;
            const k = Math.max(-1, Math.min(1, dx / (header.offsetWidth * 0.25)));
            header.style.setProperty('--swipe-x', `${(dx * 0.55).toFixed(1)}px`);
            header.style.setProperty('--swipe-prev', Math.max(0, k).toFixed(3));
            header.style.setProperty('--swipe-next', Math.max(0, -k).toFixed(3));
        });
        function end(e) {
            if (e.pointerId !== id) return;
            id = null;
            if (!on) return;
            on = false;
            const flick = Math.abs(dx) / Math.max(1, performance.now() - t0) > 0.5 && Math.abs(dx) > 40;
            const go = e.type === 'pointerup' && (Math.abs(dx) > header.offsetWidth * 0.25 || flick);
            header.classList.remove('is-swiping');
            ['--swipe-x', '--swipe-prev', '--swipe-next'].forEach((v) => header.style.removeProperty(v));
            if (edges) { edges.remove(); edges = null; }
            quietUntil = Date.now() + 400; // the lift-off isn't a tap on whatever was under the finger
            if (!go) return;
            try { localStorage.setItem(SWIPED, '1'); } catch (_) {}
            step(dx < 0 ? 1 : -1);
        }
        header.addEventListener('pointerup', end);
        header.addEventListener('pointercancel', end);
        header.addEventListener('click', (e) => {
            if (Date.now() < quietUntil) { e.preventDefault(); e.stopPropagation(); }
        }, true);
    })();
    // Deep links (/#gallery, /#deepdish/middle-management) select an object, and take its page to the part
    // after the slash, once; then the hash is dropped so a later visit opens on home
    function parseHash(hash) {
        let h = String(hash || '').replace(/^#/, '');
        try { h = decodeURIComponent(h); } catch (_) {}
        const at = h.indexOf('/');
        const o = objectByKey(at === -1 ? h : h.slice(0, at));
        return o ? { o, part: at === -1 ? null : h.slice(at + 1) || null } : null;
    }
    function fromHash() {
        const hit = parseHash(location.hash);
        if (location.hash) history.replaceState(null, '', location.pathname + location.search);
        return hit;
    }
    window.addEventListener('hashchange', () => {
        const hit = fromHash();
        if (hit && (hit.o !== current || hit.part)) select(hit.o, { hash: hit.part });
    });
    // Where a link goes, if it's somewhere in the workspace: this page with an object's hash, or an object's own
    // page (its #hash becomes the part). Links an embedded page follows come here first (js/embed.js), so moving
    // between pages swaps the preview instead of reloading everything.
    const pathKey = new Map();
    objects.forEach((o) => [o.page, o.external ? null : o.url].forEach((u) => {
        if (u && u !== '/') pathKey.set(new URL(u, location.href).pathname.replace(/\.html$/, ''), o);
    }));
    function route(href) {
        let u;
        try { u = new URL(href, location.href); } catch (_) { return null; }
        if (u.origin !== location.origin) return null;
        if (u.pathname === '/' || u.pathname === '/index.html') return u.hash ? parseHash(u.hash) : { o: objectByKey(HOME), part: null };
        const o = pathKey.get(u.pathname.replace(/\.html$/, ''));
        if (!o) return null;
        let part = u.hash.slice(1) || null;
        try { part = part && decodeURIComponent(part); } catch (_) {}
        return { o, part };
    }
    function go(href) {
        const hit = route(href);
        if (!hit) return false;
        select(hit.o, { hash: hit.part });
        header.scrollIntoView({ block: 'nearest', behavior: reducedMotion() ? 'auto' : 'smooth' });
        return true;
    }
    // Back/forward cache restores the page as it was left: reset to home
    window.addEventListener('pageshow', (e) => {
        if (e.persisted) select(objectByKey(HOME));
    });
    const objectByKey = (k) => objects.find((o) => o.key === k);

    // Opening an object (OPEN, a featured card, Enter, middle-click) logs it before the page is left
    const objectByHref = new Map(objects.map((o) => [new URL(o.url, location.href).href, o]));
    const logOpen = (e) => {
        const a = e.target instanceof Element && e.target.closest('a[href]');
        const o = a && objectByHref.get(a.href);
        if (o && o.key !== HOME) remember(o);
    };
    document.addEventListener('click', logOpen);
    document.addEventListener('auxclick', (e) => { if (e.button === 1) logOpen(e); });

    // The brand, the "tylerirl" crumb and the Host hologram point at "/", which is this page: select home
    // instead of reloading (the hologram also brings the object header + featured cards into view)
    document.querySelectorAll('.g-topbar a[href="/"], .g-home a[href="/"]').forEach((a) => a.addEventListener('click', (e) => {
        if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        select(objectByKey(HOME));
        if (a.closest('.g-home')) header.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }));

    // ---------- Search + keyboard ----------
    // The search box is the command palette's launcher (js/palette.js): objects and what's inside them
    const openPalette = () => { if (window.TirlPalette) window.TirlPalette.open(); };
    els.search.readOnly = true;
    els.search.addEventListener('focus', () => { els.search.blur(); openPalette(); });
    // Also run for keys an embedded page passes up (js/embed.js); true when the key was used
    function command(key) {
        if (key === '/') openPalette();
        else if (key === 'ArrowLeft' || key === 'ArrowRight') step(key === 'ArrowLeft' ? -1 : 1);
        // Escape: back to the home object (other pages go back to this one, js/escape-home.js)
        else if (key === 'Escape' && current && current.key !== HOME) select(objectByKey(HOME));
        else if (key === 'Enter' && current) {
            const open = header.querySelector('.g-visit');
            if (open) open.click();
        }
        else return false;
        return true;
    }
    document.addEventListener('keydown', (e) => {
        const el = e.target instanceof Element ? e.target : null;
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); return; }
        if (el && el.closest('input, textarea, [contenteditable="true"]')) return;
        if (e.key === 'Enter' && el && el.closest('button, a')) return;
        if (command(e.key) && e.key !== 'Escape' && e.key !== 'Enter') e.preventDefault();
    });

    // ---------- Status bar ----------
    function updateStatus() {
        els.statusObjects.textContent = `${listed.length} OBJECTS`;
    }
    // The clock: click (or Enter) for the next format, kept in this browser. UTC, Tyler's time in Chicago,
    // an Urbit date, and the Ethereum beacon chain slot (one every 12 s since genesis)
    const clockPad = (n) => String(n).padStart(2, '0');
    let chi = null;
    try { chi = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', timeZoneName: 'short' }); } catch (_) {}
    const CLOCKS = [
        { name: 'UTC', fmt: (d) => 'SYNC ' + [d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds()].map(clockPad).join(':') + 'Z' },
        { name: 'Chicago time', fmt: (d) => chi ? 'CHI ' + chi.format(d).replace(/^24/, '00') : 'CHI --:--:--' },
        { name: 'Urbit date', fmt: (d) => `~${d.getUTCFullYear()}.${d.getUTCMonth() + 1}.${d.getUTCDate()}..${[d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds()].map(clockPad).join('.')}` },
        { name: 'beacon chain slot', fmt: (d) => 'SLOT ' + Math.floor((d.getTime() / 1000 - 1606824023) / 12).toLocaleString('en-US') }
    ];
    let clockMode = 0;
    try { clockMode = Math.max(0, CLOCKS.findIndex((c) => c.name === localStorage.getItem('tirl_clock'))); } catch (_) {}
    const tick = () => { els.clock.textContent = CLOCKS[clockMode].fmt(new Date()); };
    function nextClock() {
        clockMode = (clockMode + 1) % CLOCKS.length;
        try { localStorage.setItem('tirl_clock', CLOCKS[clockMode].name); } catch (_) {}
        els.clock.title = `${CLOCKS[clockMode].name} · click for ${CLOCKS[(clockMode + 1) % CLOCKS.length].name}`;
        tick();
        els.clock.classList.remove('g-blip');
        void els.clock.offsetWidth;
        els.clock.classList.add('g-blip');
    }
    els.clock.classList.add('g-clock-btn');
    els.clock.setAttribute('role', 'button');
    els.clock.tabIndex = 0;
    els.clock.title = `${CLOCKS[clockMode].name} · click for ${CLOCKS[(clockMode + 1) % CLOCKS.length].name}`;
    els.clock.addEventListener('click', nextClock);
    els.clock.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        e.stopPropagation(); // not the page's Enter / space shortcuts
        nextClock();
    });
    tick();
    setInterval(tick, 1000);

    // ---------- Hover light ----------
    // Panels and featured cards (.g-spot) carry a light that follows the pointer: one listener,
    // at most one style write per frame, and only to the .g-spot elements under the pointer.
    document.querySelectorAll('.g-player-pane, .g-explorer, .g-results-pane, .g-activity-pane, .g-home-pane, .g-objhead, .g-preview-pane')
        .forEach((el) => el.classList.add('g-spot'));
    let spotEvent = null;
    document.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        if (!spotEvent) requestAnimationFrame(() => {
            const { clientX, clientY, target } = spotEvent;
            spotEvent = null;
            for (let el = target instanceof Element && target.closest('.g-spot'); el; el = el.parentElement && el.parentElement.closest('.g-spot')) {
                const r = el.getBoundingClientRect();
                el.style.setProperty('--mx', `${clientX - r.left}px`);
                el.style.setProperty('--my', `${clientY - r.top}px`);
            }
        });
        spotEvent = e;
    }, { passive: true });

    // ---------- Ambient mode ----------
    // For when this page is left up as an idle screen: after AMBIENT_AFTER ms with no input, run a
    // random effect every 7-15 s (touring the live previews, hover effects playing on their own,
    // titles re-decoding, a target lock gliding between things...). Any input ends it, undoes what's in flight and
    // reselects what was showing. While it's on, html.g-ambient-on and tirl:ambient let js/micro.js look after the
    // screen (a few pixels' drift).
    const AMBIENT_AFTER = 90000;
    const ambientTag = document.getElementById('g-ambient');
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const shown = (el) => el && el.getClientRects().length > 0;
    // In the viewport and not scrolled out of its list
    const onScreen = (el) => {
        if (!shown(el)) return false;
        const r = el.getBoundingClientRect();
        if (r.width < 8 || r.top < 0 || r.left < 0 || r.bottom > innerHeight || r.right > innerWidth) return false;
        const box = el.closest('.g-results, .g-activity');
        if (!box) return true;
        const b = box.getBoundingClientRect();
        return r.top >= b.top && r.bottom <= b.bottom;
    };
    const cleanups = new Set();
    let lastInput = Date.now();
    let ambient = false;
    let ambientFrom = null;
    let ambientTimer = null;
    let lastEffect = '';

    // Registers an undo for whatever an effect has in flight; returns a once-only finisher
    function track(undo) {
        const done = () => { if (cleanups.delete(done)) undo(); };
        cleanups.add(done);
        return done;
    }
    // Add a class for a while (the .is-ambient twins of the :hover rules in css/objects.css)
    function hold(el, cls, ms) {
        el.classList.add(cls);
        setTimeout(track(() => el.classList.remove(cls)), ms);
    }
    // setTimeout that ending ambient mode cancels
    function later(fn, ms) {
        const t = setTimeout(() => { cancel(); fn(); }, ms);
        const cancel = track(() => clearTimeout(t));
    }
    // Hold each element in turn
    function cascade(list, gap, ms) {
        list.forEach((el, i) => later(() => hold(el, 'is-ambient', ms), i * gap));
    }
    // Swap a text node through a terminal-style scramble back to the original
    function scramble(node, chars = '!@#$%^&*_+-=|;:<>?/~0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
        const target = node.textContent;
        let n = 0;
        const done = track(() => { clearInterval(t); node.textContent = target; });
        const t = setInterval(() => {
            node.textContent = target.split('').map((c, i) => (/\s/.test(c) || i < n ? c : pick(chars))).join('');
            n += 0.4;
            if (n >= target.length) done();
        }, 45);
    }
    const panelLabel = (title) => {
        for (const c of title.childNodes) {
            if (c.nodeType === 3 && c.textContent.trim()) return c;
            if (c.nodeType === 1 && !c.classList.contains('g-meta') && c.firstChild) return c.firstChild;
        }
        return null;
    };
    const panels = () => Array.from(document.querySelectorAll('.g-rail > section, .g-side > section, .g-card, .g-objhead')).filter(shown);

    const EFFECTS = {
        // The hover light drifts across a panel on its own
        spot() {
            const el = pick(panels().filter((p) => p.classList.contains('g-spot')));
            if (!el) return;
            const r = el.getBoundingClientRect();
            const start = performance.now(), ms = 6000;
            const phase = Math.random() * Math.PI * 2;
            el.classList.add('is-ambient');
            let frame = requestAnimationFrame(function move(now) {
                const k = (now - start) / ms;
                el.style.setProperty('--mx', `${r.width * (0.5 + 0.42 * Math.sin(phase + k * Math.PI * 2))}px`);
                el.style.setProperty('--my', `${r.height * (0.5 + 0.38 * Math.sin(phase + k * Math.PI * 4))}px`);
                if (k < 1) frame = requestAnimationFrame(move);
                else done();
            });
            const done = track(() => { cancelAnimationFrame(frame); el.classList.remove('is-ambient'); });
        },
        // A scan line sweeps one panel
        scan() {
            const el = pick(panels());
            if (el) hold(el, 'g-ambient-scan', 2600);
        },
        // A panel title decodes itself again
        title() {
            const labels = panels().map((p) => p.querySelector(':scope > .g-panel-title')).filter(Boolean).map(panelLabel).filter(Boolean);
            if (labels.length) scramble(pick(labels));
        },
        // Comms channels light up left to right
        comms() {
            const chans = Array.from(document.querySelectorAll('.g-chan')).filter(shown);
            cascade(chans, 260, 700);
        },
        // Dossier stats light up one by one, numbers re-rolling
        dossier() {
            const stats = Array.from(document.querySelectorAll('.g-op-stat')).filter(shown);
            cascade(stats, 300, 900);
            stats.forEach((s) => {
                const b = s.querySelector('b');
                if (b && b.firstChild && /\d/.test(b.textContent)) scramble(b.firstChild, '0123456789');
            });
        },
        // The subject hologram glitches
        holo() {
            const el = document.querySelector('.g-home .hologram-container');
            if (shown(el)) hold(el, 'is-ambient', 2500);
        },
        // Featured cards (while home is showing) take a turn each
        featured() {
            if (els.featured.hidden) return EFFECTS.pet();
            cascade(Array.from(els.featured.querySelectorAll('.g-feat')), 700, 1400);
        },
        // Target lock: brackets glide to something on screen and tag it, then on to the next (css/micro.css)
        lock() {
            const targets = [
                ...Array.from(document.querySelectorAll('.g-chan')).map((el) => [el, el.querySelector('.g-chan-text b')?.textContent]),
                ...Array.from(els.featured.querySelectorAll('.g-feat')).map((el) => [el, el.querySelector('.g-feat-name')?.textContent]),
                ...Array.from(document.querySelectorAll('.g-op-stat')).map((el) => [el, el.querySelector('small')?.textContent]),
                ...Array.from(els.results.querySelectorAll('.g-res')).map((el) => [el, el.querySelector('.g-res-title')?.textContent]),
                [document.querySelector('.g-home .hologram-container'), 'subject · tylerirl']
            ].filter(([el, name]) => name && onScreen(el));
            if (!targets.length) return;
            let box = document.querySelector('.g-lockon');
            if (!box) {
                box = document.createElement('div');
                box.className = 'g-lockon';
                box.setAttribute('aria-hidden', 'true');
                box.innerHTML = '<i></i><i></i><i></i><i></i><span></span>';
                (document.getElementById('gotham') || document.body).append(box); // inside, for the theme's variables
            }
            const hops = 2 + Math.floor(Math.random() * 2);
            const visit = (n) => {
                const [el, name] = pick(targets);
                const r = el.getBoundingClientRect();
                box.classList.remove('is-locked');
                box.style.translate = `${r.left - 5}px ${r.top - 5}px`;
                box.style.width = `${r.width + 10}px`;
                box.style.height = `${r.height + 10}px`;
                box.classList.add('is-on');
                later(() => {
                    box.querySelector('span').textContent = `TRACKING · ${name.trim().toUpperCase()}`;
                    box.classList.add('is-locked');
                    if (n > 1) later(() => visit(n - 1), 1800);
                    else later(() => box.classList.remove('is-on', 'is-locked'), 2200);
                }, 950);
            };
            track(() => box.classList.remove('is-on', 'is-locked'));
            visit(hops);
        },
        // A point of light runs once around a panel's edge
        trace() {
            const el = pick(panels());
            if (!el) return;
            const line = document.createElement('i');
            line.className = 'g-trace';
            el.classList.add('g-traced');
            el.append(line);
            const done = track(() => { line.remove(); el.classList.remove('g-traced'); });
            later(done, 3300);
        },
        // The Results status dots ping top to bottom, like a sweep
        sonar() {
            const rows = Array.from(els.results.querySelectorAll('.g-res')).filter(onScreen);
            rows.forEach((row, i) => later(() => hold(row, 'is-sonar', 700), i * 90));
        },
        // A packet of light runs along the status bar
        packet() {
            const bar = document.querySelector('.g-statusbar');
            if (!shown(bar)) return;
            const dot = document.createElement('i');
            dot.className = 'g-packet';
            dot.style.setProperty('--run', `${bar.clientWidth + 60}px`);
            bar.classList.add('g-has-packet');
            bar.append(dot);
            const done = track(() => { dot.remove(); bar.classList.remove('g-has-packet'); });
            later(done, 2700);
        },
        // The status-bar RadGotchi does something
        pet() {
            if (typeof RG === 'undefined') return;
            const [mood, anim, status] = pick([
                ['excited', 'rg-bounce', 'PERIMETER CLEAR'],
                ['cool', 'rg-wiggle', 'HOLDING THE FORT'],
                ['smart', 'rg-nod', 'INDEXING OBJECTS'],
                ['look_l', 'rg-nod', 'SCANNING SECTOR'],
                ['happy', 'rg-spin', 'STILL HERE']
            ]);
            RG.setMood(mood, { anim, status, duration: 3500 });
        }
    };
    // The tour comes up more often than any one effect; reduced motion keeps only the calm ones
    const BAG = ['spot', 'spot', 'scan', 'title', 'comms', 'dossier', 'holo', 'featured', 'pet', 'lock', 'lock', 'trace', 'sonar', 'packet'];
    const CALM = ['pet'];

    // ---------- The tour ----------
    // Its own clock (the effects above play in between): every TOUR_MS the Results highlight sweeps down to the
    // next page and it's selected. Pages whose live line just changed go first (fresh); the rest in turn, home
    // included. Each embedded page runs a demo of itself while it's up (onDisplay). The Tour panel in the left
    // column says what's on, its live line, how long until the next and what that is.
    const TOUR_MS = 25000;
    const tourable = () => objects.filter((o) => !o.external || o.page);
    let tourTimer = null;
    let upNext = null;
    function tourNext() {
        const list = tourable();
        const news = [...fresh.entries()].sort((a, b) => a[1] - b[1]).map(([k]) => list.find((o) => o.key === k)).find((o) => o && o !== current);
        if (news) return { o: news, news: true, hash: freshHash.get(news.key) || null };
        return { o: list[(list.indexOf(current) + 1) % list.length], news: false };
    }
    // News while touring: the tour heads there next, once the stop showing has had TOUR_MIN on screen
    const TOUR_MIN = 8000;
    let stopAt = 0;
    function tourToward(o, hash) {
        if (!ambient || !tourable().includes(o)) return;
        if (o === current) {
            if (hash && embedEl) select(o, { noScroll: true, quiet: true, hash });
            fresh.delete(o.key);
            freshHash.delete(o.key);
            return;
        }
        upNext = { o, news: true, hash };
        renderTour(false, true);
        clearTimeout(tourTimer);
        tourTimer = setTimeout(tourStep, Math.max(2500, stopAt + TOUR_MIN - Date.now()));
    }
    function onDisplay(frame, on) {
        try { frame.contentWindow?.TirlEmbed?.display?.(on); } catch (_) {}
    }
    // The Results highlight runs from the row showing to the next one (at most ~10 steps), keeping it in view
    function seek(from, to, done) {
        const rows = Array.from(els.results.querySelectorAll('.g-res'));
        const a = rows.findIndex((r) => r.dataset.key === (from && from.key));
        const b = rows.findIndex((r) => r.dataset.key === to.key);
        if (b === -1 || reducedMotion()) return done();
        const start = a === -1 ? b : a;
        const span = b - start;
        const steps = Math.min(10, Math.abs(span));
        const path = Array.from({ length: steps + 1 }, (_, i) => rows[start + Math.round((span * i) / (steps || 1))]);
        const box = els.results;
        path.forEach((row, i) => later(() => {
            const r = row.getBoundingClientRect(), bx = box.getBoundingClientRect();
            if (r.top < bx.top) box.scrollTop -= bx.top - r.top + 4;
            else if (r.bottom > bx.bottom) box.scrollTop += r.bottom - bx.bottom + 4;
            hold(row, 'is-seek', 260);
            if (i === path.length - 1) later(done, 220);
        }, i * 75));
    }
    function tourStep() {
        const { o, news, hash } = upNext || tourNext();
        upNext = null;
        seek(current, o, () => {
            fresh.delete(o.key);
            freshHash.delete(o.key);
            stopAt = Date.now();
            select(o, { noScroll: true, quiet: true, hash: hash || null });
            upNext = tourNext();
            renderTour(news);
        });
        tourTimer = setTimeout(tourStep, TOUR_MS);
    }
    const tourEl = document.getElementById('g-tour');
    function renderTour(news, keepClock) {
        if (!tourEl || !current) return;
        const list = tourable();
        const line = live[current.key];
        const n = upNext && upNext.o;
        tourEl.querySelector('#g-tour-meta').textContent = `STOP ${list.indexOf(current) + 1} / ${list.length}`;
        tourEl.querySelector('#g-tour-now').innerHTML = `${iconHtml(current, 'g-tour-icon')}
            <span class="g-tour-text"><span class="g-tour-name">${esc(current.name)}${news ? ' <b class="g-tour-new">NEW</b>' : ''}</span>
            <span class="g-tour-line">${line ? `<i class="g-live-dot tone-${esc(line.tone || 'green')}"></i>${esc(line.text)}` : esc(current.tag || current.desc)}</span></span>`;
        tourEl.querySelector('#g-tour-next').innerHTML = n ? `<span>UP NEXT</span>${iconHtml(n, 'g-tour-icon is-small')}<b>${esc(n.name)}</b>${upNext.news ? '<b class="g-tour-new">NEW</b>' : ''}` : '';
        if (keepClock) return; // only UP NEXT changed
        const fill = tourEl.querySelector('#g-tour-fill');
        fill.style.setProperty('--tour-ms', `${TOUR_MS}ms`);
        fill.classList.remove('is-run');
        void fill.offsetWidth;
        fill.classList.add('is-run');
    }
    // The current line updates while it's up
    window.addEventListener('tirl:live', (e) => { if (ambient && current && e.detail.key === current.key) renderTour(false); });

    function nextEffect() {
        const names = (reducedMotion() ? CALM : BAG).filter((n) => n !== lastEffect);
        lastEffect = pick(names);
        EFFECTS[lastEffect]();
        ambientTimer = setTimeout(nextEffect, 7000 + Math.random() * 8000);
    }
    function enterAmbient() {
        ambient = true;
        ambientFrom = current;
        if (ambientTag) ambientTag.hidden = false;
        document.documentElement.classList.add('g-ambient-on');
        window.dispatchEvent(new CustomEvent('tirl:ambient', { detail: { on: true } })); // screen care (js/micro.js)
        ambientTimer = setTimeout(nextEffect, 9000);
        // The tour starts with whatever is showing: its demo plays, the panel slides in, the clock starts
        if (embedEl) onDisplay(embedEl, true);
        upNext = tourNext();
        stopAt = Date.now();
        if (tourEl) tweenHeight(tourEl, () => { tourEl.hidden = false; });
        renderTour(false);
        tourTimer = setTimeout(tourStep, TOUR_MS);
    }
    function exitAmbient() {
        ambient = false;
        clearTimeout(ambientTimer);
        clearTimeout(tourTimer);
        upNext = null;
        if (embedEl) onDisplay(embedEl, false);
        if (tourEl && !tourEl.hidden) tweenHeight(tourEl, () => { tourEl.hidden = true; });
        if (ambientTag) ambientTag.hidden = true;
        document.documentElement.classList.remove('g-ambient-on');
        window.dispatchEvent(new CustomEvent('tirl:ambient', { detail: { on: false } }));
        cleanups.forEach((done) => done());
        if (ambientFrom && current !== ambientFrom) select(ambientFrom, { noScroll: true, quiet: true });
    }
    function noteInput() {
        lastInput = Date.now();
        if (ambient) exitAmbient();
    }
    ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((t) => window.addEventListener(t, (e) => {
        if (e.isTrusted) noteInput();
    }, { capture: true, passive: true }));
    // Called from inside an embedded page (js/embed.js): its input counts here, it passes up this page's keys,
    // and it reports where it is (status: the preview's title bar) and what just happened (event: the ticker,
    // its row in Results, and with a mood, the status-bar RadGotchi). Reports from a page no longer showing are dropped.
    const fromShowing = (win) => !!embedEl && win === embedEl.contentWindow;
    window.TirlEmbedHost = {
        activity: noteInput,
        key: (k) => { noteInput(); command(k); },
        status(win, text) {
            const t = String(text || '').trim();
            if (!fromShowing(win) || !t || t === embedStatus) return;
            embedStatus = t;
            if (!els.screen.classList.contains('ready')) return; // shown once the page has loaded
            els.previewMeta.textContent = t;
            window.tirlArrive?.arrive(els.previewMeta);
        },
        event(win, e) {
            if (!fromShowing(win) || !e) return;
            const text = new DOMParser().parseFromString(String(e.html || ''), 'text/html').body.textContent.replace(/\s+/g, ' ').trim();
            news({ ...e, key: current.key, text, tour: false });
        },
        // A link followed inside the embedded page: true if it's somewhere in the workspace and is now showing
        go: (win, href) => fromShowing(win) && go(href)
    };
    // Something happened on an object: from the page showing (event above), or from this page's own watch on the
    // services behind them (js/live-rows.js: new runs, network posts, a new king, ships going up or down), so news
    // reaches the ticker whichever page is up. It goes to the ticker and the Signal Log, pings the object's row,
    // and marks it fresh, so the idle tour goes there next (with hash, to the part of the page it's about).
    // { key, text, tone, hash, mood, status, tour }
    function news(e) {
        const o = e && objectByKey(e.key);
        const text = String((e && e.text) || '').trim();
        if (!o || !text) return;
        window.tirlTicker?.push({ text: `${o.name} · ${text}`, tone: e.tone });
        window.tirlLog?.add({ key: o.key, text, tone: e.tone });
        const row = els.results.querySelector(`.g-res[data-key="${CSS.escape(rowOf(o).key)}"]`);
        if (row) {
            row.classList.remove('is-ping');
            void row.offsetWidth; // restart the ping
            row.classList.add('is-ping');
        }
        // priority: the pet's own reactions (to the keys that made the news) don't talk over it
        if (e.mood && typeof RG !== 'undefined') RG.setMood(e.mood, { anim: 'rg-bounce', status: e.status, duration: 4000, priority: true });
        if (e.tour === false) return;
        fresh.set(o.key, Date.now());
        if (e.hash) freshHash.set(o.key, e.hash); else freshHash.delete(o.key);
        tourToward(o, e.hash || null);
    }
    window.ObjectsNews = news;
    // For the command palette (js/palette.js), the Signal Log (js/signals.js)
    // and the NOW strip (js/now.js)
    window.TirlObjects = {
        objects,
        live,
        iconHtml,
        typeName,
        select: (key, hash) => { const o = objectByKey(key); if (o) select(o, { hash }); }
    };
    setInterval(() => {
        // Ambient mode can be switched off in the SYS settings (js/sys.js), and waits while the landing is up
        // (js/landing.js): its tour would cycle previews in the hidden workspace. Leaving the landing takes input,
        // so the 90 s idle clock starts fresh in the workspace.
        const cls = document.documentElement.classList;
        // Input inside a ship's own page never reaches this one: while it has the keyboard or the screen, you're not idle
        if (current && shipOn(current) && (document.fullscreenElement || document.activeElement === embedEl)) { lastInput = Date.now(); return; }
        if (!ambient && !document.hidden && Date.now() - lastInput > AMBIENT_AFTER && !cls.contains('sys-no-ambient') && !cls.contains('landing')) enterAmbient();
    }, 1000);
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) return;
        lastInput = Date.now();
        if (ambient) exitAmbient();
    });

    // ---------- Boot ----------
    refresh();
    const initial = fromHash();
    select(initial ? initial.o : objectByKey(HOME), { noScroll: !initial, hash: initial && initial.part });
    window.dispatchEvent(new CustomEvent('tirl:boot', { detail: { id: 'objects', status: `${objects.length} MOUNTED` } }));
})();
