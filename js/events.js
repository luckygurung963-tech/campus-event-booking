// Events page: listing with search, category and from-date filters
var qEl = document.getElementById('q');
var catEl = document.getElementById('cat');
var fromEl = document.getElementById('from');
var listEl = document.getElementById('list');
var countEl = document.getElementById('count');

// Fill the category dropdown from the data
var cats = [];
EVENTS.forEach(function (e) { if (cats.indexOf(e.category) === -1) cats.push(e.category); });
cats.sort().forEach(function (c) {
    var o = document.createElement('option');
    o.value = c; o.textContent = c;
    catEl.appendChild(o);
});

function render() {
    var q = qEl.value.trim().toLowerCase();
    var cat = catEl.value;
    var from = fromEl.value;           // yyyy-mm-dd or ''
    var today = daysFromNow(0);

    var shown = EVENTS.filter(function (e) {
        if (e.date < today) return false;
        if (from && e.date < from) return false;
        if (cat && e.category !== cat) return false;
        if (q && (e.title + ' ' + e.description + ' ' + e.venue).toLowerCase().indexOf(q) === -1) return false;
        return true;
    }).sort(function (a, b) { return (a.date + a.time) < (b.date + b.time) ? -1 : 1; });

    listEl.innerHTML = shown.map(eventCardHtml).join('');
   countEl.textContent = shown.length === 0 ? 'No events match your search.' : shown.length + (shown.length === 1 ? ' event found' : ' events found');
}
qEl.addEventListener('input', render);
catEl.addEventListener('change', render);
fromEl.addEventListener('change', render);
document.getElementById('clear').addEventListener('click', function () {
    qEl.value = ''; catEl.value = ''; fromEl.value = '';
    render();
});
render();