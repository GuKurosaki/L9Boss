const SHEET_URL = 'https://docs.google.com/spreadsheets/d/1UjWeQHirs_nP0IuJLXIaUKII86D504ZTTE3s8STm5VY/export?format=csv&gid=363181392';

document.addEventListener('DOMContentLoaded', () => {
    fetchBossData();
    // Refresh data every 5 minutes to stay in sync
    setInterval(fetchBossData, 5 * 60 * 1000);
});

async function fetchBossData() {
    const loadingEl = document.getElementById('loading');
    const errorEl = document.getElementById('error-message');
    const gridEl = document.getElementById('boss-grid');

    try {
        const response = await fetch(SHEET_URL);
        if (!response.ok) throw new Error('Network response was not ok');
        const text = await response.text();

        const bosses = parseCSV(text);

        loadingEl.classList.add('hidden');
        gridEl.innerHTML = '';

        // Initial render
        processBossUpdates(bosses, true);

        // Start countdown loop
        if (window.timerInterval) clearInterval(window.timerInterval);
        window.timerInterval = setInterval(() => processBossUpdates(bosses, false), 1000);

    } catch (error) {
        console.error('Error fetching data:', error);
        loadingEl.classList.add('hidden');
        errorEl.classList.remove('hidden');
    }
}

function parseCSV(text) {
    const lines = text.split('\n');
    const bosses = [];

    // Skip header (index 0)
    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        // Parse CSV line handling quotes
        const row = parseCSVLine(line);

        // Expected columns based on inspection:
        // 0: Thai Name, 1: Eng Name, 2: Level, 3: Spawn Time

        const nameTh = row[0];
        const nameEn = row[1];
        const level = row[2];
        const spawnTimeString = row[3];

        if (nameTh && spawnTimeString) {
            const spawnDate = parseDateString(spawnTimeString);
            if (spawnDate) {
                bosses.push({
                    nameTh,
                    nameEn,
                    level,
                    spawnDate,
                    originalTime: spawnTimeString
                });
            }
        }
    }
    return bosses;
}

function parseCSVLine(text) {
    // Simple state machine parser for CSV to handle quotes containing commas
    const result = [];
    let cell = '';
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
        const char = text[i];

        if (char === '"') {
            inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
            result.push(cell.trim());
            cell = '';
        } else {
            cell += char;
        }
    }
    result.push(cell.trim());
    return result.map(c => c.replace(/^"|"$/g, '').trim()); // Clean surrounding quotes
}

function parseDateString(dateStr) {
    // Format: "DD/MM/YYYY, HH:mm" or "DD/MM/YYYY HH:mm"
    // Remove extra quotes just in case
    const cleanStr = dateStr.replace(/"/g, '').trim();

    // Regex to split date and time parts
    // Supports 05/10/2025, 22:25
    const match = cleanStr.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})[,]*\s+(\d{1,2}):(\d{1,2})/);

    if (match) {
        const [_, day, month, year, hour, minute] = match;
        // Month is 0-indexed in JS Date
        return new Date(year, month - 1, day, hour, minute);
    }
    return null;
}

function processBossUpdates(bosses, forceSort = false) {
    const now = new Date();
    let needsSort = forceSort;

    // Check for status changes that require re-sorting
    if (!needsSort) {
        // If the array is already sorted, we just check if any item violates the sort order?
        // Actually, just check if any future boss became past.
        // Or simpler: check if the first boss (index 0) is now in the past. 
        // If the first boss is past, it must move to the bottom, so sort is needed.
        // Since future bosses are sorted by time, the one to spawn next is always at index 0 (of the future set).
        // If index 0 is future, no sort needed (unless new data come in).
        // If index 0 is past, sort needed.
        // Note: We need to handle the case where ALL are past, but that's fine.

        // Find the first "Future" boss in the current sorted array?
        // Actually, let's just use a simple heuristic:
        // Iterate and see if any state changed from cached state?
        // Let's just calculate 'needsSort' by checking if the sort order would change.
        // But sorting is cheap for 50 items. DOM is expensive.

        // Let's copy and sort, compare order? Too heavy?
        // Optimization: Just check if the top scheduled boss has spawned.

        const firstBoss = bosses[0];
        if (firstBoss) {
            const diff = firstBoss.spawnDate - now;
            // If the top boss (featured) is now past (and wasn't sorted as past yet? wait)
            // If the list was correctly sorted, 'firstBoss' should be the closest Future boss.
            // If diff <= 0, it means it just became Past. So we need to resort.
            // BUT, if all bosses are Past, firstBoss will be the most recent Past boss. diff <= 0.
            // In that case, we don't need to resort (order is stable).

            // To differentiate: Check if there are ANY future bosses.
            // If there are future bosses, the first element MUST be a future boss.
            // If the first element is Past, but there exists a Future boss elsewhere, RE-SORT!

            const hasFuture = bosses.some(b => (b.spawnDate - now) > 0);
            const firstIsPast = (firstBoss.spawnDate - now) <= 0;

            if (hasFuture && firstIsPast) {
                needsSort = true;
            }
        }
    }

    if (needsSort) {
        sortBosses(bosses, now);
        renderGridStructure(bosses, now);
    } else {
        updateGridVisuals(bosses, now);
    }
}

function sortBosses(bosses, now) {
    bosses.sort((a, b) => {
        const diffA = a.spawnDate - now;
        const diffB = b.spawnDate - now;

        // If both are future, sort by closest
        if (diffA > 0 && diffB > 0) return diffA - diffB;

        // If both are past, sort by most recent (descending)
        if (diffA <= 0 && diffB <= 0) return diffB - diffA;

        // Future comes before past
        return diffA > 0 ? -1 : 1;
    });
}

function renderGridStructure(bosses, now) {
    const gridEl = document.getElementById('boss-grid');
    const existingCards = new Map();
    gridEl.querySelectorAll('.boss-card').forEach(card => {
        existingCards.set(card.dataset.bossName, card);
    });

    const fragment = document.createDocumentFragment();

    bosses.forEach((boss, index) => {
        let card = existingCards.get(boss.nameTh);
        const isFeatured = index === 0;

        if (!card) {
            card = createBossCardElement(boss, isFeatured);
        } else {
            // Detach from current position to move to fragment (reorder effect)
            existingCards.delete(boss.nameTh);
        }

        // Ensure visual state is correct immediately
        updateBossCardElement(card, boss, now, isFeatured);
        fragment.appendChild(card);
    });

    existingCards.forEach(card => card.remove());
    gridEl.appendChild(fragment);
}

function updateGridVisuals(bosses, now) {
    const gridEl = document.getElementById('boss-grid');

    // We assume the DOM order matches valid 'bosses' arrays if we didn't re-sort.
    // But to be safe and robust, look up by ID.
    // Actually, iterating the array and finding the element is O(N*Lookup).
    // O(N) lookup with Map or querySelector is fine for N=50.
    // Even faster: The DOM children order corresponds to 'bosses' array order roughly?
    // If we didn't sort, yes. 

    // Let's use name lookup to be safe.
    bosses.forEach((boss, index) => {
        // Query selector is slightly slow in loop? 
        // Add ID to card for faster access? Or just use dataset which is querySelector.
        // Optimization: Cache standard map?
        // Let's just use querySelector, it's fast enough for 50 elements.

        const card = gridEl.querySelector(`.boss-card[data-boss-name="${boss.nameTh}"]`); // Quotes for names with spaces?
        if (card) {
            updateBossCardElement(card, boss, now, index === 0);
        }
    });
}

function createBossCardElement(boss, isFeatured) {
    const div = document.createElement('div');
    div.classList.add('boss-card'); // Add base class
    div.dataset.bossName = boss.nameTh;

    // Initial content structure
    div.innerHTML = `
        <div class="boss-header">
            <div class="boss-name-group">
                <h2>${boss.nameTh}</h2>
                ${boss.nameEn ? `<span class="boss-name-en">${boss.nameEn}</span>` : ''}
            </div>
            <span class="boss-level">Lv. ${boss.level}</span>
        </div>
        <div class="boss-timer-container">
            <span class="timer-label"></span>
            <div class="countdown"></div>
            <span class="spawn-time">เวลาเกิด: ${formatTime(boss.spawnDate)}</span>
        </div>
    `;

    // Set initial classes and values
    updateBossCardElement(div, boss, new Date(), isFeatured);
    return div;
}

function updateBossCardElement(card, boss, now, isFeatured) {
    const diff = boss.spawnDate - now;
    const isPast = diff <= 0;
    const isUrgent = diff > 0 && diff < 15 * 60 * 1000;

    // Update classes
    card.classList.toggle('past', isPast);
    card.classList.toggle('featured', isFeatured);

    const label = card.querySelector('.timer-label');
    const countdown = card.querySelector('.countdown');

    label.textContent = isPast ? 'สถานะ' : 'จะเกิดในอีก';
    countdown.classList.toggle('urgent', isUrgent);

    let timeDisplay = '';

    if (isPast) {
        const passedMs = Math.abs(diff);
        const hours = Math.floor(passedMs / (1000 * 60 * 60));
        const mins = Math.floor((passedMs % (1000 * 60 * 60)) / (1000 * 60));
        timeDisplay = `เกิดแล้ว ${hours > 0 ? hours + ' ชม. ' : ''}${mins} นาที`;
    } else {
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((diff % (1000 * 60)) / 1000);
        timeDisplay = `${pad(hours)}:${pad(mins)}:${pad(secs)}`;
    }

    // Only update text if changed (though browser optimizes this usually)
    if (countdown.textContent !== timeDisplay) {
        countdown.textContent = timeDisplay;
    }
}

function pad(num) {
    return num.toString().padStart(2, '0');
}

function formatTime(date) {
    const day = pad(date.getDate());
    const month = pad(date.getMonth() + 1);
    const year = date.getFullYear();
    return `${day}/${month}/${year} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
