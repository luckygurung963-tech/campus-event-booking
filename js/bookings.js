// My bookings page: list + cancel
var rowsEl = document.getElementById('rows');
var msgEl = document.getElementById('msg');

function render() {
    var list = loadBookings().slice().reverse();
    if (list.length === 0) {
        rowsEl.innerHTML = '<tr><td colspan="5">You have no bookings yet. <a href="events.html">Browse events</a>.</td></tr>';
        return;
    }
    rowsEl.innerHTML = list.map(function (b) {
        var ev = getEvent(b.eventId);
        if (!ev) return '';
        var canCancel = b.status === 'confirmed' && ev.date >= daysFromNow(0);
        return '<tr><td><a href="event.html?id=' + ev.id + '">' + esc(ev.title) + '</a><br><span class="meta">' + esc(b.email) + ' &middot; ' + (b.tickets || 1) + ' ticket(s)</span></td>' +
            '<td>' + formatDate(ev.date) + ' ' + esc(ev.time) + '</td>' +
            '<td>' + esc(ev.venue) + '</td>' +
            '<td><span class="badge ' + esc(b.status) + '">' + (b.status === 'confirmed' ? 'Confirmed' : 'Cancelled') + '</span></td>' +
            '<td>' + (canCancel ? '<button class="btn small red" data-id="' + esc(b.id) + '" type="button">Cancel</button>' : '') + '</td></tr>';
    }).join('');
}

rowsEl.addEventListener('click', function (e) {
    var id = e.target.getAttribute && e.target.getAttribute('data-id');
    if (id && confirm('Cancel this booking?')) {
        cancelBooking(id);
        msgEl.innerHTML = '<div class="flash ok">Booking cancelled.</div>';
        render();
    }
});
render();