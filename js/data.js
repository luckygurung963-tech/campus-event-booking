// Sample events. Dates are relative to today so the demo never goes out of date.
// price: 0 = Free. baseBooked = seats already taken by other students.
function daysFromNow(n) {
    var d = new Date();
    d.setDate(d.getDate() + n);
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
}

var EVENTS = [
    {
        id: 1, title: 'Freshers Welcome Social', category: 'Social', venue: 'Student Union Bar',
        date: daysFromNow(6), time: '18:00', capacity: 150, baseBooked: 30, price: 0,
        description: 'Meet new people, enjoy free snacks and find out about student societies.'
    },
    {
        id: 2, title: 'Intro to Git & GitHub Workshop', category: 'Workshop', venue: 'Lab 3.04',
        date: daysFromNow(9), time: '14:00', capacity: 30, baseBooked: 29, price: 0,
        description: 'Beginner-friendly workshop: repositories, branches and pull requests. Only 1 seat left, so it is good for testing the "full" state.'
    },
    {
        id: 3, title: 'Tech Careers Fair', category: 'Careers', venue: 'Main Hall',
        date: daysFromNow(20), time: '10:00', capacity: 300, baseBooked: 40, price: 0,
        description: 'Meet employers, ask about placements and graduate roles, and get your CV reviewed.'
    },
    {
        id: 4, title: 'Games Night', category: 'Social', venue: 'Common Room G.10',
        date: daysFromNow(12), time: '19:00', capacity: 40, baseBooked: 10, price: 2,
        description: 'Board games, video games and snacks. Bring a friend or make new ones.'
    },
    {
        id: 5, title: 'Hackathon: Sustainable Campus', category: 'Competition', venue: 'Innovation Hub',
        date: daysFromNow(30), time: '09:00', capacity: 60, baseBooked: 60, price: 5,
        description: 'A one-day team coding challenge about sustainability. This one is already fully booked.'
    },
    {
        id: 6, title: 'Mental Health & Wellbeing Talk', category: 'Wellbeing', venue: 'Lecture Theatre 1',
        date: daysFromNow(25), time: '13:00', capacity: 150, baseBooked: 22, price: 0,
        description: 'Practical techniques to look after your wellbeing during exam season.'
    },
    {
        id: 7, title: 'Five-a-side Football', category: 'Sports', venue: 'Sports Centre',
        date: daysFromNow(15), time: '13:00', capacity: 40, baseBooked: 30, price: 0,
        description: 'Form a team of five and compete for the campus trophy.'
    },
    {
        id: 8, title: 'Cultural Night', category: 'Social', venue: 'Auditorium',
        date: daysFromNow(35), time: '19:00', capacity: 200, baseBooked: 90, price: 3.5,
        description: 'Music, food and performances from student cultural societies.'
    },
    {
        id: 9, title: 'Christmas Party & Winter Social', category: 'Social', venue: 'Student Union Bar',
        date: daysFromNow(9), time: '19:00', capacity: 180, baseBooked: 75, price: 5,
        description: 'End the term with festive music, mince pies, a Secret Santa and a Christmas jumper contest. Everyone welcome.'
    },
    {
        id: 10, title: 'Diwali Celebration: Festival of Lights', category: 'Culture', venue: 'Main Hall',
        date: daysFromNow(28), time: '18:30', capacity: 220, baseBooked: 60, price: 0,
        description: 'Join the South Asian Society for diyas, rangoli, traditional food, music and dance as we celebrate Diwali together.'
    }
];