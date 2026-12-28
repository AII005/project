// EVENTIFY - My Planner page (İbrahim). Plans are saved with localStorage.
(function () {
    const planList = document.getElementById("planList");
    const emptyPlanner = document.getElementById("emptyPlanner");

    // Turn a stored planner item into display details (saved event or custom plan).
    function details(item) {
        if (item.eventId) {
            const event = Eventify.getEvent(item.eventId);
            if (!event) return null;
            return {title: event.title, date: event.date, location: event.location,
                budget: event.price || 0,
                dateText: Eventify.formatEventDate(event), priceText: Eventify.formatPrice(event),
                past: Eventify.isPast(event), label: event.categoryLabel, image: event.image, event: event};
        }
        const budget = Number(item.budget) || 0;
        return {title: item.title, date: item.date, location: item.location || "",
            budget: budget, dateText: Eventify.formatDate(item.date),
            priceText: budget ? Eventify.formatMoney(budget) : "Free",
            past: new Date(item.date) <= new Date(), label: "MY PLAN", image: null, event: null};
    }

    function updateItem(key, changes) {
        const items = Eventify.loadPlanner().map(item => item.key === key ? Object.assign(item, changes) : item);
        Eventify.savePlanner(items);
    }

    function removeItem(key) {
        Eventify.savePlanner(Eventify.loadPlanner().filter(item => item.key !== key));
        Eventify.showToast("Removed from My Planner");
        render();
    }

    // Download a .ics file so the plan can be added to Google/Apple/Outlook calendars.
    function downloadIcs(info) {
        const start = new Date(info.date);
        const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
        // Commas and semicolons have a special meaning in .ics files.
        const escapeText = text => text.replace(/([\\;,])/g, "\\$1");
        const stamp = d => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
        const ics = [
            "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//EVENTIFY//Planner//EN",
            "BEGIN:VEVENT",
            "UID:" + Date.now() + "@eventify",
            "DTSTAMP:" + stamp(new Date()),
            // Events without an announced time become all-day entries.
            ...(info.event && info.event.timeTba
                ? ["DTSTART;VALUE=DATE:" + info.event.date.slice(0, 10).replace(/-/g, "")]
                : ["DTSTART:" + stamp(start), "DTEND:" + stamp(end)]),
            "SUMMARY:" + escapeText(info.title),
            "LOCATION:" + escapeText(info.location),
            "END:VEVENT", "END:VCALENDAR"
        ].join("\r\n");
        const link = document.createElement("a");
        link.href = URL.createObjectURL(new Blob([ics], {type: "text/calendar"}));
        link.download = info.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase() + ".ics";
        link.click();
        URL.revokeObjectURL(link.href);
    }

    function render() {
        const rows = Eventify.loadPlanner()
            .map(item => ({item: item, info: details(item)}))
            .filter(row => row.info)
            .sort((a, b) => new Date(a.info.date) - new Date(b.info.date));

        document.getElementById("statTotal").textContent = rows.length;
        document.getElementById("statUpcoming").textContent =
            rows.filter(row => !row.item.done && !row.info.past).length;
        document.getElementById("statDone").textContent = rows.filter(row => row.item.done).length;
        const totalBudget = rows.reduce((sum, row) => sum + row.info.budget, 0);
        const budgetSummary = document.getElementById("statBudget");
        budgetSummary.textContent = totalBudget >= 1000000
            ? new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(totalBudget) + " TL"
            : Eventify.formatMoney(totalBudget);
        budgetSummary.title = Eventify.formatMoney(totalBudget);

        planList.innerHTML = "";
        emptyPlanner.hidden = rows.length > 0;

        rows.forEach(({item, info}) => {
            const row = document.createElement("div");
            row.className = "plan-item" + (item.done ? " done" : "");

            const check = document.createElement("input");
            check.type = "checkbox";
            check.checked = item.done;
            check.setAttribute("aria-label", "Mark " + info.title + " as attended");
            check.addEventListener("change", function () {
                updateItem(item.key, {done: check.checked});
                render();
            });

            let thumb;
            if (info.image) {
                thumb = Eventify.eventImage(info.event);
            } else {
                thumb = document.createElement("div");
                thumb.className = "custom-thumb";
                thumb.appendChild(Eventify.icon("calendar"));
            }

            const text = document.createElement("div");
            const label = document.createElement("span");
            label.className = "event-category";
            label.textContent = info.label;
            const title = document.createElement("h4");
            if (info.event) {
                const link = document.createElement("a");
                link.className = "event-link";
                link.href = Eventify.detailsUrl(info.event);
                link.textContent = info.title;
                title.appendChild(link);
            } else {
                title.textContent = info.title;
            }
            const date = Eventify.infoLine("calendar", info.dateText +
                (info.past && !item.done ? " (passed)" : ""));
            const place = document.createElement("div");
            place.className = "info-row";
            if (info.location) place.appendChild(Eventify.infoLine("pin", info.location, "span"));
            place.appendChild(Eventify.infoLine("tag", info.priceText, "span"));
            const note = document.createElement("input");
            note.className = "note-input";
            note.type = "text";
            note.placeholder = "Add a note (who's coming, what to bring...)";
            note.value = item.note || "";
            note.setAttribute("aria-label", "Note for " + info.title);
            note.addEventListener("change", function () {
                updateItem(item.key, {note: note.value.trim()});
                Eventify.showToast("Note saved");
            });
            text.append(label, title, date, place, note);

            const actions = document.createElement("div");
            actions.className = "plan-actions";
            const ics = document.createElement("button");
            ics.type = "button";
            ics.className = "outline-button small-button";
            ics.append(Eventify.icon("download"), document.createTextNode("Add to calendar"));
            ics.addEventListener("click", () => downloadIcs(info));
            const remove = document.createElement("button");
            remove.type = "button";
            remove.className = "pink-button small-button";
            remove.append(Eventify.icon("trash"), document.createTextNode("Remove"));
            remove.addEventListener("click", () => removeItem(item.key));
            actions.append(ics, remove);

            row.append(check, thumb, text, actions);
            planList.appendChild(row);
        });
    }

    document.getElementById("customPlanForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const title = document.getElementById("planTitle").value.trim();
        const date = document.getElementById("planDate").value;
        const error = document.getElementById("planError");

        if (!title || !date) {
            error.textContent = "Please enter a title and a date for your plan.";
            return;
        }
        error.textContent = "";

        const items = Eventify.loadPlanner();
        items.push({
            key: "c" + Date.now(),
            title: title,
            date: date,
            location: document.getElementById("planLocation").value.trim(),
            budget: Math.max(0, Number(document.getElementById("planBudget").value) || 0),
            done: false,
            note: ""
        });
        Eventify.savePlanner(items);
        this.reset();
        Eventify.showToast("Plan added");
        render();
    });

    render();
})();
