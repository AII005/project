// EVENTIFY - Event Calendar page (İbrahim).
(function () {
    const grid = document.getElementById("calendarGrid");
    const monthTitle = document.getElementById("monthTitle");
    const selectedTitle = document.getElementById("selectedTitle");
    const selectedEvents = document.getElementById("selectedEvents");
    const today = new Date();

    let viewYear = today.getFullYear();
    let viewMonth = today.getMonth();
    let selectedDay = today;

    function eventsOn(day) {
        return EVENTIFY_EVENTS
            .filter(event => Eventify.sameDay(Eventify.eventDate(event), day))
            .sort((a, b) => Eventify.eventDate(a) - Eventify.eventDate(b));
    }

    function renderCalendar() {
        grid.innerHTML = "";
        monthTitle.textContent = Eventify.MONTHS[viewMonth] + " " + viewYear;

        // Monday is the first column, so shift Sunday (0) to the end.
        const firstWeekday = (new Date(viewYear, viewMonth, 1).getDay() + 6) % 7;
        const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

        for (let i = 0; i < firstWeekday; i++) {
            const blank = document.createElement("div");
            blank.className = "calendar-day empty";
            grid.appendChild(blank);
        }

        for (let dayNumber = 1; dayNumber <= daysInMonth; dayNumber++) {
            const day = new Date(viewYear, viewMonth, dayNumber);
            const dayEvents = eventsOn(day);

            const cell = document.createElement("button");
            cell.type = "button";
            cell.className = "calendar-day";
            if (Eventify.sameDay(day, today)) cell.classList.add("today");
            if (Eventify.sameDay(day, selectedDay)) cell.classList.add("selected");
            cell.setAttribute("aria-label", dayNumber + " " + Eventify.MONTHS[viewMonth] +
                ", " + dayEvents.length + " event(s)");

            const number = document.createElement("span");
            number.className = "day-number";
            number.textContent = dayNumber;
            cell.appendChild(number);

            dayEvents.forEach(event => {
                const label = document.createElement("span");
                label.className = "day-event";
                label.textContent = event.title;
                cell.appendChild(label);
            });

            cell.addEventListener("click", function () {
                selectedDay = day;
                renderCalendar();
                renderSelectedDay();
            });
            grid.appendChild(cell);
        }
    }

    function renderSelectedDay() {
        const dayEvents = eventsOn(selectedDay);
        selectedTitle.textContent = selectedDay.getDate() + " " + Eventify.MONTHS[selectedDay.getMonth()] +
            " " + selectedDay.getFullYear();
        selectedEvents.innerHTML = "";

        if (dayEvents.length === 0) {
            const empty = document.createElement("p");
            empty.className = "muted";
            empty.textContent = "No events on this day. Try a day with a pink label.";
            selectedEvents.appendChild(empty);
            return;
        }

        dayEvents.forEach(event => {
            const item = document.createElement("div");
            item.className = "day-event-item";

            const img = Eventify.eventImage(event);

            const info = document.createElement("div");
            const category = document.createElement("span");
            category.className = "event-category";
            category.textContent = event.categoryLabel;
            const title = document.createElement("h4");
            const link = document.createElement("a");
            link.className = "event-link";
            link.href = Eventify.detailsUrl(event);
            link.textContent = event.title;
            title.appendChild(link);
            const when = Eventify.infoLine("clock", Eventify.formatTime(event));
            const where = Eventify.infoLine("pin", event.location);
            const price = Eventify.infoLine("tag", Eventify.formatPrice(event));

            info.append(category, title, when, where, price);
            if (Number(event.price) > 0 && !event.isFree && !Eventify.isPast(event)) {
                const buy = document.createElement("a");
                buy.className = "small-button";
                buy.href = Eventify.detailsUrl(event);
                buy.textContent = "Buy Ticket";
                info.appendChild(buy);
            }
            info.appendChild(Eventify.planButton(event, renderSelectedDay));
            item.append(img, info);
            selectedEvents.appendChild(item);
        });
    }

    document.getElementById("prevMonth").addEventListener("click", function () {
        viewMonth--;
        if (viewMonth < 0) { viewMonth = 11; viewYear--; }
        renderCalendar();
    });

    document.getElementById("nextMonth").addEventListener("click", function () {
        viewMonth++;
        if (viewMonth > 11) { viewMonth = 0; viewYear++; }
        renderCalendar();
    });

    renderCalendar();
    renderSelectedDay();
})();
