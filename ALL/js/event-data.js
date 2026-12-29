// EVENTIFY - The one shared event list used by EVERY page.
// Add or edit events here and all pages (search, categories, details,
// calendar, planner, reviews) show the same information.
//
// Fields:
//   id           unique number, used in event-details.html?id=...
//   category     concert | festival | theatre | hackathon | standup | conference
//   date         "YYYY-MM-DDTHH:MM" (local time)
//   timeTba      true when the start time has not been announced
//   price        price in TL, 0 = free, null = not announced yet
//   isFree       true for free events
//   forStudents  true for student events
//   isCompetition  true when the event is also listed on the Competitions page
//   image        image used on cards (inside the images/ folder)
//   detailImage  optional larger image for the Event Details page
//   ages, about, availability, ticketName, schedule  optional detail information

const eventifyCatalogue = [

    // ---------- Main website events (Gökay) ----------
    {
        id: 1, title: "Live Music Concert", category: "concert", categoryLabel: "CONCERT",
        date: "2026-12-18T21:00", location: "Kyrenia, Cyprus",
        price: 550, isFree: false, forStudents: false, image: "images/concert.jpg"
    },
    {
        id: 2, title: "Cyprus Music Festival", category: "festival", categoryLabel: "FESTIVAL",
        date: "2026-12-20T19:00", location: "Nicosia, Cyprus",
        price: 750, isFree: false, forStudents: false, image: "images/festival.jpg"
    },
    {
        id: 3, title: "Theatre Night", category: "theatre", categoryLabel: "THEATRE",
        date: "2026-12-22T20:00", location: "Kyrenia, Cyprus",
        price: 400, isFree: false, forStudents: false, image: "images/theatre.jpg"
    },
    {
        id: 4, title: "University Hackathon", category: "hackathon", categoryLabel: "HACKATHON",
        date: "2026-12-24T09:00", location: "Famagusta, Cyprus",
        price: 0, isFree: true, forStudents: true, isCompetition: true, image: "images/hackathon.jpg"
    },
    {
        id: 5, title: "Comedy Night", category: "standup", categoryLabel: "STAND UP",
        date: "2026-12-26T21:00", location: "Kyrenia, Cyprus",
        price: 350, isFree: false, forStudents: false, image: "images/standup.jpg"
    },
    {
        id: 6, title: "Technology Conference", category: "conference", categoryLabel: "CONFERENCE",
        date: "2026-12-28T10:00", location: "Nicosia, Cyprus",
        price: 0, isFree: true, forStudents: true, image: "images/conference.jpg"
    },

    // ---------- Planning events (İbrahim) ----------
    {
        id: 7, title: "New Year's Eve Party", category: "festival", categoryLabel: "FESTIVAL",
        date: "2026-12-31T22:00", location: "Kyrenia, Cyprus",
        price: 900, isFree: false, forStudents: false, image: "images/festival.jpg"
    },
    {
        id: 8, title: "Jazz Evening", category: "concert", categoryLabel: "CONCERT",
        date: "2027-01-09T20:30", location: "Nicosia, Cyprus",
        price: 300, isFree: false, forStudents: true, image: "images/concert.jpg"
    },
    {
        id: 9, title: "Student Stand Up Open Mic", category: "standup", categoryLabel: "STAND UP",
        date: "2027-01-15T19:30", location: "Famagusta, Cyprus",
        price: 0, isFree: true, forStudents: true, image: "images/standup.jpg"
    },
    {
        id: 10, title: "AI & Startups Summit", category: "conference", categoryLabel: "CONFERENCE",
        date: "2027-01-22T10:00", location: "Nicosia, Cyprus",
        price: 250, isFree: false, forStudents: true, image: "images/conference.jpg"
    },
    {
        id: 11, title: "Classic Theatre: Hamlet", category: "theatre", categoryLabel: "THEATRE",
        date: "2027-02-05T20:00", location: "Kyrenia, Cyprus",
        price: 450, isFree: false, forStudents: false, image: "images/theatre.jpg"
    },
    {
        id: 12, title: "Game Dev Hackathon", category: "hackathon", categoryLabel: "HACKATHON",
        date: "2027-02-13T09:00", location: "Lefke, Cyprus",
        price: 0, isFree: true, forStudents: true, isCompetition: true, image: "images/hackathon.jpg"
    },
    {
        id: 13, title: "Autumn Food Festival", category: "festival", categoryLabel: "FESTIVAL",
        date: "2026-11-28T12:00", location: "Famagusta, Cyprus",
        price: 0, isFree: true, forStudents: false, image: "images/festival.jpg"
    },
    {
        id: 14, title: "Startup Pitch Night", category: "conference", categoryLabel: "CONFERENCE",
        date: "2026-12-05T18:30", location: "Nicosia, Cyprus",
        price: 150, isFree: false, forStudents: true, image: "images/conference.jpg"
    },

    // ---------- Concerts (Hüseyin, with ticketing details by Raif) ----------
    {
        id: 15, title: "Live Music Night", category: "concert", categoryLabel: "CONCERT",
        date: "2026-12-18T21:00", location: "Kyrenia, Cyprus",
        price: 550, isFree: false, forStudents: false,
        image: "images/concert1.jpg", detailImage: "images/live-music-night.jpg",
        ages: "18+",
        subtitle: "High-energy live bands, stage lights, and indie rock performances on the Kyrenia harborfront.",
        about: "Three live bands perform across a 3-hour showcase with full lighting and PA sound. Show your QR pass at the door for fast-track entry.",
        availability: "42 tickets left",
        ticketName: "General Admission",
        schedule: [
            ["20:00", "Doors Open & Wristbands", "Main Entrance"],
            ["21:00", "Opening Band", "Main Stage"],
            ["22:30", "Headliner Set", "Main Stage"]
        ]
    },
    {
        id: 16, title: "Acoustic Evening", category: "concert", categoryLabel: "CONCERT",
        date: "2026-12-20T20:00", location: "Nicosia, Cyprus",
        price: 0, isFree: true, forStudents: false, image: "images/acoustic-evening.jpg",
        ages: "All Ages",
        subtitle: "An intimate unplugged concert featuring local musicians and student artists live at Fuaye Alani.",
        about: "Enjoy stripped-back acoustic covers and original songs with warm cabaret seating. Doors open at 19:15; free digital passes guarantee your seat until 19:50.",
        availability: "64 seats left",
        ticketName: "General Entry Pass",
        schedule: [
            ["19:15", "Doors Open & Check-In", "Entrance"],
            ["20:00", "Opening Acoustic Set", "Main Stage"],
            ["21:30", "Closing Ensemble", "Main Stage"]
        ]
    },
    {
        id: 17, title: "Cyprus Rock Concert", category: "concert", categoryLabel: "CONCERT",
        date: "2026-12-22T21:30", location: "Famagusta, Cyprus",
        price: 650, isFree: false, forStudents: false, image: "images/concert3.jpg"
    },
    {
        id: 18, title: "Sunset Beach Concert", category: "concert", categoryLabel: "CONCERT",
        date: "2026-12-24T19:00", location: "Iskele, Cyprus",
        price: 0, isFree: true, forStudents: false, image: "images/concert4.jpg"
    },
    {
        id: 19, title: "Jazz on Stage", category: "concert", categoryLabel: "CONCERT",
        date: "2026-12-26T20:30", location: "Kyrenia, Cyprus",
        price: 400, isFree: false, forStudents: false, image: "images/concert5.jpg"
    },
    {
        id: 20, title: "Campus Music Fest", category: "concert", categoryLabel: "CONCERT",
        date: "2026-12-28T19:30", location: "Nicosia, Cyprus",
        price: 0, isFree: true, forStudents: false, image: "images/concert6.jpg"
    },
    {
        id: 21, title: "Pop Music Live", category: "concert", categoryLabel: "CONCERT",
        date: "2026-12-30T21:00", location: "Guzelyurt, Cyprus",
        price: 500, isFree: false, forStudents: false, image: "images/concert7.jpg"
    },
    {
        id: 22, title: "New Year Music Night", category: "concert", categoryLabel: "CONCERT",
        date: "2026-12-31T22:00", location: "Kyrenia, Cyprus",
        price: 900, isFree: false, forStudents: false, image: "images/concert8.jpg"
    },
    {
        id: 23, title: "Indie Band Session", category: "concert", categoryLabel: "CONCERT",
        date: "2027-01-03T20:00", location: "Lefke, Cyprus",
        price: 0, isFree: true, forStudents: false, image: "images/concert9.jpg"
    },
    {
        id: 24, title: "Winter Symphony", category: "concert", categoryLabel: "CONCERT",
        date: "2027-01-05T20:30", location: "Famagusta, Cyprus",
        price: 700, isFree: false, forStudents: false, image: "images/concert10.jpg"
    },

    // ---------- Festivals (Hüseyin, with ticketing details by Raif) ----------
    {
        id: 25, title: "Cyprus Culture Festival", category: "festival", categoryLabel: "FESTIVAL",
        date: "2026-12-20T18:00", location: "Nicosia, Cyprus",
        price: 750, isFree: false, forStudents: false,
        image: "images/festival1.jpg", detailImage: "images/cyprus-culture-festival.jpg",
        ages: "All Ages",
        subtitle: "Music, folk dance, visual arts, artisan crafts, and traditional performances celebrating island heritage.",
        about: "A celebration of traditional and contemporary arts across Cyprus featuring live folk musicians, ceramic crafts, and local food stalls in the historic courtyard.",
        availability: "112 passes left",
        ticketName: "Festival Entry Pass",
        schedule: [
            ["17:30", "Festival Gates & Craft Market", "Courtyard"],
            ["18:30", "Traditional Music Showcase", "Amphitheater"],
            ["20:30", "Evening Headliner Concert", "Main Stage"]
        ]
    },
    {
        id: 26, title: "Local Food Festival", category: "festival", categoryLabel: "FESTIVAL",
        date: "2026-12-22T12:00", location: "Kyrenia, Cyprus",
        price: 0, isFree: true, forStudents: false, image: "images/festival2.jpg"
    },
    {
        id: 27, title: "Winter Lights Festival", category: "festival", categoryLabel: "FESTIVAL",
        date: "2026-12-24T17:00", location: "Famagusta, Cyprus",
        price: 300, isFree: false, forStudents: false, image: "images/festival3.jpg"
    },
    {
        id: 28, title: "University Spring Festival", category: "festival", categoryLabel: "FESTIVAL",
        date: "2026-12-26T13:00", location: "Nicosia, Cyprus",
        price: 0, isFree: true, forStudents: false, image: "images/festival4.jpg"
    },
    {
        id: 29, title: "Traditional Arts Festival", category: "festival", categoryLabel: "FESTIVAL",
        date: "2026-12-28T16:00", location: "Guzelyurt, Cyprus",
        price: 450, isFree: false, forStudents: false, image: "images/festival5.jpg"
    },
    {
        id: 30, title: "Street Art Festival", category: "festival", categoryLabel: "FESTIVAL",
        date: "2026-12-30T14:00", location: "Iskele, Cyprus",
        price: 0, isFree: true, forStudents: false, image: "images/festival6.jpg"
    },
    {
        id: 31, title: "Cyprus Film Festival", category: "festival", categoryLabel: "FESTIVAL",
        date: "2027-01-02T19:00", location: "Kyrenia, Cyprus",
        price: 600, isFree: false, forStudents: false, image: "images/festival7.jpg"
    },
    {
        id: 32, title: "Community Festival", category: "festival", categoryLabel: "FESTIVAL",
        date: "2027-01-04T15:00", location: "Lefke, Cyprus",
        price: 0, isFree: true, forStudents: false, image: "images/festival8.jpg"
    },
    {
        id: 33, title: "Music and Dance Festival", category: "festival", categoryLabel: "FESTIVAL",
        date: "2027-01-08T18:00", location: "Nicosia, Cyprus",
        price: 0, isFree: true, forStudents: false, image: "images/festival10.jpg"
    },

    // ---------- Homepage featured events (Gökay) ----------
    // The original homepage cards gave no start time for these events.
    {
        id: 34, title: "İkiye On Kala", category: "concert", categoryLabel: "CONCERT",
        date: "2026-12-19T00:00", timeTba: true, location: "Kyrenia, Cyprus",
        price: 1000, isFree: false, forStudents: false, image: "images/resim1.png"
    },
    {
        id: 35, title: "Summer Festival", category: "festival", categoryLabel: "FESTIVAL",
        date: "2026-12-25T00:00", timeTba: true, location: "Nicosia, Cyprus",
        price: 0, isFree: true, forStudents: false, image: "images/banner2.png"
    },
    {
        id: 36, title: "Çok Tatlı Bir Hikaye", category: "theatre", categoryLabel: "THEATRE",
        date: "2026-12-28T00:00", timeTba: true, location: "Kyrenia, Cyprus",
        price: null, isFree: false, forStudents: true, image: "images/banner3.png"
    },

    // ---------- Additional sample activities added for the expanded EVENTIFY demo ----------
    {"id": 100, "title": "AI in Healthcare Forum", "category": "conference", "categoryLabel": "CONFERENCE", "date": "2027-01-05T10:00", "location": "Nicosia, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/conference.jpg", "demoSample": true},
    {"id": 101, "title": "Cybersecurity & Privacy Summit", "category": "conference", "categoryLabel": "CONFERENCE", "date": "2027-02-06T11:00", "location": "Famagusta, Cyprus", "price": 200, "isFree": false, "forStudents": false, "image": "images/conference.jpg", "demoSample": true},
    {"id": 102, "title": "Sustainable Tourism Conference", "category": "conference", "categoryLabel": "CONFERENCE", "date": "2027-03-07T12:00", "location": "Morphou, Cyprus", "price": 250, "isFree": false, "forStudents": false, "image": "images/conference.jpg", "demoSample": true},
    {"id": 103, "title": "Digital Business Forum", "category": "conference", "categoryLabel": "CONFERENCE", "date": "2027-04-08T13:00", "location": "Nicosia, Cyprus", "price": 0, "isFree": true, "forStudents": false, "image": "images/conference.jpg", "demoSample": true},
    {"id": 104, "title": "Research Innovation Day", "category": "conference", "categoryLabel": "CONFERENCE", "date": "2027-05-09T14:00", "location": "Famagusta, Cyprus", "price": 350, "isFree": false, "forStudents": true, "image": "images/conference.jpg", "demoSample": true},
    {"id": 105, "title": "Future of Software Engineering", "category": "conference", "categoryLabel": "CONFERENCE", "date": "2027-06-10T15:00", "location": "Morphou, Cyprus", "price": 400, "isFree": false, "forStudents": false, "image": "images/conference.jpg", "demoSample": true},
    {"id": 106, "title": "Entrepreneurship Conference", "category": "conference", "categoryLabel": "CONFERENCE", "date": "2027-01-11T16:00", "location": "Nicosia, Cyprus", "price": 0, "isFree": true, "forStudents": false, "image": "images/conference.jpg", "demoSample": true},
    {"id": 107, "title": "Green Energy Symposium", "category": "conference", "categoryLabel": "CONFERENCE", "date": "2027-02-12T17:00", "location": "Famagusta, Cyprus", "price": 500, "isFree": false, "forStudents": false, "image": "images/conference.jpg", "demoSample": true},
    {"id": 108, "title": "Creative Industries Forum", "category": "conference", "categoryLabel": "CONFERENCE", "date": "2027-03-13T18:00", "location": "Morphou, Cyprus", "price": 150, "isFree": false, "forStudents": true, "image": "images/conference.jpg", "demoSample": true},
    {"id": 109, "title": "Data Science Summit", "category": "conference", "categoryLabel": "CONFERENCE", "date": "2027-04-14T19:00", "location": "Nicosia, Cyprus", "price": 0, "isFree": true, "forStudents": false, "image": "images/conference.jpg", "demoSample": true},
    {"id": 110, "title": "Campus Coding Challenge", "category": "hackathon", "categoryLabel": "HACKATHON", "date": "2027-01-05T10:00", "location": "Morphou, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/hackathon.jpg", "demoSample": true},
    {"id": 111, "title": "AI Innovation Hackathon", "category": "hackathon", "categoryLabel": "HACKATHON", "date": "2027-02-06T11:00", "location": "Nicosia, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/hackathon.jpg", "demoSample": true},
    {"id": 112, "title": "Cybersecurity Capture the Flag", "category": "hackathon", "categoryLabel": "HACKATHON", "date": "2027-03-07T12:00", "location": "Famagusta, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/hackathon.jpg", "demoSample": true},
    {"id": 113, "title": "Green Tech Hackathon", "category": "hackathon", "categoryLabel": "HACKATHON", "date": "2027-04-08T13:00", "location": "Morphou, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/hackathon.jpg", "demoSample": true},
    {"id": 114, "title": "Mobile App Sprint", "category": "hackathon", "categoryLabel": "HACKATHON", "date": "2027-05-09T14:00", "location": "Nicosia, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/hackathon.jpg", "demoSample": true},
    {"id": 115, "title": "Game Development Jam", "category": "hackathon", "categoryLabel": "HACKATHON", "date": "2027-06-10T15:00", "location": "Famagusta, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/hackathon.jpg", "demoSample": true},
    {"id": 116, "title": "Open Data Hackathon", "category": "hackathon", "categoryLabel": "HACKATHON", "date": "2027-01-11T16:00", "location": "Morphou, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/hackathon.jpg", "demoSample": true},
    {"id": 117, "title": "FinTech Buildathon", "category": "hackathon", "categoryLabel": "HACKATHON", "date": "2027-02-12T17:00", "location": "Nicosia, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/hackathon.jpg", "demoSample": true},
    {"id": 118, "title": "HealthTech Challenge", "category": "hackathon", "categoryLabel": "HACKATHON", "date": "2027-03-13T18:00", "location": "Famagusta, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/hackathon.jpg", "demoSample": true},
    {"id": 119, "title": "Smart City Hackathon", "category": "hackathon", "categoryLabel": "HACKATHON", "date": "2027-04-14T19:00", "location": "Morphou, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/hackathon.jpg", "demoSample": true},
    {"id": 120, "title": "University Startup Pitch", "category": "competition", "categoryLabel": "COMPETITION", "date": "2027-01-05T10:00", "location": "Famagusta, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/standup.jpg", "demoSample": true, "isCompetition": true},
    {"id": 121, "title": "Robotics Challenge", "category": "competition", "categoryLabel": "COMPETITION", "date": "2027-02-06T11:00", "location": "Morphou, Cyprus", "price": 200, "isFree": false, "forStudents": true, "image": "images/standup.jpg", "demoSample": true, "isCompetition": true},
    {"id": 122, "title": "Student Design Contest", "category": "competition", "categoryLabel": "COMPETITION", "date": "2027-03-07T12:00", "location": "Nicosia, Cyprus", "price": 250, "isFree": false, "forStudents": true, "image": "images/standup.jpg", "demoSample": true, "isCompetition": true},
    {"id": 123, "title": "Short Film Competition", "category": "competition", "categoryLabel": "COMPETITION", "date": "2027-04-08T13:00", "location": "Famagusta, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/standup.jpg", "demoSample": true, "isCompetition": true},
    {"id": 124, "title": "Photography Awards", "category": "competition", "categoryLabel": "COMPETITION", "date": "2027-05-09T14:00", "location": "Morphou, Cyprus", "price": 350, "isFree": false, "forStudents": true, "image": "images/standup.jpg", "demoSample": true, "isCompetition": true},
    {"id": 125, "title": "Debate Championship", "category": "competition", "categoryLabel": "COMPETITION", "date": "2027-06-10T15:00", "location": "Nicosia, Cyprus", "price": 400, "isFree": false, "forStudents": true, "image": "images/standup.jpg", "demoSample": true, "isCompetition": true},
    {"id": 126, "title": "E-Sports Tournament", "category": "competition", "categoryLabel": "COMPETITION", "date": "2027-01-11T16:00", "location": "Famagusta, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/standup.jpg", "demoSample": true, "isCompetition": true},
    {"id": 127, "title": "Programming Contest", "category": "competition", "categoryLabel": "COMPETITION", "date": "2027-02-12T17:00", "location": "Morphou, Cyprus", "price": 500, "isFree": false, "forStudents": true, "image": "images/standup.jpg", "demoSample": true, "isCompetition": true},
    {"id": 128, "title": "Business Case Challenge", "category": "competition", "categoryLabel": "COMPETITION", "date": "2027-03-13T18:00", "location": "Nicosia, Cyprus", "price": 150, "isFree": false, "forStudents": true, "image": "images/standup.jpg", "demoSample": true, "isCompetition": true},
    {"id": 129, "title": "Innovation Challenge", "category": "competition", "categoryLabel": "COMPETITION", "date": "2027-04-14T19:00", "location": "Famagusta, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/standup.jpg", "demoSample": true, "isCompetition": true},
    {"id": 130, "title": "NEU Research Day", "category": "university", "categoryLabel": "UNIVERSITY EVENT", "date": "2027-01-05T10:00", "location": "Nicosia, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/festival8.jpg", "demoSample": true, "university": "Near East University"},
    {"id": 131, "title": "NEU Student Club Fair", "category": "university", "categoryLabel": "UNIVERSITY EVENT", "date": "2027-02-06T11:00", "location": "Famagusta, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/festival8.jpg", "demoSample": true, "university": "Near East University"},
    {"id": 132, "title": "EMU Career Week", "category": "university", "categoryLabel": "UNIVERSITY EVENT", "date": "2027-03-07T12:00", "location": "Nicosia, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/festival8.jpg", "demoSample": true, "university": "Eastern Mediterranean University"},
    {"id": 133, "title": "CIU International Day", "category": "university", "categoryLabel": "UNIVERSITY EVENT", "date": "2027-04-08T13:00", "location": "Lefke, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/festival8.jpg", "demoSample": true, "university": "Cyprus International University"},
    {"id": 134, "title": "EUL Tech Meetup", "category": "university", "categoryLabel": "UNIVERSITY EVENT", "date": "2027-05-09T14:00", "location": "Kyrenia, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/festival8.jpg", "demoSample": true, "university": "European University of Lefke"},
    {"id": 135, "title": "GAU Student Festival", "category": "university", "categoryLabel": "UNIVERSITY EVENT", "date": "2027-06-10T15:00", "location": "Kyrenia, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/festival8.jpg", "demoSample": true, "university": "Girne American University"},
    {"id": 136, "title": "University of Kyrenia Marine Forum", "category": "university", "categoryLabel": "UNIVERSITY EVENT", "date": "2027-01-11T16:00", "location": "Kyrenia, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/festival8.jpg", "demoSample": true, "university": "University of Kyrenia"},
    {"id": 137, "title": "FIU Entrepreneurship Day", "category": "university", "categoryLabel": "UNIVERSITY EVENT", "date": "2027-02-12T17:00", "location": "Nicosia, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/festival8.jpg", "demoSample": true, "university": "Final International University"},
    {"id": 138, "title": "CWU Culture Week", "category": "university", "categoryLabel": "UNIVERSITY EVENT", "date": "2027-03-13T18:00", "location": "Nicosia, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/festival8.jpg", "demoSample": true, "university": "Cyprus West University"},
    {"id": 139, "title": "NEU Innovation Showcase", "category": "university", "categoryLabel": "UNIVERSITY EVENT", "date": "2027-04-14T19:00", "location": "Famagusta, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/festival8.jpg", "demoSample": true, "university": "Near East University"},
    {"id": 140, "title": "Cinema Under the Stars", "category": "cinema", "categoryLabel": "CINEMA", "date": "2027-01-05T10:00", "location": "Morphou, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/festival7.jpg", "demoSample": true},
    {"id": 141, "title": "Cyprus Film Night", "category": "cinema", "categoryLabel": "CINEMA", "date": "2027-02-06T11:00", "location": "Nicosia, Cyprus", "price": 200, "isFree": false, "forStudents": false, "image": "images/festival7.jpg", "demoSample": true},
    {"id": 142, "title": "Indie Film Showcase", "category": "cinema", "categoryLabel": "CINEMA", "date": "2027-03-07T12:00", "location": "Famagusta, Cyprus", "price": 250, "isFree": false, "forStudents": false, "image": "images/festival7.jpg", "demoSample": true},
    {"id": 143, "title": "Classic Movie Evening", "category": "cinema", "categoryLabel": "CINEMA", "date": "2027-04-08T13:00", "location": "Morphou, Cyprus", "price": 0, "isFree": true, "forStudents": false, "image": "images/festival7.jpg", "demoSample": true},
    {"id": 144, "title": "Student Short Film Screening", "category": "cinema", "categoryLabel": "CINEMA", "date": "2027-05-09T14:00", "location": "Nicosia, Cyprus", "price": 350, "isFree": false, "forStudents": true, "image": "images/festival7.jpg", "demoSample": true},
    {"id": 145, "title": "Documentary Night", "category": "cinema", "categoryLabel": "CINEMA", "date": "2027-06-10T15:00", "location": "Famagusta, Cyprus", "price": 400, "isFree": false, "forStudents": false, "image": "images/festival7.jpg", "demoSample": true},
    {"id": 146, "title": "Animation Festival Screening", "category": "cinema", "categoryLabel": "CINEMA", "date": "2027-01-11T16:00", "location": "Morphou, Cyprus", "price": 0, "isFree": true, "forStudents": false, "image": "images/festival7.jpg", "demoSample": true},
    {"id": 147, "title": "International Cinema Night", "category": "cinema", "categoryLabel": "CINEMA", "date": "2027-02-12T17:00", "location": "Nicosia, Cyprus", "price": 500, "isFree": false, "forStudents": false, "image": "images/festival7.jpg", "demoSample": true},
    {"id": 148, "title": "Outdoor Family Cinema", "category": "cinema", "categoryLabel": "CINEMA", "date": "2027-03-13T18:00", "location": "Famagusta, Cyprus", "price": 150, "isFree": false, "forStudents": true, "image": "images/festival7.jpg", "demoSample": true},
    {"id": 149, "title": "Award-Winning Films", "category": "cinema", "categoryLabel": "CINEMA", "date": "2027-04-14T19:00", "location": "Morphou, Cyprus", "price": 0, "isFree": true, "forStudents": false, "image": "images/festival7.jpg", "demoSample": true},
    {"id": 150, "title": "A Midsummer Night’s Dream", "category": "theatre", "categoryLabel": "THEATRE", "date": "2027-01-05T10:00", "location": "Famagusta, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/theatre.jpg", "demoSample": true},
    {"id": 151, "title": "The Cyprus Players: New Voices", "category": "theatre", "categoryLabel": "THEATRE", "date": "2027-02-06T11:00", "location": "Morphou, Cyprus", "price": 200, "isFree": false, "forStudents": false, "image": "images/theatre.jpg", "demoSample": true},
    {"id": 152, "title": "Modern Theatre Showcase", "category": "theatre", "categoryLabel": "THEATRE", "date": "2027-03-07T12:00", "location": "Nicosia, Cyprus", "price": 250, "isFree": false, "forStudents": false, "image": "images/theatre.jpg", "demoSample": true},
    {"id": 153, "title": "The Comedy of Errors", "category": "theatre", "categoryLabel": "THEATRE", "date": "2027-04-08T13:00", "location": "Famagusta, Cyprus", "price": 0, "isFree": true, "forStudents": false, "image": "images/theatre.jpg", "demoSample": true},
    {"id": 154, "title": "Theatre in the Courtyard", "category": "theatre", "categoryLabel": "THEATRE", "date": "2027-05-09T14:00", "location": "Morphou, Cyprus", "price": 350, "isFree": false, "forStudents": true, "image": "images/theatre.jpg", "demoSample": true},
    {"id": 155, "title": "One-Act Play Festival", "category": "theatre", "categoryLabel": "THEATRE", "date": "2027-06-10T15:00", "location": "Nicosia, Cyprus", "price": 400, "isFree": false, "forStudents": false, "image": "images/theatre.jpg", "demoSample": true},
    {"id": 156, "title": "The Last Train", "category": "theatre", "categoryLabel": "THEATRE", "date": "2027-01-11T16:00", "location": "Famagusta, Cyprus", "price": 0, "isFree": true, "forStudents": false, "image": "images/theatre.jpg", "demoSample": true},
    {"id": 157, "title": "Contemporary Dance Theatre", "category": "theatre", "categoryLabel": "THEATRE", "date": "2027-02-12T17:00", "location": "Morphou, Cyprus", "price": 500, "isFree": false, "forStudents": false, "image": "images/theatre.jpg", "demoSample": true},
    {"id": 158, "title": "Puppet Theatre for Families", "category": "theatre", "categoryLabel": "THEATRE", "date": "2027-03-13T18:00", "location": "Nicosia, Cyprus", "price": 150, "isFree": false, "forStudents": true, "image": "images/theatre.jpg", "demoSample": true},
    {"id": 159, "title": "Greek Tragedy Reimagined", "category": "theatre", "categoryLabel": "THEATRE", "date": "2027-04-14T19:00", "location": "Famagusta, Cyprus", "price": 0, "isFree": true, "forStudents": false, "image": "images/theatre.jpg", "demoSample": true},

    // ---------- Stand-up and comedy activities ----------
    {"id": 200, "title": "Open Mic Comedy Night", "category": "standup", "categoryLabel": "STAND UP", "date": "2027-01-07T19:00", "location": "Nicosia, Cyprus", "price": 0, "isFree": true, "forStudents": true, "image": "images/standup.jpg", "demoSample": true},
    {"id": 201, "title": "Stand-up Showcase", "category": "standup", "categoryLabel": "STAND UP", "date": "2027-02-08T20:00", "location": "Kyrenia, Cyprus", "price": 250, "isFree": false, "forStudents": false, "image": "images/standup.jpg", "demoSample": true},
    {"id": 202, "title": "Comedy Club Cyprus", "category": "standup", "categoryLabel": "STAND UP", "date": "2027-03-09T21:00", "location": "Famagusta, Cyprus", "price": 300, "isFree": false, "forStudents": false, "image": "images/standup.jpg", "demoSample": true},
    {"id": 203, "title": "Student Comedy Evening", "category": "standup", "categoryLabel": "STAND UP", "date": "2027-04-10T19:00", "location": "Iskele, Cyprus", "price": 0, "isFree": true, "forStudents": false, "image": "images/standup.jpg", "demoSample": true},
    {"id": 204, "title": "Improv Theatre Night", "category": "standup", "categoryLabel": "STAND UP", "date": "2027-05-11T20:00", "location": "Morphou, Cyprus", "price": 400, "isFree": false, "forStudents": true, "image": "images/standup.jpg", "demoSample": true},
    {"id": 205, "title": "Newcomer Stand-up Special", "category": "standup", "categoryLabel": "STAND UP", "date": "2027-06-12T21:00", "location": "Lefke, Cyprus", "price": 200, "isFree": false, "forStudents": false, "image": "images/standup.jpg", "demoSample": true},
    {"id": 206, "title": "Comedy Under the Stars", "category": "standup", "categoryLabel": "STAND UP", "date": "2027-01-13T19:00", "location": "Nicosia, Cyprus", "price": 0, "isFree": true, "forStudents": false, "image": "images/standup.jpg", "demoSample": true},
    {"id": 207, "title": "English Comedy Night", "category": "standup", "categoryLabel": "STAND UP", "date": "2027-02-14T20:00", "location": "Kyrenia, Cyprus", "price": 300, "isFree": false, "forStudents": false, "image": "images/standup.jpg", "demoSample": true},
    {"id": 208, "title": "Cyprus Laugh Festival", "category": "standup", "categoryLabel": "STAND UP", "date": "2027-03-15T21:00", "location": "Famagusta, Cyprus", "price": 350, "isFree": false, "forStudents": true, "image": "images/standup.jpg", "demoSample": true},
    {"id": 209, "title": "Late Night Comedy", "category": "standup", "categoryLabel": "STAND UP", "date": "2027-04-16T19:00", "location": "Iskele, Cyprus", "price": 0, "isFree": true, "forStudents": false, "image": "images/standup.jpg", "demoSample": true}
];

// Public test links for the group website. Use only a link with the current unit price.
const eventifyLinks = {
    1: { url: "https://buy.stripe.com/test_bJe3cvarB4vLfGVciqa7C01", linkId: "plink_1UrlcCHpkg1TPQ8wK33BYk5p", price: 550 },
    2: { url: "https://buy.stripe.com/test_5kQeVdarB8M1gKZ5U2a7C02", linkId: "plink_1UrlcFHpkg1TPQ8w6ui4BKkn", price: 750 },
    3: { url: "https://buy.stripe.com/test_7sY6oHeHR0fvdyN96ea7C03", linkId: "plink_1UrlcJHpkg1TPQ8wr5U55CiD", price: 400 },
    5: { url: "https://buy.stripe.com/test_6oU9AT43d2nD9ix1DMa7C04", linkId: "plink_1UrlcOHpkg1TPQ8wnVHub402", price: 350 },
    7: { url: "https://buy.stripe.com/test_eVqfZh9nx0fv66l82aa7C05", linkId: "plink_1UrlcRHpkg1TPQ8wAppwSjFC", price: 900 },
    8: { url: "https://buy.stripe.com/test_3cIfZhdDNfap2U982aa7C06", linkId: "plink_1UrlcVHpkg1TPQ8wCe0wtCCI", price: 300 },
    10: { url: "https://buy.stripe.com/test_6oUdR99nx1jz0M196ea7C07", linkId: "plink_1UrlcZHpkg1TPQ8woqGmVTeW", price: 250 },
    11: { url: "https://buy.stripe.com/test_00w5kD2Z9aU9dyN2HQa7C09", linkId: "plink_1UrlcfHpkg1TPQ8w7Kjy3vHv", price: 450 },
    14: { url: "https://buy.stripe.com/test_bJe28r2Z91jz7apbema7C08", linkId: "plink_1UrlccHpkg1TPQ8wXBsHFde2", price: 150 },
    15: { url: "https://buy.stripe.com/test_00w4gzdDN4vL9ix4PYa7C00", linkId: "plink_1UrlbqHpkg1TPQ8w8ixdFY9S", price: 550 },
    17: { url: "https://buy.stripe.com/test_aFa6oHdDN2nD66leqya7C0a", linkId: "plink_1UrlciHpkg1TPQ8w0LZvTlBk", price: 650 },
    19: { url: "https://buy.stripe.com/test_3cI5kDbvFfap1Q5aaia7C0b", linkId: "plink_1UrlclHpkg1TPQ8whTtSWn2H", price: 400 },
    21: { url: "https://buy.stripe.com/test_7sY6oHczJbYdgKZaaia7C0c", linkId: "plink_1UrlcoHpkg1TPQ8wEyQ9c8kj", price: 500 },
    22: { url: "https://buy.stripe.com/test_8x28wP6bl6DTamB4PYa7C0e", linkId: "plink_1UrlcvHpkg1TPQ8wC33GLC6r", price: 900 },
    24: { url: "https://buy.stripe.com/test_00wbJ1eHR9Q52U94PYa7C0d", linkId: "plink_1UrlcrHpkg1TPQ8wCxl39AEK", price: 700 },
    25: { url: "https://buy.stripe.com/test_8x29AT8jt2nDbqF82aa7C0f", linkId: "plink_1UrlcyHpkg1TPQ8wf0Mm1f7m", price: 750 },
    27: { url: "https://buy.stripe.com/test_00w7sLfLV7HXbqFfuCa7C0g", linkId: "plink_1Urld2Hpkg1TPQ8wXaDka3oD", price: 300 },
    29: { url: "https://buy.stripe.com/test_eVq6oHfLV1jz66laaia7C0i", linkId: "plink_1Urld9Hpkg1TPQ8wtyDw9j3X", price: 450 },
    31: { url: "https://buy.stripe.com/test_fZudR9bvF1jz9ix2HQa7C0h", linkId: "plink_1Urld6Hpkg1TPQ8wdMNlqiGe", price: 600 },
    34: { url: "https://buy.stripe.com/test_dRm8wP2Z95zP66l1DMa7C0k", linkId: "plink_1UrldIHpkg1TPQ8wddM2kTko", price: 1000 },
    101: { url: "https://buy.stripe.com/test_aFa7sL7fp2nDgKZdmua7C0j", linkId: "plink_1UrldEHpkg1TPQ8w4TMhQLL8", price: 200 },
    102: { url: "https://buy.stripe.com/test_00wbJ19nx2nD8etgyGa7C0l", linkId: "plink_1UrldKHpkg1TPQ8wvFxlmDQM", price: 250 },
    104: { url: "https://buy.stripe.com/test_28E14nbvFaU91Q54PYa7C0m", linkId: "plink_1UrldQHpkg1TPQ8wAZW5Xz7X", price: 350 },
    105: { url: "https://buy.stripe.com/test_7sYaEX6blfap1Q582aa7C0o", linkId: "plink_1UrldWHpkg1TPQ8wKjxKPJaC", price: 400 },
    107: { url: "https://buy.stripe.com/test_28E6oHdDNget3Yd96ea7C0n", linkId: "plink_1UrldTHpkg1TPQ8wwdouJzqO", price: 500 },
    108: { url: "https://buy.stripe.com/test_bJe28rbvF7HXeCReqya7C0p", linkId: "plink_1UrldcHpkg1TPQ8wfC5o6X7W", price: 150 },
    121: { url: "https://buy.stripe.com/test_fZubJ10R1d2h3Yd4PYa7C0r", linkId: "plink_1UrldkHpkg1TPQ8w5RH83Lmo", price: 200 },
    122: { url: "https://buy.stripe.com/test_9B628rfLV7HXgKZgyGa7C0q", linkId: "plink_1UrldhHpkg1TPQ8wyMRtNwOu", price: 250 },
    124: { url: "https://buy.stripe.com/test_7sYdR92Z9aU966l3LUa7C0u", linkId: "plink_1UrldvHpkg1TPQ8w2WO8H0Oy", price: 350 },
    125: { url: "https://buy.stripe.com/test_6oU8wPczJ7HX1Q52HQa7C0t", linkId: "plink_1UrldsHpkg1TPQ8w0JCgxqvH", price: 400 },
    127: { url: "https://buy.stripe.com/test_aFa14n57h1jz7apciqa7C0s", linkId: "plink_1UrldpHpkg1TPQ8wvJQR9ib3", price: 500 },
    128: { url: "https://buy.stripe.com/test_9B65kDarB5zP7apbema7C0v", linkId: "plink_1UrldyHpkg1TPQ8wCefozQt1", price: 150 },
    141: { url: "https://buy.stripe.com/test_bJe9AT1V5bYd2U9dmua7C0x", linkId: "plink_1Urle6Hpkg1TPQ8wqrSzYQNx", price: 200 },
    142: { url: "https://buy.stripe.com/test_4gM28rbvF9Q566lgyGa7C0w", linkId: "plink_1Urle2Hpkg1TPQ8wrFgEAZrg", price: 250 },
    144: { url: "https://buy.stripe.com/test_28EfZharB5zP1Q51DMa7C0z", linkId: "plink_1UrleDHpkg1TPQ8wcvd8farP", price: 350 },
    145: { url: "https://buy.stripe.com/test_bJedR96bl3rH0M1fuCa7C0A", linkId: "plink_1UrleGHpkg1TPQ8wWBG0jEqQ", price: 400 },
    147: { url: "https://buy.stripe.com/test_cNidR9gPZ5zP66l1DMa7C0y", linkId: "plink_1Urle9Hpkg1TPQ8wXEy5hEnz", price: 500 },
    148: { url: "https://buy.stripe.com/test_7sY3cv7fpget2U996ea7C0B", linkId: "plink_1UrleKHpkg1TPQ8wEtvZ75RK", price: 150 },
    151: { url: "https://buy.stripe.com/test_28EbJ1dDNbYddyN4PYa7C0D", linkId: "plink_1UrleRHpkg1TPQ8wPSRUpVtu", price: 200 },
    152: { url: "https://buy.stripe.com/test_dRmfZh1V50fv7ap1DMa7C0C", linkId: "plink_1UrleOHpkg1TPQ8waH3WeiYN", price: 250 },
    154: { url: "https://buy.stripe.com/test_eVqcN5gPZ1jz8et3LUa7C0G", linkId: "plink_1UrleaHpkg1TPQ8w1oooVMzo", price: 350 },
    155: { url: "https://buy.stripe.com/test_bJe4gzeHR5zPcuJ4PYa7C0F", linkId: "plink_1UrleXHpkg1TPQ8weC4MUVF4", price: 400 },
    157: { url: "https://buy.stripe.com/test_9B6fZh1V51jz9ixgyGa7C0E", linkId: "plink_1UrleUHpkg1TPQ8w0Q9Z4C9U", price: 500 },
    158: { url: "https://buy.stripe.com/test_5kQ7sL57h2nDgKZ0zIa7C0H", linkId: "plink_1UrledHpkg1TPQ8wV7AAEO5o", price: 150 },
    201: { url: "https://buy.stripe.com/test_5kQ6oH1V5e6lcuJfuCa7C0I", linkId: "plink_1UrlehHpkg1TPQ8wN6iqsdfc", price: 250 },
    202: { url: "https://buy.stripe.com/test_5kQcN57fp9Q5eCR6Y6a7C0J", linkId: "plink_1UrlelHpkg1TPQ8wg3QgzmlU", price: 300 },
    204: { url: "https://buy.stripe.com/test_8x2eVdczJbYd7ap3LUa7C0K", linkId: "plink_1UrleoHpkg1TPQ8w9WUC8bhE", price: 400 },
    205: { url: "https://buy.stripe.com/test_14A5kDeHR3rHcuJgyGa7C0L", linkId: "plink_1UrlesHpkg1TPQ8wACGJ1zkP", price: 200 },
    207: { url: "https://buy.stripe.com/test_6oU6oH9nx7HX0M182aa7C0M", linkId: "plink_1UrlevHpkg1TPQ8wVuRL2VMT", price: 300 },
    208: { url: "https://buy.stripe.com/test_14A6oHdDN8M19ix6Y6a7C0N", linkId: "plink_1UrlezHpkg1TPQ8wIpjkyAb2", price: 350 }
};
for (const item of eventifyCatalogue) {
    const checkout = eventifyLinks[item.id];
    if (checkout && checkout.price === item.price && !item.isFree) item.checkout = checkout;
}

if (typeof window !== "undefined") window.EVENTIFY_EVENTS = eventifyCatalogue;
if (typeof module !== "undefined") module.exports = eventifyCatalogue;
