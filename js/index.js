// Home page: show the next 3 upcoming events
var today = daysFromNow(0);
var next = EVENTS.filter(function (e) { return e.date >= today; })
    .sort(function (a, b) { return (a.date + a.time) < (b.date + b.time) ? -1 : 1; })
    .slice(0, 3);
document.getElementById('soon').innerHTML = next.map(eventCardHtml).join('');