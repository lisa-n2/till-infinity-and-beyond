
// ==================================
// 1. FIND OUR HTML ELEMENTS
// ==================================

const envelope = document.getElementById("envelope");

const button = document.getElementById("openButton");

const reveal = document.getElementById("reveal");

const enterButton = document.getElementById("enterGarden");

const main = document.querySelector(".invitation");


const invitationOpening =
    document.getElementById("invitationOpening");


// Track the current invitation stage

let invitationStage = "closed";

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// ==================================
// 2. OPEN THE INVITATION
// ==================================

function openInvitation() {

    if (invitationStage !== "closed") {
        return;
    }

    invitationStage = "opening";

    envelope.classList.add("open");

    envelope.setAttribute("aria-expanded", "true");

    button.disabled = true;

    // Wait for the letter to emerge

    setTimeout(function () {

        invitationStage = "opened";

        button.textContent = "Your garden awaits ♡";

        button.disabled = false;

        button.focus();

    }, reducedMotion ? 0 : 1400);

}


// ==================================
// 3. REVEAL THE TREASURE MAP
// ==================================

function showTreasureMap() {

    if (invitationStage !== "opened") {
        return;
    }

    invitationStage = "transitioning";

    button.disabled = true;

    // Fade away the opening screen

    invitationOpening.classList.add("leaving");

    setTimeout(function () {

        // Remove the opening screen

        invitationOpening.hidden = true;
        main.classList.add("map-stage");

        // Reveal the treasure map

        reveal.classList.add("visible");

        reveal.setAttribute("aria-hidden", "false");

        invitationStage = "map";

        window.scrollTo(0, 0);

        enterButton.focus({
            preventScroll: true
        });

    }, reducedMotion ? 0 : 600);

}


// ==================================
// 4. BUTTON AND ENVELOPE CLICKS
// ==================================

button.addEventListener("click", function () {

    if (invitationStage === "closed") {

        openInvitation();

    } else if (invitationStage === "opened") {

        showTreasureMap();

    }

});

envelope.addEventListener("click", openInvitation);


// ==================================
// 5. KEYBOARD ACCESS
// ==================================

envelope.addEventListener("keydown", function (event) {

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        openInvitation();

    }

});


// ==================================
// 6. ENTER THE GARDEN
// ==================================

enterButton.addEventListener("click", function () {

    if (invitationStage !== "map") {
        return;
    }

    invitationStage = "garden";

    enterButton.disabled = true;

    // Fade out the treasure map

    document.body.classList.add("fade-out");

    setTimeout(function () {

        main.classList.remove("map-stage");

        main.classList.add("entered");

        history.replaceState(null, "", "#meadow");

        requestAnimationFrame(centreMeadow);

        reveal.setAttribute("aria-hidden", "true");

        window.scrollTo(0, 0);

        document.body.classList.remove("fade-out");

    }, reducedMotion ? 0 : 700);

});

/* ==============================
   FLOWER LOVE NOTES
============================== */

const flowerMessages = {
    "hibiscus": {
        title: "Miss Hibiscus 🌺",
        message: "Of all the flowers in the world, this one will always remind me of you."
    },

    "protea": {
        title: "Protea",
        message: "This one has Greek roots, just like you! So I guess this one's for all your transformations, big and small. I hope you never stop discovering new versions of yourself. ♡"
    },

    "bougainvillea": {
        title: "Bougainvillea",
        message: "I saw these flowers and thought they were beautiful. And naturally, I wanted you to have them. ♡"
    },

    "jasmine": {
        title: "νυχτολούλουδο",
        message: "Funny how a flower can hold an entire memory. For me, νυχτολούλουδο will always smell like summer evenings, bike rides around the island, and being close to you. ♡"
    },

    "tiger-lily": {
        title: "Tiger Lily",
        message: "For your adventurous spirit and all the places we'll discover together."
    },

    "sunflower": {
        title: "Sunflower",
        message: "Remember when you got yellow on that personality test? You're basically sunshine in human form.There's something so beautiful about the way you approach life with playfulness and optimism. I hope you never lose that part of yourself. The world is brighter with it, and so is mine."
    },

    "orchid": {
        title: "Orchid",
        message: "Some things are simply one of a kind. Like you.Orchids are apparently a symbol of rare beauty, so naturally I had to get one for my rare little specimen. 😂"
    },

    "carnation": {
        title: "Carnation",
        message: "This one's a little thank you. For the laughs, the adventures, the silly conversations, and all the little things you do that make my days better. I notice more than you think. ♡"
    },

    "calla-lily": {
        title: "Calla Lily",
        message: "Calla lilies symbolize new beginnings, and I like that. There's still so much of life we haven't experienced, so many places we haven't seen, and so many memories we haven't made. I hope we get to discover a whole lot of them together. "
    },

    "balloon-flower": {
        title: "Balloon Flower",
        message: "A tiny balloon flower for a love that's anything but tiny. To infinity and beyond, my favourite human. "
    },

    "venus-flytrap": {
        title: "Venus Flytrap",
        message: "Psst... between you and me, I think this one's plotting something. I've caught it looking at the other flowers suspiciously. Keep an eye on it, will you? 👀"
    },

    "spider-lily": {
        title: "Spider Lily",
        message: "Well, well, well... look what you've found!(an easter egg aka my tattoo) No matter how far life takes us, there will always be a little piece of me with you."
    }
};

const flowerNote = document.getElementById("flowerNote");
const noteTitle = document.getElementById("noteTitle");
const noteMessage = document.getElementById("noteMessage");
const closeNote = document.getElementById("closeNote");

const flowers = document.querySelectorAll(".garden-flower");

let previousFocus = null;
// ==================================
// FLOWER DISCOVERY JOURNAL
// ==================================

const journalToggle =
    document.getElementById("journalToggle");

const journalPanel =
    document.getElementById("journalPanel");

const journalGrid =
    document.getElementById("journalGrid");

const flowerCount =
    document.getElementById("flowerCount");

const journalProgress =
    document.getElementById("journalProgress");

const journalProgressFill =
    document.getElementById("journalProgressFill");

const journalMessage =
    document.getElementById("journalMessage");

const flowerTypes = Object.keys(flowerMessages);

const totalFlowers = flowerTypes.length;


// Load previously discovered flowers

let savedDiscoveries = [];

try {

    const saved = JSON.parse(
        localStorage.getItem("discoveredFlowers") || "[]"
    );

    if (Array.isArray(saved)) {
        savedDiscoveries = saved;
    }

} catch (error) {

    console.warn("Could not load flower discoveries.");

}

const discoveredFlowers = new Set(
    savedDiscoveries.filter(type =>
        flowerTypes.includes(type)
    )
);


// ==================================
// OPEN AND CLOSE THE JOURNAL
// ==================================

journalToggle.addEventListener("click", function () {

    journalPanel.hidden = !journalPanel.hidden;

    journalToggle.setAttribute(
        "aria-expanded",
        String(!journalPanel.hidden)
    );

});


// ==================================
// UPDATE THE JOURNAL
// ==================================

function updateJournal() {

    const count = discoveredFlowers.size;

    flowerCount.textContent =
        count + "/" + totalFlowers;

    journalProgress.textContent =
        count + " of " + totalFlowers +
        " flowers discovered";

    journalProgressFill.style.width =
        (count / totalFlowers * 100) + "%";

    journalGrid.replaceChildren();


    flowerTypes.forEach(function (type) {

        const isDiscovered =
            discoveredFlowers.has(type);

        const entry = document.createElement("div");

        entry.classList.add("journal-flower");

        const icon = document.createElement("div");

        icon.classList.add("journal-flower-icon");

        const name = document.createElement("span");

        name.classList.add("journal-flower-name");


        if (isDiscovered) {

            entry.classList.add("discovered");

            const originalImage =
                document.querySelector(
                    ".garden-flower." + type + " img"
                );

            if (originalImage) {

                const image = document.createElement("img");

                image.src = originalImage.src;

                image.alt = "";

                icon.appendChild(image);

            } else {

                icon.textContent = "✿";

            }

            name.textContent =
                flowerMessages[type].title;

        } else {

            icon.textContent = "?";

            name.textContent = "Undiscovered";

        }

        entry.appendChild(icon);

        entry.appendChild(name);

        journalGrid.appendChild(entry);

    });


    if (count === totalFlowers) {

        journalMessage.textContent =
            "You've found every little piece of love. ♡";

    } else {

        journalMessage.textContent =
            "There are little pieces of love hidden everywhere.";

    }

}


// ==================================
// DISCOVER A FLOWER
// ==================================

function discoverFlower(type) {

    if (discoveredFlowers.has(type)) {
        return;
    }

    discoveredFlowers.add(type);

    try {

        localStorage.setItem(
            "discoveredFlowers",
            JSON.stringify([...discoveredFlowers])
        );

    } catch (error) {

        console.warn("Could not save flower discoveries.");

    }

    updateJournal();

}


// Initialise the journal

updateJournal();

flowers.forEach(function(flower) {
    flower.setAttribute("role", "button");
    flower.setAttribute("tabindex", "0");

    const flowerType = Object.keys(flowerMessages).find(function(type) {
        return flower.classList.contains(type);
    });

    if (!flowerType) return;

    flower.setAttribute(
        "aria-label",
        "Read the " + flowerMessages[flowerType].title + " note"
    );

    function showNote() {

        discoverFlower(flowerType);
        previousFocus = document.activeElement;

        noteTitle.textContent = flowerMessages[flowerType].title;
        noteMessage.textContent = flowerMessages[flowerType].message;

        flowerNote.classList.add("visible");
        flowerNote.setAttribute("aria-hidden", "false");
        closeNote.focus();
    }

    flower.addEventListener("click", showNote);

    flower.addEventListener("keydown", function(event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            showNote();
        }
    });
});

function hideNote() {
    flowerNote.classList.remove("visible");
    flowerNote.setAttribute("aria-hidden", "true");

    if (previousFocus) previousFocus.focus();
}

closeNote.addEventListener("click", hideNote);

flowerNote.addEventListener("click", function(event) {
    if (event.target === flowerNote) {
        hideNote();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" &&
        flowerNote.classList.contains("visible")) {
        hideNote();
    }
});

/* Meadow to Woodland transition */

const followPath = document.querySelector(".follow-path");
const pageTransition = document.getElementById("pageTransition");

if (followPath && pageTransition) {
    followPath.addEventListener("click", function(event) {
        event.preventDefault();

        const destination = followPath.href;

        pageTransition.classList.add("active");

        setTimeout(function() {
            window.location.href = destination;
        }, 700);
    });
}

/* ========================================
   PANORAMIC MEADOW
======================================== */

const meadowViewport = document.getElementById("meadowViewport");

function centreMeadow() {
    if (!meadowViewport) return;

    meadowViewport.scrollLeft =
        (meadowViewport.scrollWidth -
         meadowViewport.clientWidth) / 2;
}

/* ========================================
   DIRECT MEADOW ACCESS
======================================== */

if (window.location.hash === "#meadow") {

    invitationStage = "garden";

    invitationOpening.hidden = true;

    main.classList.remove("map-stage");
    main.classList.add("entered");

    reveal.setAttribute("aria-hidden", "true");

    window.scrollTo(0, 0);

    window.addEventListener("load", function () {

        centreMeadow();

        requestAnimationFrame(function () {
            document.body.classList.add("meadow-ready");
        });

    });

}
