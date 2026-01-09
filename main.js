console.log("بارت1 ما قبل رمضان ");
window.onscroll = function() {
    updateProgressBar();
};

function updateProgressBar() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById("progressBar").style.width = scrolled + "%";
}
let count = localStorage.getItem('tasbeehCount') || 0;
let total = localStorage.getItem('totalTasbeeh') || 0;
const dhikrs = ["سبحان الله", "الحمد لله", "لا إله إلا الله", "الله أكبر"];
let dhikrIndex = 0;

const circle = document.querySelector('.progress-ring__circle');
const radius = circle.r.baseVal.value;
const circumference = radius * 2 * Math.PI;

circle.style.strokeDasharray = `${circumference} ${circumference}`;
circle.style.strokeDashoffset = circumference;

function setProgress(percent) {
    const offset = circumference - (percent / 33 * circumference);
    circle.style.strokeDashoffset = offset;
}

function incrementCounter() {
    count++;
    total++;
    updateDisplay();
    if (navigator.vibrate) navigator.vibrate(50);

    if (count > 34) count = 1; 
    
    setProgress(count);
}

function updateDisplay() {
    document.getElementById('count').innerText = count;
    document.getElementById('total').innerText = total;
    localStorage.setItem('tasbeehCount', count);
    localStorage.setItem('totalTasbeeh', total);
}

function resetCounter() {
    if(confirm("هل تريد تصغير العداد؟")) {
        count = 0;
        updateDisplay();
        setProgress(0);
    }
}

function changeDhikr() {
    dhikrIndex = (dhikrIndex + 1) % dhikrs.length;
    document.getElementById('current-dhikr').innerText = dhikrs[dhikrIndex];
}


updateDisplay();
