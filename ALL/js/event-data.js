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
//   paymentLink  public Stripe Sandbox payment link for this event
//   isFree       true for free events
//   forStudents  true for student events
//   isCompetition  true when the event is also listed on the Competitions page
//   image        image used on cards (inside the images/ folder)
//   detailImage  optional larger image for the Event Details page
//   ages, about, availability, ticketName, schedule  optional detail information

window.EVENTIFY_EVENTS = [

    // ---------- Main website events (Gökay) ----------
    {
        id: 1, title: "Live Music Concert", category: "concert", categoryLabel: "CONCERT",
        date: "2026-12-18T21:00", location: "Kyrenia, Cyprus",
        paymentLink: "https://buy.stripe.com/test_6oU7sK4NaewC3pnerHbAs01",
        price: 550, isFree: false, forStudents: false, image: "images/concert.jpg"
    },
    {
        id: 2, title: "Cyprus Music Festival", category: "festival", categoryLabel: "FESTIVAL",
        date: "2026-12-20T19:00", location: "Nicosia, Cyprus",
        paymentLink: "https://buy.stripe.com/test_9B66oGcfCgEKf852IZbAs02",
        price: 750, isFree: false, forStudents: false, image: "images/festival.jpg"
    },
    {
        id: 3, title: "Theatre Night", category: "theatre", categoryLabel: "THEATRE",
        date: "2026-12-22T20:00", location: "Kyrenia, Cyprus",
        paymentLink: "https://buy.stripe.com/test_9B65kC2F21JQ9NL97nbAs03",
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
        paymentLink: "https://buy.stripe.com/test_eVqdR8cfCewCcZX3N3bAs04",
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
        paymentLink: "https://buy.stripe.com/test_00wdR82F20FM5xv6ZfbAs05",
        price: 900, isFree: false, forStudents: false, image: "images/festival.jpg"
    },
    {
        id: 8, title: "Jazz Evening", category: "concert", categoryLabel: "CONCERT",
        date: "2027-01-09T20:30", location: "Nicosia, Cyprus",
        paymentLink: "https://buy.stripe.com/test_dRm7sK0wUcoue415VbbAs06",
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
        paymentLink: "https://buy.stripe.com/test_28E5kCdjGbkqf85bfvbAs07",
        price: 250, isFree: false, forStudents: true, image: "images/conference.jpg"
    },
    {
        id: 11, title: "Classic Theatre: Hamlet", category: "theatre", categoryLabel: "THEATRE",
        date: "2027-02-05T20:00", location: "Kyrenia, Cyprus",
        paymentLink: "https://buy.stripe.com/test_bJefZga7udsyaRP1EVbAs08",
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
        paymentLink: "https://buy.stripe.com/test_28E7sKcfC6064tr4R7bAs09",
        price: 150, isFree: false, forStudents: true, image: "images/conference.jpg"
    },

    // ---------- Concerts (Hüseyin, with ticketing details by Raif) ----------
    {
        id: 15, title: "Live Music Night", category: "concert", categoryLabel: "CONCERT",
        date: "2026-12-18T21:00", location: "Kyrenia, Cyprus",
        paymentLink: "https://buy.stripe.com/test_28E7sKa7u606bVTerHbAs0a",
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
        paymentLink: "https://buy.stripe.com/test_00w9ASa7udsye4183jbAs0b",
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
        paymentLink: "https://buy.stripe.com/test_9B65kC7Zmagmf8597nbAs00",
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
        paymentLink: "https://buy.stripe.com/test_9B66oGfrO4W2aRP0ARbAs0c",
        price: 500, isFree: false, forStudents: false, image: "images/concert7.jpg"
    },
    {
        id: 22, title: "New Year Music Night", category: "concert", categoryLabel: "CONCERT",
        date: "2026-12-31T22:00", location: "Kyrenia, Cyprus",
        paymentLink: "https://buy.stripe.com/test_bJedR8enK0FMf8583jbAs0d",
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
        paymentLink: "https://buy.stripe.com/test_8x2cN47Zm9ci1hf0ARbAs0e",
        price: 700, isFree: false, forStudents: false, image: "images/concert10.jpg"
    },

    // ---------- Festivals (Hüseyin, with ticketing details by Raif) ----------
    {
        id: 25, title: "Cyprus Culture Festival", category: "festival", categoryLabel: "FESTIVAL",
        date: "2026-12-20T18:00", location: "Nicosia, Cyprus",
        paymentLink: "https://buy.stripe.com/test_eVq4gyfrO74ae4197nbAs0f",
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
        paymentLink: "https://buy.stripe.com/test_bJe7sK1AYbkq7FD2IZbAs0g",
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
        paymentLink: "https://buy.stripe.com/test_14AaEW1AYfAG4trerHbAs0h",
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
        paymentLink: "https://buy.stripe.com/test_00w6oG5Redsy3pn6ZfbAs0i",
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
        paymentLink: "https://buy.stripe.com/test_bJecN4enK4W22ljgzPbAs0j",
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
