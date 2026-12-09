// Shared helpers + booking storage (browser localStorage).
// Bookings are kept per browser, which is fine for a front-end demo.
var STORAGE_KEY = 'ceb_bookings_v1';
var USER_KEY = 'ceb_user_v1';

function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
}

function loadBookings() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch (e) { return []; }
}
function saveBookings(list) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (e) { }
}
function loadUser() {
    try { return JSON.parse(localStorage.getItem(USER_KEY)) || { name: '', email: '', studentId: '' }; }
    catch (e) { return { name: '', email: '', studentId: '' }; }
}
function saveUser(u) {
    try { localStorage.setItem(USER_KEY, JSON.stringify(u)); } catch (e) { }
}

function getEvent(id) {
    for (var i = 0; i < EVENTS.length; i++) if (EVENTS[i].id === id) return EVENTS[i];
    return null;
}

function seatsTaken(ev) {
    var n = ev.baseBooked;
    loadBookings().forEach(function (b) {
        if (b.eventId === ev.id && b.status === 'confirmed') n += (b.tickets || 1);
    });
    return n;
}
function seatsLeft(ev) { return Math.max(ev.capacity - seatsTaken(ev), 0); }

function findBooking(eventId, email) {
    var list = loadBookings();
    for (var i = 0; i < list.length; i++) {
        if (list[i].eventId === eventId && list[i].email === email && list[i].status === 'confirmed') return list[i];
    }
    return null;
}

function validEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

// Returns {ok:true} or {ok:false, error:'...'}
function bookEvent(eventId, name, email, studentId, tickets) {
    var ev = getEvent(eventId);
    name = (name || '').trim();
    email = (email || '').trim().toLowerCase();
    studentId = (studentId || '').trim();
    tickets = parseInt(tickets, 10);
    if (!ev) return { ok: false, error: 'Event not found.' };
    if (name.length < 2 || name.length > 100) return { ok: false, error: 'Enter your full name (2 to 100 characters).' };
    if (!validEmail(email)) return { ok: false, error: 'Enter a valid email address.' };
    if (!/^[A-Za-z0-9]{5,12}$/.test(studentId)) return { ok: false, error: 'Enter a valid Student ID (5 to 12 letters or numbers).' };
    if (!(tickets >= 1 && tickets <= 4)) return { ok: false, error: 'You can book between 1 and 4 tickets.' };
    if (ev.date < daysFromNow(0)) return { ok: false, error: 'This event has already taken place.' };
    if (findBooking(eventId, email)) return { ok: false, error: 'You have already booked this event with that email.' };
    var left = seatsLeft(ev);
    if (left <= 0) return { ok: false, error: 'Sorry, this event is full.' };
    if (tickets > left) return { ok: false, error: 'Only ' + left + ' seat(s) left. Choose fewer tickets.' };

    var list = loadBookings();
    list.push({
        id: Date.now() + '-' + Math.floor(Math.random() * 1000), eventId: eventId,
        name: name, email: email, studentId: studentId, tickets: tickets,
        status: 'confirmed', bookedAt: new Date().toISOString()
    });
    saveBookings(list);
    saveUser({ name: name, email: email, studentId: studentId });
    return { ok: true };
}

function cancelBooking(bookingId) {
    var list = loadBookings();
    list.forEach(function (b) { if (b.id === bookingId) b.status = 'cancelled'; });
    saveBookings(list);
}

function formatDate(iso) {
    var p = iso.split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

// Price text: 0 = Free
function formatPrice(p) { return p === 0 ? 'Free' : '£' + p.toFixed(2); }

// One event card (used on the home page and the events page)
function eventCardHtml(e) {
    var left = seatsLeft(e);
    var seats = left === 0 ? '<span class="badge full">Full</span>' : left + (left === 1 ? ' seat left' : ' seats left');
    return '<article class="card event">' +
        '<span class="badge">' + esc(e.category) + '</span>' +
        '<h3>' + esc(e.title) + '</h3>' +
        '<p class="meta">' + formatDate(e.date) + ' &middot; ' + esc(e.time) + '<br>' + esc(e.venue) + '</p>' +
        '<p class="price">' + formatPrice(e.price) + ' &middot; ' + seats + '</p>' +
        '<a class="btn" href="event.html?id=' + e.id + '">View details</a></article>';
}