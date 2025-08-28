let homescore = document.getElementById("home-score");
let guestscore = document.getElementById("guest-score");

let homepoints = 0;
let guestpoints = 0;

function add1home() {
    homepoints += 1;
    document.getElementById("home-score").textContent = homepoints;
}
function add2home() {
    homepoints += 2;
    document.getElementById("home-score").textContent = homepoints;


}
function add3home() {
    homepoints += 3;
    document.getElementById("home-score").textContent = homepoints;
}

function add1guest() {
    guestpoints += 1;
    document.getElementById("guest-score").textContent = guestpoints;
}

function add2guest() {
    guestpoints += 2;
    document.getElementById("guest-score").textContent = guestpoints;
}

function add3guest() {
    guestpoints += 3;
    document.getElementById("guest-score").textContent = guestpoints;
}


