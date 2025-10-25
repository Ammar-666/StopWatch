var hours = 0;
var minutes = 0;
var seconds = 0;

var display = document.getElementById('display');
var timer = null;

function stopwatch() {
    seconds++;

    if (seconds === 60) {
        seconds = 0;
        minutes++;
        if (minutes === 60) {
            minutes = 0;
            hours++;
        }
    }

    var h = hours < 10 ? "0" + hours : hours;
    var m = minutes < 10 ? "0" + minutes : minutes;
    var s = seconds < 10 ? "0" + seconds : seconds;

    display.textContent = h + ":" + m + ":" + s;
}

document.getElementById('startBtn').onclick = function() {
    if (timer !== null) clearInterval(timer);
    timer = setInterval(stopwatch, 1000);
};

document.getElementById('stopBtn').onclick = function() {
    clearInterval(timer);
};

document.getElementById('resetBtn').onclick = function() {
    clearInterval(timer);
    hours = 0;
    minutes = 0;
    seconds = 0;
    display.textContent = "00:00:00";
};
