// Mock user ID
const userId = 1;

// Mock data functions
function getNextRide() {
    // Randomly return a ride or not
    if (Math.random() > 0.5) {
        return {
            status: 'confirmed',
            pickupEtaMinutes: Math.floor(Math.random() * 20) + 5,
            pickupTime: new Date(Date.now() + 3600000).toISOString(),
            driverName: 'John Doe',
            driverLocation: 'Nearby'
        };
    } else {
        return { message: 'No upcoming rides' };
    }
}

function getWayPoints() {
    const balance = parseInt(localStorage.getItem('balance') || '150');
    const lifetime = parseInt(localStorage.getItem('lifetime') || '500');
    return { balance, lifetimeEarned: lifetime };
}

function getBlessingOfTheDay() {
    const today = new Date().toISOString().split('T')[0];
    return {
        dateISO: today,
        text: 'This is the day that the Lord has made; let us rejoice and be glad in it. (Psalm 118:24)',
        source: 'Psalm 118:24'
    };
}

function getDropOfTheDay() {
    const today = new Date().toISOString().split('T')[0];
    const answered = localStorage.getItem(`quiz_${today}`) === 'answered';
    return {
        dateISO: today,
        question: 'What is the capital of France?',
        choices: ['London', 'Berlin', 'Paris', 'Madrid'],
        correctIndex: 2,
        pointsAward: 10,
        answered
    };
}

function getReferral() {
    const myCode = localStorage.getItem('myCode') || 'ABC123';
    localStorage.setItem('myCode', myCode);
    return {
        myCode,
        shareUrl: `https://straightway.app/refer?c=${myCode}`
    };
}

// Update UI functions
function updateNextRide(data) {
    const el = document.getElementById('next-ride-value');
    el.textContent = data.pickupEtaMinutes ? `${data.pickupEtaMinutes} min` : '—';
}

function updateWayPoints(data) {
    document.getElementById('waypoints-value').textContent = `${data.balance} pts`;
}

function updateBlessing(data) {
    // No right value
}

function updateDrop(data) {
    // No right value
}

function updateReferral(data) {
    // No right value
}

// Load dashboard
function loadDashboard() {
    updateNextRide(getNextRide());
    updateWayPoints(getWayPoints());
    updateBlessing(getBlessingOfTheDay());
    updateDrop(getDropOfTheDay());
    updateReferral(getReferral());
}

// Polling
setInterval(loadDashboard, 30000);

// Initial load
loadDashboard();

// Handlers
function handleNextRide() {
    alert('Navigate to ride details');
}

function handleWayPoints() {
    alert('Open rewards page');
}

function handleReferral() {
    const url = getReferral().shareUrl;
    if (navigator.share) {
        navigator.share({ url });
    } else {
        alert('Share URL: ' + url);
    }
}

function navigate(page) {
    alert(`Navigate to ${page}`);
}

// Modal variables
let modalSelectedChoice = null;

function showBlessingSheet() {
    const data = getBlessingOfTheDay();
    document.getElementById('modal-blessing-text').textContent = data.text;
    document.getElementById('blessing-modal').classList.add('show');
}

function showDropSheet() {
    const data = getDropOfTheDay();
    document.getElementById('modal-question').textContent = data.question;
    const choicesEl = document.getElementById('modal-choices');
    choicesEl.innerHTML = '';
    data.choices.forEach((choice, index) => {
        const btn = document.createElement('button');
        btn.className = 'modal-choice';
        btn.textContent = choice;
        btn.onclick = () => selectModalChoice(index);
        choicesEl.appendChild(btn);
    });
    document.getElementById('modal-answer-btn').style.display = data.answered ? 'none' : 'block';
    document.getElementById('modal-result').textContent = data.answered ? 'Already answered today.' : '';
    document.getElementById('drop-modal').classList.add('show');
}

function selectModalChoice(index) {
    document.querySelectorAll('.modal-choice').forEach((el, i) => {
        el.classList.toggle('selected', i === index);
    });
    modalSelectedChoice = index;
}

function closeModal() {
    document.getElementById('blessing-modal').classList.remove('show');
    document.getElementById('drop-modal').classList.remove('show');
    modalSelectedChoice = null;
}

// Modal share blessing
document.getElementById('modal-share-blessing').onclick = () => {
    const text = document.getElementById('modal-blessing-text').textContent;
    if (navigator.share) {
        navigator.share({ text });
    } else {
        alert('Share: ' + text);
    }
};

// Modal answer
document.getElementById('modal-answer-btn').onclick = () => {
    if (modalSelectedChoice === null) return;
    const today = new Date().toISOString().split('T')[0];
    if (localStorage.getItem(`quiz_${today}`) === 'answered') {
        document.getElementById('modal-result').textContent = 'Already answered today.';
        return;
    }
    const drop = getDropOfTheDay();
    const correct = modalSelectedChoice === drop.correctIndex;
    if (correct) {
        const balance = parseInt(localStorage.getItem('balance') || '150') + drop.pointsAward;
        localStorage.setItem('balance', balance);
        localStorage.setItem('lifetime', parseInt(localStorage.getItem('lifetime') || '500') + drop.pointsAward);
        document.getElementById('modal-result').textContent = `Correct! +${drop.pointsAward} points.`;
    } else {
        document.getElementById('modal-result').textContent = 'Incorrect. Try again tomorrow.';
    }
    localStorage.setItem(`quiz_${today}`, 'answered');
    document.getElementById('modal-answer-btn').style.display = 'none';
    loadDashboard();
};