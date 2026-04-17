const CONTROL_CHARS = "0123456789ABCDEFHJKLMNPRSTUVWXY";
const statusEl = document.getElementById("status");

document.getElementById("generate").addEventListener("click", async () => {
    let stored = await chrome.storage.local.get(["dob"]);
    let dob;

    if (!stored.dob) {
        dob = get18YearsAgo();
    } else {
        dob = new Date(stored.dob);
    }

    if (ageInYears(dob) > 50) {
        dob = get18YearsAgo();
    }

    const ssn = generateSSN(dob);

    await navigator.clipboard.writeText(ssn);

    // UI feedback 
    statusEl.textContent = `Copied to the clipboard: ${ssn}`;

    // Increment DOB
    dob.setDate(dob.getDate() + 1);
    await chrome.storage.local.set({ dob: dob.toISOString() });
});

function get18YearsAgo() {
    const d = new Date();
    d.setFullYear(d.getFullYear() - 18);
    return d;
}

function ageInYears(date) {
    const now = new Date();
    let age = now.getFullYear() - date.getFullYear();
    const m = now.getMonth() - date.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < date.getDate())) {
        age--;
    }
    return age;
}

function generateSSN(date) {
    const dd = String(date.getDate()).padStart(2, "0");
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const yy = String(date.getFullYear()).slice(-2);

    const centurySign = getCenturySign(date.getFullYear());

    // Individual number: 002–899
    const individual = String(getRandomInt(2, 899)).padStart(3, "0");

    const base = `${dd}${mm}${yy}${individual}`;

    const checksumIndex = parseInt(base) % 31;
    const checksum = CONTROL_CHARS[checksumIndex];

    return `${dd}${mm}${yy}${centurySign}${individual}${checksum}`;
}

function getCenturySign(year) {
    if (year >= 2000) return "A";
    if (year >= 1900) return "-";
    return "+";
}

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
