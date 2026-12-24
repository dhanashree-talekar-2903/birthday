function scrollToMemories() {
    document.getElementById("memories").scrollIntoView({
        behavior: "smooth"
    });
}

// Birthday countdown
function updateCountdown() {

    const birthday = new Date("2027-02-22T00:00:00").getTime();

    const now = new Date().getTime();

    const difference = birthday - now;

    const countdown = document.getElementById("countdown");

    if (difference <= 0) {
        countdown.innerHTML = "🎉 Happy Birthday, Little Princess! 👑";
        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    countdown.innerHTML =
        days + " Days <br>" +
        hours + " Hours : " +
        minutes + " Minutes : " +
        seconds + " Seconds";
}

updateCountdown();

setInterval(updateCountdown, 1000);


// Surprise button
function showSurprise() {

    document.getElementById("surprise").innerHTML =
        "🎉🎂 Happy Birthday, My Little Princess! 👑💗 " +
        "You are our biggest blessing! ✨";

}