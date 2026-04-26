const DATA_KEY = 'wandern_v1';
const SETTINGS_KEY = 'wandern_settings';
const TILE_CACHE = 'wandern_tiles_v1';
const TILE_ZOOMS = [10, 11, 12, 13, 14, 15, 16];

const TR = {
  de: {
    appTitle: 'Wander-Urlaub-Planer',
    settings: 'Einstellungen',
    language: 'Sprache',
    german: 'Deutsch',
    english: 'Englisch',
    darkMode: 'Dark Mode',
    newTrip: 'Neuen Trip erstellen',
    emptyTitle: 'Noch kein Wanderurlaub geplant',
    emptyText: 'Lege deinen ersten Trip an und sammle Tage, Tickets und Karten an einem Ort.',
    title: 'Titel',
    startDate: 'Startdatum',
    endDate: 'Enddatum',
    description: 'Beschreibung',
    coverPhoto: 'Cover-Foto',
    create: 'Erstellen',
    cancel: 'Abbrechen',
    save: 'Speichern',
    close: 'Schließen',
    back: 'Zurück',
    dateRange: '{start} bis {end}',
    noDescription: 'Keine Beschreibung',
    days: 'Tage',
    tickets: 'Tickets',
    map: 'Karte',
    editDescription: 'Beschreibung bearbeiten',
    tripDescription: 'Trip-Beschreibung',
    addDay: 'Tag hinzufügen',
    dayNumber: 'Tag {number}',
    dayTitle: 'Titel des Tages',
    subtitle: 'Untertitel',
    note: 'Notiz',
    checklist: 'Checkliste',
    newItem: 'Neuer Punkt',
    add: 'Hinzufügen',
    noDays: 'Noch keine Tage angelegt.',
    uploadTicket: 'Ticket hochladen',
    noTickets: 'Noch keine Tickets gespeichert.',
    badgeImage: 'Bild',
    badgePdf: 'PDF',
    badgeFile: 'Datei',
    open: 'Öffnen',
    uploadGpx: 'GPX hochladen',
    showLocation: 'Standort anzeigen',
    stopLocation: 'Standort stoppen',
    saveOffline: 'Offline-Bereich speichern',
    savedAreas: 'Gespeicherte Bereiche',
    offlineAreaName: 'Name des Bereichs',
    optional: 'optional',
    noAreas: 'Noch keine Bereiche gespeichert.',
    areaFallback: 'Bereich {date}',
    locationDenied: 'Einstellungen > Datenschutz aktivieren',
    locationUnavailable: 'Standort nicht verfügbar',
    offlineStarted: 'Tiles werden gespeichert...',
    offlineDone: 'Offline-Bereich gespeichert ({count} Tiles).',
    offlinePartial: 'Offline-Bereich gespeichert, einige Tiles fehlen.',
    offlineUnsupported: 'Cache API ist in diesem Browser nicht verfügbar.',
    gpxLoaded: 'GPX-Route geladen.',
    gpxInvalid: 'Keine Route in der GPX-Datei gefunden.',
    pdfBlocked: 'PDF konnte nicht geöffnet werden.',
    fileSaved: 'Datei gespeichert.',
    leafLetMissing: 'Karte konnte nicht geladen werden. Prüfe die Verbindung und lade die App erneut.',
    unnamedDay: 'Wandertag',
    defaultDayTitle: 'Tag {number}',
    tripCreated: 'Trip erstellt.',
    itemAdded: 'Punkt hinzugefügt.',
    delete: 'Löschen'
  },
  en: {
    appTitle: 'Hiking Trip Planner',
    settings: 'Settings',
    language: 'Language',
    german: 'German',
    english: 'English',
    darkMode: 'Dark Mode',
    newTrip: 'Create New Trip',
    emptyTitle: 'No hiking trip planned yet',
    emptyText: 'Create your first trip and keep days, tickets, and maps in one place.',
    title: 'Title',
    startDate: 'Start date',
    endDate: 'End date',
    description: 'Description',
    coverPhoto: 'Cover photo',
    create: 'Create',
    cancel: 'Cancel',
    save: 'Save',
    close: 'Close',
    back: 'Back',
    dateRange: '{start} to {end}',
    noDescription: 'No description',
    days: 'Days',
    tickets: 'Tickets',
    map: 'Map',
    editDescription: 'Edit description',
    tripDescription: 'Trip description',
    addDay: 'Add day',
    dayNumber: 'Day {number}',
    dayTitle: 'Day title',
    subtitle: 'Subtitle',
    note: 'Note',
    checklist: 'Checklist',
    newItem: 'New item',
    add: 'Add',
    noDays: 'No days yet.',
    uploadTicket: 'Upload ticket',
    noTickets: 'No tickets saved yet.',
    badgeImage: 'Image',
    badgePdf: 'PDF',
    badgeFile: 'File',
    open: 'Open',
    uploadGpx: 'Upload GPX',
    showLocation: 'Show location',
    stopLocation: 'Stop location',
    saveOffline: 'Save offline area',
    savedAreas: 'Saved areas',
    offlineAreaName: 'Area name',
    optional: 'optional',
    noAreas: 'No saved areas yet.',
    areaFallback: 'Area {date}',
    locationDenied: 'Enable Settings > Privacy',
    locationUnavailable: 'Location unavailable',
    offlineStarted: 'Saving tiles...',
    offlineDone: 'Offline area saved ({count} tiles).',
    offlinePartial: 'Offline area saved, some tiles are missing.',
    offlineUnsupported: 'Cache API is not available in this browser.',
    gpxLoaded: 'GPX route loaded.',
    gpxInvalid: 'No route found in this GPX file.',
    pdfBlocked: 'PDF could not be opened.',
    fileSaved: 'File saved.',
    leafLetMissing: 'Map could not be loaded. Check your connection and reload the app.',
    unnamedDay: 'Hiking day',
    defaultDayTitle: 'Day {number}',
    tripCreated: 'Trip created.',
    itemAdded: 'Item added.',
    delete: 'Delete'
  }
};

const root = document.getElementById('app');
const modalRoot = document.getElementById('modal-root');
const lightboxRoot = document.getElementById('lightbox-root');
const toastEl = document.getElementById('toast');

let settings = loadSettings();
let store = loadStore();
let activeMap = null;
let activeRouteLayer = null;
let activeLocationMarker = null;
let activeAreaRectangle = null;
let watchId = null;
let toastTimer = null;

function t(key, vars = {}) {
  const lang = settings.lang || 'de';
  const template = (TR[lang] && TR[lang][key]) || TR.de[key] || key;
  return template.replace(/\{(\w+)}/g, (_, name) => vars[name] ?? '');
}

function loadSettings() {
  try {
    return { lang: 'de', dark: false, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}') };
  } catch {
    return { lang: 'de', dark: false };
  }
}

function saveSettings() {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  applySettings();
}

function loadStore() {
  try {
    const parsed = JSON.parse(localStorage.getItem(DATA_KEY) || '{}');
    return normalizeStore(parsed);
  } catch {
    return { trips: [] };
  }
}

function normalizeStore(value) {
  const trips = Array.isArray(value.trips) ? value.trips : [];
  return {
    trips: trips.map((trip) => ({
      id: trip.id || uid('trip'),
      title: trip.title || '',
      startDate: trip.startDate || '',
      endDate: trip.endDate || '',
      description: trip.description || '',
      cover: trip.cover || '',
      days: Array.isArray(trip.days) ? trip.days.map(normalizeDay) : [],
      tickets: Array.isArray(trip.tickets) ? trip.tickets : [],
      offlineAreas: Array.isArray(trip.offlineAreas) ? trip.offlineAreas : [],
      route: trip.route || null
    }))
  };
}

function normalizeDay(day) {
  return {
    id: day.id || uid('day'),
    date: day.date || '',
    title: day.title || '',
    subtitle: day.subtitle || '',
    note: day.note || '',
    checklist: Array.isArray(day.checklist) ? day.checklist : []
  };
}

function saveStore() {
  localStorage.setItem(DATA_KEY, JSON.stringify(store));
}

function applySettings() {
  document.documentElement.lang = settings.lang || 'de';
  document.documentElement.classList.toggle('dark', Boolean(settings.dark));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', settings.dark ? '#14211b' : '#2d6a4f');
}

function uid(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  }[char]));
}

function icon(name) {
  const paths = {
    plus: '<path d="M12 5v14M5 12h14"/>',
    settings: '<path d="M12 15.5A3.5 3.5 0 1 0 12 8a3.5 3.5 0 0 0 0 7.5Z"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.05.05a2 2 0 1 1-2.83 2.83l-.05-.05a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.07a1.7 1.7 0 0 0-1.03-1.56 1.7 1.7 0 0 0-1.88.34l-.05.05a2 2 0 1 1-2.83-2.83l.05-.05A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.07A1.7 1.7 0 0 0 4.6 8.4a1.7 1.7 0 0 0-.34-1.88l-.05-.05a2 2 0 1 1 2.83-2.83l.05.05A1.7 1.7 0 0 0 8.97 4.6 1.7 1.7 0 0 0 10 3.07V3a2 2 0 1 1 4 0v.07A1.7 1.7 0 0 0 15.03 4.6a1.7 1.7 0 0 0 1.88-.34l.05-.05a2 2 0 1 1 2.83 2.83l-.05.05A1.7 1.7 0 0 0 19.4 8.4c.14.56.57 1 1.13 1.17.16.05.32.07.47.07H21a2 2 0 1 1 0 4h-.07A1.7 1.7 0 0 0 19.4 15Z"/>',
    back: '<path d="m15 18-6-6 6-6"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    location: '<path d="M12 21s7-4.35 7-11a7 7 0 1 0-14 0c0 6.65 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="m19 6-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    image: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10.5" r="1.5"/><path d="m21 15-5-5L5 19"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z"/><path d="M9 3v15M15 6v15"/>'
  };
  return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || ''}</svg>`;
}

function parseRoute() {
  const raw = location.hash.replace(/^#\/?/, '');
  const parts = raw.split('/').filter(Boolean);
  if (!parts.length) {
    return { name: 'dashboard' };
  }
  if (parts[0] === 'trip' && parts[1]) {
    if (parts[2] === 'day' && parts[3]) {
      return { name: 'dayDetail', tripId: parts[1], dayId: parts[3] };
    }
    return { name: 'trip', tripId: parts[1], tab: parts[2] || 'days' };
  }
  return { name: 'dashboard' };
}

function getTrip(id) {
  return store.trips.find((trip) => trip.id === id);
}

function getDay(trip, id) {
  return trip?.days.find((day) => day.id === id);
}

function sortedDays(trip) {
  return [...(trip.days || [])].sort((a, b) => {
    if (a.date && b.date && a.date !== b.date) {
      return a.date.localeCompare(b.date);
    }
    return 0;
  });
}

function render() {
  applySettings();
  cleanupMap();

  const route = parseRoute();
  const isMapRoute = route.name === 'trip' && route.tab === 'map';
  root.style.overflowY = isMapRoute ? 'hidden' : 'auto';

  if (route.name === 'dashboard') {
    root.innerHTML = renderDashboard();
    return;
  }

  const trip = getTrip(route.tripId);
  if (!trip) {
    location.hash = '#/';
    return;
  }

  if (route.name === 'dayDetail') {
    const day = getDay(trip, route.dayId);
    if (!day) {
      location.hash = `#/trip/${trip.id}/days`;
      return;
    }
    root.innerHTML = renderDayDetail(trip, day);
    autosizeTextareas();
    return;
  }

  root.innerHTML = renderTrip(trip, route.tab);
  if (route.tab === 'map') {
    window.setTimeout(() => initMap(trip.id), 0);
  }
}

function renderDashboard() {
  return `
    <main class="screen">
      ${renderTopbar(t('appTitle'), '', '', true)}
      <section class="hero-actions">
        <button class="button primary full" type="button" data-action="new-trip">${icon('plus')}${t('newTrip')}</button>
      </section>
      <section class="trip-list">
        ${store.trips.length ? store.trips.map(renderTripCard).join('') : `
          <div class="empty">
            <h2>${t('emptyTitle')}</h2>
            <p class="muted">${t('emptyText')}</p>
          </div>
        `}
      </section>
    </main>
  `;
}

function renderTopbar(title, subtitle = '', backTarget = '', showSettings = true) {
  const backButton = backTarget
    ? `<button class="icon-button" type="button" data-action="go" data-target="${escapeHtml(backTarget)}" aria-label="${t('back')}">${icon('back')}</button>`
    : '<span></span>';
  const settingsButton = showSettings
    ? `<button class="icon-button" type="button" data-action="settings" aria-label="${t('settings')}">${icon('settings')}</button>`
    : '<span></span>';
  return `
    <header class="topbar">
      ${backButton}
      <h1>${escapeHtml(title)}${subtitle ? `<span class="subtitle">${escapeHtml(subtitle)}</span>` : ''}</h1>
      ${settingsButton}
    </header>
  `;
}

function renderTripCard(trip) {
  const description = trip.description || t('noDescription');
  return `
    <article class="trip-card" data-trip-id="${escapeHtml(trip.id)}" tabindex="0">
      <div class="trip-cover">
        ${trip.cover ? `<img src="${trip.cover}" alt="">` : `<span class="placeholder-mark">${icon('map')}</span>`}
      </div>
      <div class="trip-content">
        <h2>${escapeHtml(trip.title || t('appTitle'))}</h2>
        <div class="meta">${formatDateRange(trip.startDate, trip.endDate)}</div>
        <p class="preview">${escapeHtml(description)}</p>
      </div>
    </article>
  `;
}

function renderTrip(trip, tab) {
  const activeTab = ['days', 'tickets', 'map'].includes(tab) ? tab : 'days';
  const title = trip.title || t('appTitle');
  const subtitle = formatDateRange(trip.startDate, trip.endDate);
  return `
    <main class="screen ${activeTab === 'map' ? 'screen-map' : ''}">
      ${renderTopbar(title, subtitle, '#/', true)}
      <section class="description-bar">
        <p>${escapeHtml(trip.description || t('noDescription'))}</p>
        <button class="plain-icon" type="button" data-action="edit-description" data-trip-id="${escapeHtml(trip.id)}" aria-label="${t('editDescription')}">${icon('edit')}</button>
      </section>
      <nav class="tabs" aria-label="${t('tripDescription')}">
        ${renderTab(trip.id, 'days', activeTab, t('days'))}
        ${renderTab(trip.id, 'tickets', activeTab, t('tickets'))}
        ${renderTab(trip.id, 'map', activeTab, t('map'))}
      </nav>
      ${activeTab === 'days' ? renderDaysTab(trip) : ''}
      ${activeTab === 'tickets' ? renderTicketsTab(trip) : ''}
      ${activeTab === 'map' ? renderMapTab(trip) : ''}
    </main>
  `;
}

function renderTab(tripId, tab, activeTab, label) {
  return `<a class="tab ${tab === activeTab ? 'active' : ''}" href="#/trip/${escapeHtml(tripId)}/${tab}">${escapeHtml(label)}</a>`;
}

function renderDaysTab(trip) {
  const days = sortedDays(trip);
  return `
    <section>
      <div class="section-actions">
        <button class="button primary full" type="button" data-action="add-day" data-trip-id="${escapeHtml(trip.id)}">${icon('plus')}${t('addDay')}</button>
      </div>
      <div class="day-list">
        ${days.length ? days.map((day, index) => renderDayCard(trip, day, index)).join('') : `<div class="empty"><p class="muted">${t('noDays')}</p></div>`}
      </div>
    </section>
  `;
}

function renderDayCard(trip, day, index) {
  const dayTitle = day.title || t('defaultDayTitle', { number: index + 1 });
  return `
    <article class="day-card" data-day-link="${escapeHtml(day.id)}" data-trip-id="${escapeHtml(trip.id)}" tabindex="0">
      <div class="day-meta">
        <strong>${t('dayNumber', { number: index + 1 })}</strong>
        <span>${escapeHtml(formatDate(day.date))}</span>
      </div>
      <div class="day-body">
        <input class="inline-title" type="text" value="${escapeHtml(dayTitle)}" data-day-title="${escapeHtml(day.id)}" data-trip-id="${escapeHtml(trip.id)}" aria-label="${t('dayTitle')}">
        <p class="day-subtitle">${escapeHtml(day.subtitle || t('unnamedDay'))}</p>
      </div>
    </article>
  `;
}

function renderDayDetail(trip, day) {
  const days = sortedDays(trip);
  const index = Math.max(0, days.findIndex((entry) => entry.id === day.id));
  return `
    <main class="screen">
      ${renderTopbar(t('dayNumber', { number: index + 1 }), formatDate(day.date), `#/trip/${trip.id}/days`, true)}
      <section class="detail-panel">
        <div class="field-group">
          <label for="day-title">${t('title')}</label>
          <input id="day-title" class="field" type="text" value="${escapeHtml(day.title || '')}" data-day-edit="title" data-trip-id="${escapeHtml(trip.id)}" data-day-id="${escapeHtml(day.id)}">
        </div>
        <div class="field-group">
          <label for="day-subtitle">${t('subtitle')}</label>
          <textarea id="day-subtitle" class="textarea" rows="3" data-day-edit="subtitle" data-trip-id="${escapeHtml(trip.id)}" data-day-id="${escapeHtml(day.id)}">${escapeHtml(day.subtitle || '')}</textarea>
        </div>
        <div class="field-group">
          <label for="day-note">${t('note')}</label>
          <textarea id="day-note" class="textarea" rows="6" data-day-edit="note" data-trip-id="${escapeHtml(trip.id)}" data-day-id="${escapeHtml(day.id)}">${escapeHtml(day.note || '')}</textarea>
        </div>
        <div class="field-group">
          <label>${t('checklist')}</label>
          <ul class="checklist">
            ${(day.checklist || []).map((item) => renderChecklistItem(trip.id, day.id, item)).join('')}
          </ul>
          <form class="check-form" id="checklistForm" data-trip-id="${escapeHtml(trip.id)}" data-day-id="${escapeHtml(day.id)}">
            <input class="field" name="text" type="text" placeholder="${t('newItem')}" required>
            <button class="button primary" type="submit">${t('add')}</button>
          </form>
        </div>
      </section>
    </main>
  `;
}

function renderChecklistItem(tripId, dayId, item) {
  return `
    <li>
      <label>
        <input type="checkbox" ${item.done ? 'checked' : ''} data-check-toggle="${escapeHtml(item.id)}" data-trip-id="${escapeHtml(tripId)}" data-day-id="${escapeHtml(dayId)}">
        <span>${escapeHtml(item.text)}</span>
      </label>
      <button class="plain-icon" type="button" data-action="delete-check" data-check-id="${escapeHtml(item.id)}" data-trip-id="${escapeHtml(tripId)}" data-day-id="${escapeHtml(dayId)}" aria-label="${t('delete')}">${icon('trash')}</button>
    </li>
  `;
}

function renderTicketsTab(trip) {
  return `
    <section>
      <div class="section-actions">
        <label class="file-button primary full">
          ${icon('upload')}${t('uploadTicket')}
          <input class="hidden" type="file" data-ticket-upload="${escapeHtml(trip.id)}" accept="image/*,.pdf,application/pdf" multiple>
        </label>
      </div>
      <div class="ticket-list">
        ${(trip.tickets || []).length ? trip.tickets.map((ticket) => renderTicketRow(trip.id, ticket)).join('') : `<div class="empty"><p class="muted">${t('noTickets')}</p></div>`}
      </div>
    </section>
  `;
}

function renderTicketRow(tripId, ticket) {
  return `
    <button class="ticket-row" type="button" data-action="open-ticket" data-trip-id="${escapeHtml(tripId)}" data-ticket-id="${escapeHtml(ticket.id)}">
      <span class="ticket-name">${escapeHtml(ticket.name)}</span>
      <span class="badge">${ticketBadge(ticket)}</span>
    </button>
  `;
}

function renderMapTab(trip) {
  return `
    <section class="map-content">
      <div class="map-toolbar">
        <label class="file-button primary">
          ${icon('upload')}${t('uploadGpx')}
          <input class="hidden" type="file" data-gpx-upload="${escapeHtml(trip.id)}" accept="*">
        </label>
        <button class="button" type="button" data-action="toggle-location">${icon('location')}<span data-location-label>${watchId == null ? t('showLocation') : t('stopLocation')}</span></button>
        <button class="button" type="button" data-action="open-offline-modal" data-trip-id="${escapeHtml(trip.id)}">${icon('map')}${t('saveOffline')}</button>
        <button class="button" type="button" data-action="open-areas-modal" data-trip-id="${escapeHtml(trip.id)}">${t('savedAreas')}</button>
      </div>
      <div class="map-container">
        <div id="map"><div class="map-fallback">${t('leafLetMissing')}</div></div>
      </div>
    </section>
  `;
}

function ticketBadge(ticket) {
  if ((ticket.mime || '').startsWith('image/')) {
    return t('badgeImage');
  }
  if ((ticket.mime || '').includes('pdf')) {
    return t('badgePdf');
  }
  return t('badgeFile');
}

function formatDateRange(start, end) {
  if (!start && !end) {
    return '';
  }
  if (start && end) {
    return t('dateRange', { start: formatDate(start), end: formatDate(end) });
  }
  return formatDate(start || end);
}

function formatDate(iso) {
  if (!iso) {
    return '';
  }
  const date = parseLocalDate(iso);
  const locale = settings.lang === 'en' ? 'en-US' : 'de-DE';
  return new Intl.DateTimeFormat(locale, { day: '2-digit', month: '2-digit', year: 'numeric' }).format(date);
}

function parseLocalDate(iso) {
  const [year, month, day] = String(iso).split('-').map(Number);
  return new Date(year, (month || 1) - 1, day || 1);
}

function formatDateInput(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addDaysLocal(iso, amount) {
  const base = iso ? parseLocalDate(iso) : new Date();
  base.setDate(base.getDate() + amount);
  return formatDateInput(base);
}

function todayInput() {
  return formatDateInput(new Date());
}

function buildDays(startDate, endDate) {
  const days = [];
  const start = parseLocalDate(startDate);
  const end = parseLocalDate(endDate || startDate);
  const last = end < start ? start : end;
  let cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  let number = 1;

  while (cursor <= last) {
    days.push({
      id: uid('day'),
      date: formatDateInput(cursor),
      title: t('defaultDayTitle', { number }),
      subtitle: '',
      note: '',
      checklist: []
    });
    cursor.setDate(cursor.getDate() + 1);
    number += 1;
  }

  return days;
}

function openNewTripModal() {
  const today = todayInput();
  openModal(t('newTrip'), `
    <form class="modal-form" id="newTripForm">
      <div class="field-group">
        <label for="trip-title">${t('title')}</label>
        <input id="trip-title" class="field" name="title" type="text" required>
      </div>
      <div class="field-group">
        <label for="trip-start">${t('startDate')}</label>
        <input id="trip-start" class="field" name="startDate" type="date" value="${today}" required>
      </div>
      <div class="field-group">
        <label for="trip-end">${t('endDate')}</label>
        <input id="trip-end" class="field" name="endDate" type="date" value="${today}" required>
      </div>
      <div class="field-group">
        <label for="trip-description">${t('description')}</label>
        <textarea id="trip-description" class="textarea" name="description" rows="4"></textarea>
      </div>
      <div class="field-group">
        <label for="trip-cover">${t('coverPhoto')}</label>
        <input id="trip-cover" class="field" name="cover" type="file" accept="image/*">
      </div>
      <footer class="modal-actions">
        <button class="button" type="button" data-action="close-modal">${t('cancel')}</button>
        <button class="button primary" type="submit">${t('create')}</button>
      </footer>
    </form>
  `);
}

function openDescriptionModal(tripId) {
  const trip = getTrip(tripId);
  if (!trip) {
    return;
  }
  openModal(t('editDescription'), `
    <form class="modal-form" id="tripDescriptionForm" data-trip-id="${escapeHtml(trip.id)}">
      <div class="field-group">
        <label for="trip-desc">${t('tripDescription')}</label>
        <textarea id="trip-desc" class="textarea" name="description" rows="6">${escapeHtml(trip.description || '')}</textarea>
      </div>
      <footer class="modal-actions">
        <button class="button" type="button" data-action="close-modal">${t('cancel')}</button>
        <button class="button primary" type="submit">${t('save')}</button>
      </footer>
    </form>
  `);
  autosizeTextareas();
}

function openDayModal(tripId) {
  const trip = getTrip(tripId);
  if (!trip) {
    return;
  }
  const days = sortedDays(trip);
  const lastWithDate = [...days].reverse().find((day) => day.date);
  const nextDate = lastWithDate ? addDaysLocal(lastWithDate.date, 1) : (trip.startDate || todayInput());
  openModal(t('addDay'), `
    <form class="modal-form" id="dayForm" data-trip-id="${escapeHtml(trip.id)}">
      <div class="field-group">
        <label for="day-date">${t('startDate')}</label>
        <input id="day-date" class="field" name="date" type="date" value="${nextDate}" required>
      </div>
      <div class="field-group">
        <label for="new-day-title">${t('title')}</label>
        <input id="new-day-title" class="field" name="title" type="text">
      </div>
      <div class="field-group">
        <label for="new-day-subtitle">${t('subtitle')}</label>
        <textarea id="new-day-subtitle" class="textarea" name="subtitle" rows="3"></textarea>
      </div>
      <footer class="modal-actions">
        <button class="button" type="button" data-action="close-modal">${t('cancel')}</button>
        <button class="button primary" type="submit">${t('add')}</button>
      </footer>
    </form>
  `);
}

function openSettingsModal() {
  openModal(t('settings'), `
    <div class="modal-form">
      <div class="settings-row">
        <div>
          <div class="settings-label">${t('language')}</div>
        </div>
        <select class="select" data-setting="lang" aria-label="${t('language')}">
          <option value="de" ${settings.lang === 'de' ? 'selected' : ''}>${t('german')}</option>
          <option value="en" ${settings.lang === 'en' ? 'selected' : ''}>${t('english')}</option>
        </select>
      </div>
      <div class="settings-row">
        <div class="settings-label">${t('darkMode')}</div>
        <label class="switch" aria-label="${t('darkMode')}">
          <input type="checkbox" data-setting="dark" ${settings.dark ? 'checked' : ''}>
          <span class="slider"></span>
        </label>
      </div>
    </div>
  `);
}

function openOfflineModal(tripId) {
  openModal(t('saveOffline'), `
    <form class="modal-form" id="offlineAreaForm" data-trip-id="${escapeHtml(tripId)}">
      <div class="field-group">
        <label for="offline-name">${t('offlineAreaName')} (${t('optional')})</label>
        <input id="offline-name" class="field" name="name" type="text">
      </div>
      <footer class="modal-actions">
        <button class="button" type="button" data-action="close-modal">${t('cancel')}</button>
        <button class="button primary" type="submit">${t('save')}</button>
      </footer>
    </form>
  `);
}

function openAreasModal(tripId) {
  const trip = getTrip(tripId);
  if (!trip) {
    return;
  }
  openModal(t('savedAreas'), `
    <div class="area-list">
      ${(trip.offlineAreas || []).length ? trip.offlineAreas.map((area) => `
        <button class="area-row" type="button" data-action="show-area" data-trip-id="${escapeHtml(trip.id)}" data-area-id="${escapeHtml(area.id)}">
          <span class="area-name">${escapeHtml(area.name || t('areaFallback', { date: formatDate(area.createdAt.slice(0, 10)) }))}</span>
          <span class="badge">${escapeHtml(String(area.tileCount || 0))}</span>
        </button>
      `).join('') : `<div class="empty"><p class="muted">${t('noAreas')}</p></div>`}
    </div>
  `);
}

function openModal(title, body) {
  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-action="close-modal">
      <section class="modal" role="dialog" aria-modal="true" aria-label="${escapeHtml(title)}">
        <header class="modal-header">
          <h2>${escapeHtml(title)}</h2>
          <button class="plain-icon" type="button" data-action="close-modal" aria-label="${t('close')}">${icon('close')}</button>
        </header>
        <div class="modal-body">${body}</div>
      </section>
    </div>
  `;
  const firstInput = modalRoot.querySelector('input, textarea, select, button');
  firstInput?.focus({ preventScroll: true });
}

function closeModal() {
  modalRoot.innerHTML = '';
}

function openLightbox(src, name) {
  lightboxRoot.innerHTML = `
    <div class="lightbox-backdrop" data-action="close-lightbox">
      <div class="lightbox">
        <button class="plain-icon" type="button" data-action="close-lightbox" aria-label="${t('close')}">${icon('close')}</button>
        <img src="${src}" alt="${escapeHtml(name)}">
      </div>
    </div>
  `;
}

function closeLightbox() {
  lightboxRoot.innerHTML = '';
}

function toast(message) {
  window.clearTimeout(toastTimer);
  toastEl.textContent = message;
  toastEl.classList.add('show');
  toastTimer = window.setTimeout(() => toastEl.classList.remove('show'), 3200);
}

async function handleSubmit(event) {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) {
    return;
  }

  if (form.id === 'newTripForm') {
    event.preventDefault();
    const formData = new FormData(form);
    const coverFile = form.elements.cover.files[0];
    const cover = coverFile ? await fileToDataUrl(coverFile) : '';
    const startDate = formData.get('startDate');
    const endDate = formData.get('endDate');
    const trip = {
      id: uid('trip'),
      title: String(formData.get('title') || '').trim(),
      startDate,
      endDate,
      description: String(formData.get('description') || '').trim(),
      cover,
      days: buildDays(startDate, endDate),
      tickets: [],
      offlineAreas: [],
      route: null
    };
    store.trips.unshift(trip);
    saveStore();
    closeModal();
    location.hash = `#/trip/${trip.id}/days`;
    toast(t('tripCreated'));
  }

  if (form.id === 'tripDescriptionForm') {
    event.preventDefault();
    const trip = getTrip(form.dataset.tripId);
    if (trip) {
      trip.description = String(new FormData(form).get('description') || '').trim();
      saveStore();
      closeModal();
      render();
    }
  }

  if (form.id === 'dayForm') {
    event.preventDefault();
    const trip = getTrip(form.dataset.tripId);
    if (trip) {
      const formData = new FormData(form);
      const number = (trip.days || []).length + 1;
      trip.days.push({
        id: uid('day'),
        date: String(formData.get('date') || todayInput()),
        title: String(formData.get('title') || '').trim() || t('defaultDayTitle', { number }),
        subtitle: String(formData.get('subtitle') || '').trim(),
        note: '',
        checklist: []
      });
      saveStore();
      closeModal();
      render();
    }
  }

  if (form.id === 'checklistForm') {
    event.preventDefault();
    const trip = getTrip(form.dataset.tripId);
    const day = getDay(trip, form.dataset.dayId);
    const text = String(new FormData(form).get('text') || '').trim();
    if (day && text) {
      day.checklist.push({ id: uid('check'), text, done: false });
      saveStore();
      render();
      toast(t('itemAdded'));
    }
  }

  if (form.id === 'offlineAreaForm') {
    event.preventDefault();
    const trip = getTrip(form.dataset.tripId);
    const name = String(new FormData(form).get('name') || '').trim();
    if (trip) {
      closeModal();
      await saveVisibleTiles(trip, name);
    }
  }
}

function handleClick(event) {
  const closeAction = event.target.closest('[data-action="close-modal"]');
  if (closeAction && (event.target.classList.contains('modal-backdrop') || closeAction.tagName === 'BUTTON')) {
    closeModal();
    return;
  }

  const lightboxClose = event.target.closest('[data-action="close-lightbox"]');
  if (lightboxClose && (event.target.classList.contains('lightbox-backdrop') || lightboxClose.tagName === 'BUTTON')) {
    closeLightbox();
    return;
  }

  const actionEl = event.target.closest('[data-action]');
  if (actionEl) {
    const action = actionEl.dataset.action;
    if (action === 'new-trip') openNewTripModal();
    if (action === 'settings') openSettingsModal();
    if (action === 'go') location.hash = actionEl.dataset.target || '#/';
    if (action === 'edit-description') openDescriptionModal(actionEl.dataset.tripId);
    if (action === 'add-day') openDayModal(actionEl.dataset.tripId);
    if (action === 'delete-check') deleteChecklistItem(actionEl);
    if (action === 'open-ticket') openTicket(actionEl.dataset.tripId, actionEl.dataset.ticketId);
    if (action === 'toggle-location') toggleLocation();
    if (action === 'open-offline-modal') openOfflineModal(actionEl.dataset.tripId);
    if (action === 'open-areas-modal') openAreasModal(actionEl.dataset.tripId);
    if (action === 'show-area') showOfflineArea(actionEl.dataset.tripId, actionEl.dataset.areaId);
    return;
  }

  const dayCard = event.target.closest('[data-day-link]');
  if (dayCard && !event.target.closest('input, textarea, button, a, label')) {
    location.hash = `#/trip/${dayCard.dataset.tripId}/day/${dayCard.dataset.dayLink}`;
    return;
  }

  const tripCard = event.target.closest('[data-trip-id]');
  if (tripCard?.classList.contains('trip-card')) {
    location.hash = `#/trip/${tripCard.dataset.tripId}/days`;
  }
}

function handleKeydown(event) {
  if (event.key === 'Escape') {
    closeModal();
    closeLightbox();
  }

  if (event.key === 'Enter') {
    const tripCard = event.target.closest('.trip-card[data-trip-id]');
    const dayCard = event.target.closest('.day-card[data-day-link]');
    if (tripCard) {
      location.hash = `#/trip/${tripCard.dataset.tripId}/days`;
    }
    if (dayCard) {
      location.hash = `#/trip/${dayCard.dataset.tripId}/day/${dayCard.dataset.dayLink}`;
    }
  }
}

async function handleChange(event) {
  const target = event.target;

  if (target.matches('[data-setting="lang"]')) {
    settings.lang = target.value;
    saveSettings();
    closeModal();
    render();
  }

  if (target.matches('[data-setting="dark"]')) {
    settings.dark = target.checked;
    saveSettings();
    render();
    openSettingsModal();
  }

  if (target.matches('[data-day-title]')) {
    const trip = getTrip(target.dataset.tripId);
    const day = getDay(trip, target.dataset.dayTitle);
    if (day) {
      day.title = target.value.trim();
      saveStore();
    }
  }

  if (target.matches('[data-check-toggle]')) {
    const trip = getTrip(target.dataset.tripId);
    const day = getDay(trip, target.dataset.dayId);
    const item = day?.checklist.find((entry) => entry.id === target.dataset.checkToggle);
    if (item) {
      item.done = target.checked;
      saveStore();
    }
  }

  if (target.matches('[data-ticket-upload]')) {
    await addTickets(target.dataset.ticketUpload, [...target.files]);
    target.value = '';
  }

  if (target.matches('[data-gpx-upload]')) {
    await loadGpx(target.dataset.gpxUpload, target.files[0]);
    target.value = '';
  }
}

function handleInput(event) {
  const target = event.target;
  if (target.matches('[data-day-edit]')) {
    const trip = getTrip(target.dataset.tripId);
    const day = getDay(trip, target.dataset.dayId);
    if (day) {
      day[target.dataset.dayEdit] = target.value;
      saveStore();
      if (target.tagName === 'TEXTAREA') {
        autosize(target);
      }
    }
  }
}

function deleteChecklistItem(button) {
  const trip = getTrip(button.dataset.tripId);
  const day = getDay(trip, button.dataset.dayId);
  if (!day) {
    return;
  }
  day.checklist = day.checklist.filter((item) => item.id !== button.dataset.checkId);
  saveStore();
  render();
}

async function addTickets(tripId, files) {
  const trip = getTrip(tripId);
  if (!trip || !files.length) {
    return;
  }
  for (const file of files) {
    const data = await fileToDataUrl(file);
    trip.tickets.push({
      id: uid('ticket'),
      name: file.name,
      mime: file.type || inferMime(file.name),
      data
    });
  }
  saveStore();
  render();
  toast(t('fileSaved'));
}

function openTicket(tripId, ticketId) {
  const trip = getTrip(tripId);
  const ticket = trip?.tickets.find((entry) => entry.id === ticketId);
  if (!ticket) {
    return;
  }
  if ((ticket.mime || '').startsWith('image/')) {
    openLightbox(ticket.data, ticket.name);
    return;
  }
  if ((ticket.mime || '').includes('pdf')) {
    const blob = dataUrlToBlob(ticket.data);
    const url = URL.createObjectURL(blob);
    const opened = window.open(url, '_blank', 'noopener');
    window.setTimeout(() => URL.revokeObjectURL(url), 60000);
    if (!opened) {
      toast(t('pdfBlocked'));
    }
  }
}

function inferMime(fileName) {
  return fileName.toLowerCase().endsWith('.pdf') ? 'application/pdf' : 'application/octet-stream';
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function readFileText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file);
  });
}

function dataUrlToBlob(dataUrl) {
  const [header, body] = dataUrl.split(',');
  const mime = header.match(/data:(.*?);base64/)?.[1] || 'application/octet-stream';
  const bytes = atob(body);
  const array = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i += 1) {
    array[i] = bytes.charCodeAt(i);
  }
  return new Blob([array], { type: mime });
}

async function loadGpx(tripId, file) {
  if (!file) {
    return;
  }
  const trip = getTrip(tripId);
  if (!trip) {
    return;
  }
  const text = await readFileText(file);
  const points = parseGpx(text);
  if (!points.length) {
    toast(t('gpxInvalid'));
    return;
  }
  trip.route = { name: file.name, points };
  saveStore();
  drawRoute(points, true);
  toast(t('gpxLoaded'));
}

function parseGpx(xmlText) {
  const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
  if (doc.querySelector('parsererror')) {
    return [];
  }
  const nodes = [...doc.getElementsByTagName('trkpt')];
  const source = nodes.length ? nodes : [...doc.getElementsByTagName('rtept')];
  return source
    .map((node) => [Number(node.getAttribute('lat')), Number(node.getAttribute('lon'))])
    .filter(([lat, lon]) => Number.isFinite(lat) && Number.isFinite(lon));
}

function initMap(tripId) {
  const trip = getTrip(tripId);
  if (!trip || !window.L) {
    return;
  }
  const mapElement = document.getElementById('map');
  if (!mapElement) {
    return;
  }
  mapElement.innerHTML = '';
  activeMap = L.map(mapElement, { zoomControl: true });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
  }).addTo(activeMap);
  activeMap.setView([47.55, 11.1], 8);
  if (trip.route?.points?.length) {
    drawRoute(trip.route.points, true);
  }
  window.setTimeout(() => activeMap?.invalidateSize(), 120);
}

function cleanupMap() {
  if (watchId != null && navigator.geolocation) {
    navigator.geolocation.clearWatch(watchId);
    watchId = null;
  }
  if (activeMap) {
    activeMap.remove();
    activeMap = null;
  }
  activeRouteLayer = null;
  activeLocationMarker = null;
  activeAreaRectangle = null;
}

function drawRoute(points, fit) {
  if (!activeMap || !window.L) {
    return;
  }
  if (activeRouteLayer) {
    activeRouteLayer.remove();
  }
  activeRouteLayer = L.polyline(points, { color: '#2d6a4f', weight: 5, opacity: 0.9 }).addTo(activeMap);
  if (fit) {
    activeMap.fitBounds(activeRouteLayer.getBounds(), { padding: [24, 24] });
  }
}

function toggleLocation() {
  if (!activeMap || !navigator.geolocation) {
    toast(t('locationUnavailable'));
    return;
  }
  if (watchId != null) {
    navigator.geolocation.clearWatch(watchId);
    watchId = null;
    activeLocationMarker?.remove();
    activeLocationMarker = null;
    render();
    return;
  }
  watchId = navigator.geolocation.watchPosition((position) => {
    const point = [position.coords.latitude, position.coords.longitude];
    if (!activeLocationMarker) {
      activeLocationMarker = L.circleMarker(point, {
        radius: 8,
        color: '#ffffff',
        weight: 3,
        fillColor: '#1976d2',
        fillOpacity: 1
      }).addTo(activeMap);
      activeMap.setView(point, Math.max(activeMap.getZoom(), 14));
    } else {
      activeLocationMarker.setLatLng(point);
    }
    document.querySelector('[data-location-label]')?.replaceChildren(document.createTextNode(t('stopLocation')));
  }, (error) => {
    if (error.code === 1) {
      toast(t('locationDenied'));
    } else {
      toast(t('locationUnavailable'));
    }
    watchId = null;
  }, { enableHighAccuracy: true, maximumAge: 10000, timeout: 15000 });
}

async function saveVisibleTiles(trip, name) {
  if (!activeMap) {
    return;
  }
  if (!('caches' in window)) {
    toast(t('offlineUnsupported'));
    return;
  }

  const bounds = activeMap.getBounds();
  const tileUrls = collectTileUrls(bounds);
  let saved = 0;
  let failed = 0;
  toast(t('offlineStarted'));

  const cache = await caches.open(TILE_CACHE);
  for (const url of tileUrls) {
    try {
      const request = new Request(url, { mode: 'no-cors' });
      const response = await fetch(request);
      await cache.put(request, response);
      saved += 1;
    } catch {
      failed += 1;
    }
  }

  const area = {
    id: uid('area'),
    name,
    createdAt: new Date().toISOString(),
    bounds: {
      north: bounds.getNorth(),
      south: bounds.getSouth(),
      east: bounds.getEast(),
      west: bounds.getWest()
    },
    zooms: TILE_ZOOMS,
    tileCount: saved
  };
  trip.offlineAreas.unshift(area);
  saveStore();
  toast(failed ? t('offlinePartial') : t('offlineDone', { count: saved }));
}

function collectTileUrls(bounds) {
  const urls = [];
  for (const zoom of TILE_ZOOMS) {
    const northWest = latLonToTile(bounds.getNorth(), bounds.getWest(), zoom);
    const southEast = latLonToTile(bounds.getSouth(), bounds.getEast(), zoom);
    const maxTile = (2 ** zoom) - 1;
    const minX = clamp(Math.min(northWest.x, southEast.x), 0, maxTile);
    const maxX = clamp(Math.max(northWest.x, southEast.x), 0, maxTile);
    const minY = clamp(Math.min(northWest.y, southEast.y), 0, maxTile);
    const maxY = clamp(Math.max(northWest.y, southEast.y), 0, maxTile);

    for (let x = minX; x <= maxX; x += 1) {
      for (let y = minY; y <= maxY; y += 1) {
        urls.push(`https://tile.openstreetmap.org/${zoom}/${x}/${y}.png`);
      }
    }
  }
  return urls;
}

function latLonToTile(lat, lon, zoom) {
  const latRad = lat * Math.PI / 180;
  const scale = 2 ** zoom;
  return {
    x: Math.floor((lon + 180) / 360 * scale),
    y: Math.floor((1 - Math.log(Math.tan(latRad) + (1 / Math.cos(latRad))) / Math.PI) / 2 * scale)
  };
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function showOfflineArea(tripId, areaId) {
  const trip = getTrip(tripId);
  const area = trip?.offlineAreas.find((entry) => entry.id === areaId);
  if (!area || !activeMap || !window.L) {
    closeModal();
    return;
  }
  closeModal();
  const bounds = [[area.bounds.south, area.bounds.west], [area.bounds.north, area.bounds.east]];
  if (activeAreaRectangle) {
    activeAreaRectangle.remove();
  }
  activeAreaRectangle = L.rectangle(bounds, {
    color: '#2d6a4f',
    weight: 2,
    dashArray: '8 6',
    fill: false
  }).addTo(activeMap);
  activeMap.fitBounds(bounds, { padding: [20, 20] });
}

function autosizeTextareas() {
  document.querySelectorAll('textarea').forEach(autosize);
}

function autosize(textarea) {
  textarea.style.height = 'auto';
  textarea.style.height = `${textarea.scrollHeight}px`;
}

window.addEventListener('hashchange', render);
document.addEventListener('submit', handleSubmit);
document.addEventListener('click', handleClick);
document.addEventListener('keydown', handleKeydown);
document.addEventListener('change', handleChange);
document.addEventListener('input', handleInput);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

if (!location.hash) {
  location.hash = '#/';
} else {
  render();
}
