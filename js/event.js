// Event details page + booking form
var params = new URLSearchParams(window.location.search);
var eventId = parseInt(params.get('id'), 10);
var ev = getEvent(eventId);
var detailEl = document.getElementById('detail');
var msgEl = document.getElementById('msg');

function showMsg(text, type) {
    msgEl.innerHTML = text ? '<div class="flash ' + type + '">' + esc(text) + '</div>' : '';
}

function render() {
    if (!ev) {
        detailEl.innerHTML = '<div class="card"><h1>Event not found</h1><p><a href="events.html">Back to events</a></p></div>';
        return;
    }
    document.title = ev.title + ' | Campus Event Booking';
    var user = loadUser();
    var left = seatsLeft(ev);
    var past = ev.date < daysFromNow(0);
    var mine = user.email ? findBooking(ev.id, user.email) : null;

    var panel;
    if (past) {
        panel = '<h2>Booking closed</h2><p>This event has already taken place.</p>';
    } else if (mine) {
        panel = '<h2>You are booked</h2>' +
            '<p><span class="badge confirmed">Confirmed</span></p>' +
            '<p>' + mine.tickets + ' ticket(s) for ' + esc(mine.email) + '</p>' +
            '<button class="btn red block" id="cancelBtn" type="button">Cancel booking</button>';
    } else if (left === 0) {
        panel = '<h2>Event full</h2><p><span class="badge full">No seats left</span></p>';
    } else {
        var max = Math.min(4, left);
        panel = '<h2>Book your place</h2>' +
            '<form id="bookForm" novalidate>' +
            '<label for="name">Full name</label>' +
            '<input id="name" required maxlength="100" autocomplete="name" value="' + esc(user.name) + '">' +
            '<label for="email">University email</label>' +
            '<input id="email" type="email" required autocomplete="email" value="' + esc(user.email) + '">' +
            '<label for="sid">Student ID</label>' +
            '<input id="sid" required maxlength="12" value="' + esc(user.studentId || '') + '">' +
            '<label for="tickets">Number of tickets (max ' + max + ')</label>' +
            '<input id="tickets" type="number" min="1" max="' + max + '" value="1" required>' +
            '<p><button class="btn block" type="submit">Confirm booking</button></p></form>';
    }

    detailEl.innerHTML =
        '<div class="detail-layout">' +
        '<div><span class="badge">' + esc(ev.category) + '</span>' +
        '<h1 style="margin-top:14px">' + esc(ev.title) + '</h1>' +
        '<p>' + esc(ev.description) + '</p>' +
        '<dl class="facts">' +
        '<div><dt>Date:</dt> <dd>' + formatDate(ev.date) + '</dd></div>' +
        '<div><dt>Time:</dt> <dd>' + esc(ev.time) + '</dd></div>' +
        '<div><dt>Location:</dt> <dd>' + esc(ev.venue) + '</dd></div>' +
        '<div><dt>Price:</dt> <dd>' + formatPrice(ev.price) + '</dd></div>' +
        '<div><dt>Seats left:</dt> <dd>' + left + ' / ' + ev.capacity + '</dd></div>' +
        '</dl>' +
        '<p><a href="events.html">&larr; Back to events</a></p></div>' +
        '<aside class="card book">' + panel + '</aside></div>';

    var form = document.getElementById('bookForm');
    if (form) form.addEventListener('submit', function (e) {
        e.preventDefault();
        var r = bookEvent(ev.id,
            document.getElementById('name').value,
            document.getElementById('email').value,
            document.getElementById('sid').value,
            document.getElementById('tickets').value);
        if (r.ok) { render(); showMsg('Booking confirmed. See you there!', 'ok'); }
        else showMsg(r.error, 'err');
    });
    var cb = document.getElementById('cancelBtn');
    if (cb) cb.addEventListener('click', function () {
        if (confirm('Cancel your booking?')) {
            cancelBooking(mine.id); render(); showMsg('Your booking has been cancelled.', 'ok');
        }
    });
}
render();