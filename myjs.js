function checkDays() {
    event.preventDefault();

    let bday = document.getElementById("bday").value;
    let msg = document.getElementById("msg");

    if (bday === "") {
        alert("Please select your birthday date");
        msg.innerHTML = "";
        return;
    }

    let today = new Date();
    let thisYear = today.getFullYear();

    let userBday = new Date(bday);

    // Invalid date check
    if (isNaN(userBday.getTime())) {
        msg.innerHTML = "This birth date is invalid";
        return;
    }

    // If user entered a future year → invalid
    if (userBday.getFullYear() > thisYear) {
        msg.innerHTML = "This birth date is invalid";
        return;
    }

    // Set birthday to this year
    userBday.setFullYear(thisYear);

    // If birthday already passed → next year
    if (userBday < today) {
        userBday.setFullYear(thisYear + 1);
    }

    let diff = userBday - today;
    let daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));

    if (daysLeft === 0) {
        msg.innerHTML = "🎉 Today is your Birthday! Happy Birthday! 🎂";
    } else if (daysLeft === 1) {
        msg.innerHTML = "1 day is left for your birthday";
    } else {
        msg.innerHTML = daysLeft + " days is left for your birthday";
    }
}
