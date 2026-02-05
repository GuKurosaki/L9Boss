// Discord Notification State
//let discordWebhookUrl = 'https://discord.com/api/webhooks/1465348216445861909/EuXZG5qBgOKEXBEzpXBjV_Imjvhw8ZUb9q_dH8DqHCIRjWG_jH5skGsCYg9bWNODkpGd' || '';
//if(discordWebhookUrl = 'https://discord.com/api/webhooks/1465348216445861909/EuXZG5qBgOKEXBEzpXBjV_Imjvhw8ZUb9q_dH8DqHCIRjWG_jH5skGsCYg9bWNODkpGd' || ''){
// Translations
const translations = {
    th: {
        title: "Lordnine Boss Timer",
        subtitle: "เช็คเวลาเกิดบอสแบบเรียลไทม์",
        loading: "กำลังโหลดข้อมูล...",
        error: "ไม่สามารถโหลดข้อมูลได้ กรุณาลองใหม่อีกครั้ง",
        settings_title: "ตั้งค่าการแจ้งเตือน",
        settings_desc: "แจ้งเตือนเมื่อบอสเหลือเวลา 10, 5 นาที และ 1 นาที",
        save_btn: "บันทึก",
        test_btn: "ทดสอบ",
        footer_credit: "ข้อมูลจาก",
        status_past: "สถานะ",
        status_future: "จะเกิดในอีก",
        spawned: "เกิดแล้ว",
        hours: "ชม.",
        minutes: "นาที",
        spawn_time: "เวลาเกิด",
        local_time: " (เวลาเครื่อง)",
        error_detail: "Error: ",
        error_file: "⚠️ การเปิดไฟล์ HTML โดยตรง (file://) อาจทำให้โหลดข้อมูลไม่ได้เนื่องจากนโยบายความปลอดภัย<br>กรุณารันผ่าน Local Server หรืออัปโหลดขึ้น Hosting",
        alert_invalid_url: "กรุณาใส่ Discord Webhook URL ที่ถูกต้อง",
        alert_saved: "บันทึกการตั้งค่าเรียบร้อย",
        alert_test_empty: "กรุณาใส่ URL ก่อนทดสอบ",
        alert_sending: "กำลังส่ง...",
        alert_test_success: "ส่งข้อความทดสอบสำเร็จ! กรุณาเช็ค Discord",
        alert_test_fail: "ส่งข้อความไม่สำเร็จ อาจเกิดจากปัญหา CORS หรือ URL ไม่ถูกต้อง",
        discord_test_msg: "🔔 ทดสอบการแจ้งเตือนจาก Lordnine Timer",
        discord_alert_10m: "⚠️ **{boss}** (Lv.{level}) จะเกิดเวลา **{time}** เหลือเวลาอีก **10** นาที! @everyone",
        discord_alert_5m: "⚠️ **{boss}** (Lv.{level}) จะเกิดเวลา **{time}** เหลือเวลาอีก **5** นาที! @everyone",
        discord_alert_1m: "🚨 **{boss}** (Lv.{level}) จะเกิดเวลา **{time}** เหลือเวลาอีก **1** นาที! เตรียมตัวให้พร้อม! @everyone"
    },
    en: {
        title: "Lordnine Boss Timer",
        subtitle: "Real-time Boss Spawn Timer",
        loading: "Loading data...",
        error: "Unable to load data. Please try again.",
        settings_title: "Notification Settings",
        settings_desc: "Notify when boss has 10, 5, and 1 minutes left",
        save_btn: "Save",
        test_btn: "Test",
        footer_credit: "Data from",
        status_past: "Status",
        status_future: "Spawns in",
        spawned: "Spawned",
        hours: "hr",
        minutes: "min",
        spawn_time: "Spawn Time",
        local_time: " (Local Time)",
        error_detail: "Error: ",
        error_file: "⚠️ Opening HTML directly (file://) may block data loading due to security policies.<br>Please run via Local Server or upload to Hosting.",
        alert_invalid_url: "Please enter a valid Discord Webhook URL",
        alert_saved: "Settings saved",
        alert_test_empty: "Please enter URL before testing",
        alert_sending: "Sending...",
        alert_test_success: "Test message sent! Please check Discord",
        alert_test_fail: "Failed to send. May be CORS issue or invalid URL",
        discord_test_msg: "🔔 Test notification from Lordnine Timer",
        discord_alert_10m: "⚠️ **{boss}** (Lv.{level}) spawns at **{time}** - **10** minutes left! @everyone",
        discord_alert_5m: "⚠️ **{boss}** (Lv.{level}) spawns at **{time}** - **5** minutes left! @everyone",
        discord_alert_1m: "🚨 **{boss}** (Lv.{level}) spawns at **{time}** - **1** minute left! Get ready! @everyone"
    },
    ph: {
        title: "Lordnine Boss Timer",
        subtitle: "Real-time Boss Spawn Timer",
        loading: "Naglo-load ng data...",
        error: "Hindi ma-load ang data. Subukang muli.",
        settings_title: "Mga Setting ng Abiso",
        settings_desc: "Abisuhan kapag 10, 5, at 1 minuto na lang ang natitira",
        save_btn: "I-save",
        test_btn: "Subukan",
        footer_credit: "Data mula sa",
        status_past: "Katayuan",
        status_future: "Lilitaw sa",
        spawned: "Lumitaw na",
        hours: "oras",
        minutes: "min",
        spawn_time: "Oras ng Paglitaw",
        local_time: " (Lokal na Oras)",
        error_detail: "Error: ",
        error_file: "⚠️ Ang pagbubukas ng HTML nang direkta (file://) ay maaaring humarang sa pag-load ng data.<br>Pakitakbo sa Local Server o i-upload sa Hosting.",
        alert_invalid_url: "Maglagay ng wastong Discord Webhook URL",
        alert_saved: "Nai-save na ang mga setting",
        alert_test_empty: "Maglagay ng URL bago subukan",
        alert_sending: "Ipinapadala...",
        alert_test_success: "Naipadala ang mensahe! Pakitingnan ang Discord",
        alert_test_fail: "Nabigong ipadala. Maaaring isyu sa CORS o maling URL",
        discord_test_msg: "🔔 Pagsubok na abiso mula sa Lordnine Timer",
        discord_alert_10m: "⚠️ **{boss}** (Lv.{level}) lilitaw sa **{time}** - **10** minuto na lang! @everyone",
        discord_alert_5m: "⚠️ **{boss}** (Lv.{level}) lilitaw sa **{time}** - **5** minuto na lang! @everyone",
        discord_alert_1m: "🚨 **{boss}** (Lv.{level}) lilitaw sa **{time}** - **1** minuto na lang! Humanda! @everyone"
    },
    id: {
        title: "Lordnine Boss Timer",
        subtitle: "Pengatur Waktu Boss Real-time",
        loading: "Memuat data...",
        error: "Tidak dapat memuat data. Silakan coba lagi.",
        settings_title: "Pengaturan Notifikasi",
        settings_desc: "Beri tahu saat boss tersisa 10, 5, dan 1 menit",
        save_btn: "Simpan",
        test_btn: "Uji",
        footer_credit: "Data dari",
        status_past: "Status",
        status_future: "Muncul dalam",
        spawned: "Telah Muncul",
        hours: "jam",
        minutes: "mnt",
        spawn_time: "Waktu Muncul",
        local_time: " (Waktu Lokal)",
        error_detail: "Error: ",
        error_file: "⚠️ Membuka HTML secara langsung (file://) dapat memblokir pemuatan data karena kebijakan keamanan.<br>Silakan jalankan via Local Server atau unggah ke Hosting.",
        alert_invalid_url: "Masukkan URL Webhook Discord yang valid",
        alert_saved: "Pengaturan disimpan",
        alert_test_empty: "Masukkan URL sebelum menguji",
        alert_sending: "Mengirim...",
        alert_test_success: "Pesan uji terkirim! Silakan periksa Discord",
        alert_test_fail: "Gagal mengirim. Mungkin masalah CORS atau URL tidak valid",
        discord_test_msg: "🔔 Notifikasi uji dari Lordnine Timer",
        discord_alert_10m: "⚠️ **{boss}** (Lv.{level}) muncul jam **{time}** - sisa **10** menit! @everyone",
        discord_alert_5m: "⚠️ **{boss}** (Lv.{level}) muncul jam **{time}** - sisa **5** menit! @everyone",
        discord_alert_1m: "🚨 **{boss}** (Lv.{level}) muncul jam **{time}** - sisa **1** menit! Bersiaplah! @everyone"
    }
};

let currentLang = localStorage.getItem('lordnine_lang') || 'th';
let discordWebhookUrl = localStorage.getItem('lordnine_discord_webhook') || '';

function t(key) {
    return translations[currentLang][key] || translations['th'][key] || key;
}

function updateLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lordnine_lang', lang);

    // Update static text
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = t(key);
    });

    // Update dynamic content (boss grid)
    // We can rely on next render loop, but strictly we should probably re-render immediate.
    // However, the main loop runs every second.
    // Let's force a re-render of dynamic texts if needed.
    // The easiest way is to re-render the grid.
    const gridEl = document.getElementById('boss-grid');
    if (gridEl.children.length > 0) {
        // Trigger a re-render/update text in next loop, or forcing it now?
        // Since we have 'bosses' variable inside 'fetchBossData' scope... we can't easily access it here globally.
        // We can reload the page or just wait for the next second?
        // But some static labels in cards won't update automatically unless we update them.
        // Let's just reload the page for simplicity? No, that's bad UX.
        // We can expose 'bosses' data globally or just trigger a refresh.
        // Actually, let's make 'bosses' global or accessible.
    }
}
//}
//let discordWebhookUrl = localStorage.getItem('lordnine_discord_webhook') || ''; // This line is now redundant and removed.

document.addEventListener('DOMContentLoaded', () => {
    // Init Language
    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
        langSelect.value = currentLang;
        langSelect.addEventListener('change', (e) => {
            updateLanguage(e.target.value);
            // Reload data to refresh names/UI if needed (though we only have TH/EN names in data currently)
            // But we can trigger a re-render if we had the bosses data. 
            // For now, next tick will update times, but static text in cards needs update.
            // Force reload to be safe and simple
            location.reload();
        });
    }
    updateLanguage(currentLang);

    fetchBossData();
    // Refresh data every 5 minutes to stay in sync
    setInterval(fetchBossData, 5 * 60 * 1000);

    // Initialize Settings UI
    initSettingsUI();
});

function initSettingsUI() {
    const modal = document.getElementById('settings-modal');
    const openBtn = document.getElementById('open-settings');
    const closeBtn = document.getElementById('close-settings');
    const saveBtn = document.getElementById('save-settings');
    const testBtn = document.getElementById('test-webhook');
    const input = document.getElementById('discord-webhook');

    // Load saved value
    if (discordWebhookUrl) {
        input.value = discordWebhookUrl;
        //input.value ='https://discord.com/api/webhooks/1465348216445861909/EuXZG5qBgOKEXBEzpXBjV_Imjvhw8ZUb9q_dH8DqHCIRjWG_jH5skGsCYg9bWNODkpGd';
    }

    // Event Listeners
    openBtn.addEventListener('click', () => {
        modal.classList.remove('hidden');
        input.value = discordWebhookUrl; // Refresh in case changed elsewhere
        //input.value ='https://discord.com/api/webhooks/1465348216445861909/EuXZG5qBgOKEXBEzpXBjV_Imjvhw8ZUb9q_dH8DqHCIRjWG_jH5skGsCYg9bWNODkpGd';
    });

    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));

    // Close on click outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
    });

    saveBtn.addEventListener('click', () => {
        const url = input.value.trim();
        if (url && !url.startsWith('https://discord')) {
            alert(t('alert_invalid_url'));
            return;
        }
        discordWebhookUrl = url;
        localStorage.setItem('lordnine_discord_webhook', url);
        modal.classList.add('hidden');
        alert(t('alert_saved'));
    });

    testBtn.addEventListener('click', async () => {
        const url = input.value.trim();
        if (!url) {
            alert(t('alert_test_empty'));
            return;
        }

        testBtn.textContent = t('alert_sending');
        testBtn.disabled = true;

        const success = await sendDiscordMessage(url, t('discord_test_msg'));

        testBtn.textContent = t('test_btn');
        testBtn.disabled = false;

        if (success) {
            alert(t('alert_test_success'));
        } else {
            alert(t('alert_test_fail'));
        }
    });
}

// Notification Logic
async function sendDiscordMessage(webhookUrl, content) {
    if (!webhookUrl) return false;

    try {
        const response = await fetch(webhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ content: content }),
        });

        if (response.ok) return true;
        console.error('Discord Webhook Error:', response.status, response.statusText);
        return false;
    } catch (error) {
        console.error('Discord Webhook Exception:', error);
        return false;
    }
}

function checkNotifications(boss, diff) {
    if (!discordWebhookUrl) return;

    // We use a unique key for each boss spawn event to prevent duplicate alerts
    // Key format: alert_{BossName}_{SpawnTime}_{Type}
    const spawnTimeStr = boss.spawnDate.getTime();
    const storageKeyBase = `alert_${boss.nameTh}_${spawnTimeStr}`;

    const minutesLeft = diff / (1000 * 60);
    const name = currentLang === 'th' ? boss.nameTh : (boss.nameEn || boss.nameTh);
    const time = formatTimeDis(boss.spawnDate);

    // 10 Minute Warning
    if (minutesLeft > 0 && minutesLeft <= 10) {
        const key10m = `${storageKeyBase}_10m`;
        if (!localStorage.getItem(key10m)) {
            const msg = t('discord_alert_10m')
                .replace('{boss}', name)
                .replace('{level}', boss.level)
                .replace('{time}', time);
            sendDiscordMessage(discordWebhookUrl, msg);
            localStorage.setItem(key10m, 'true');
            // Cleanup old keys occasionally? For now, let's just leave them, localStorage is large enough for text keys.
            // Or remove old keys for this boss?
            cleanupOldAlerts(boss.nameTh);
        }
    }

    // 5 Minute Warning
    if (minutesLeft > 0 && minutesLeft <= 5) {
        const key5m = `${storageKeyBase}_5m`;
        if (!localStorage.getItem(key5m)) {
            const msg = t('discord_alert_5m')
                .replace('{boss}', name)
                .replace('{level}', boss.level)
                .replace('{time}', time);
            sendDiscordMessage(discordWebhookUrl, msg);
            localStorage.setItem(key5m, 'true');
            // Cleanup old keys occasionally? For now, let's just leave them, localStorage is large enough for text keys.
            // Or remove old keys for this boss?
            cleanupOldAlerts(boss.nameTh);
        }
    }

    // 1 Minute Warning
    if (minutesLeft > 0 && minutesLeft <= 1) {
        const key1m = `${storageKeyBase}_1m`;
        if (!localStorage.getItem(key1m)) {
            const msg = t('discord_alert_1m')
                .replace('{boss}', name)
                .replace('{level}', boss.level)
                .replace('{time}', time);
            sendDiscordMessage(discordWebhookUrl, msg);
            localStorage.setItem(key1m, 'true');
        }
    }
}

function cleanupOldAlerts(bossName) {
    // Simple cleanup: loops through localStorage and removes keys for this boss that are very old?
    // This might be heavy. Let's skip complex cleanup for now.
    // Standard localStorage limit is 5MB, keys are tiny. usage will be fine for years.
}


async function fetchBossData() {
    const SHEET_URL = 'https://docs.google.com/spreadsheets/d/1UjWeQHirs_nP0IuJLXIaUKII86D504ZTTE3s8STm5VY/export?format=csv&gid=363181392';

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

        // Show detailed error
        const p = errorEl.querySelector('p');
        p.innerHTML = `${t('error')}<br><br>
                       <span style="font-size: 0.8em; color: #ff6b6b">${t('error_detail')}${error.message}</span>`;

        // Hint for file:// protocol
        if (window.location.protocol === 'file:') {
            p.innerHTML += `<br><br><span style="font-size: 0.8em; color: #ffd700">
                ${t('error_file')}
            </span>`;
        }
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
        // Parse components to integers
        const day = parseInt(match[1], 10);
        const month = parseInt(match[2], 10);
        const year = parseInt(match[3], 10);
        const hour = parseInt(match[4], 10);
        const minute = parseInt(match[5], 10);

        // Calculate UTC timestamp treating input as UTC+0 first
        const utcMs = Date.UTC(year, month - 1, day, hour, minute);

        // Adjust for Thailand Time (UTC+7)
        // We subtract 7 hours from the UTC timestamp to shift it
        // 10:00 Input (UTC+7) -> 03:00 UTC Real
        const THAI_OFFSET_MS = 7 * 60 * 60 * 1000;

        return new Date(utcMs - THAI_OFFSET_MS);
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

    // Check Timezone for display
    const userOffset = new Date().getTimezoneOffset();
    const thaiOffset = -420; // UTC+7 is -420 minutes
    const isThaiTime = userOffset === thaiOffset;
    const timeLabel = isThaiTime ? '' : t('local_time');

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
            <span class="spawn-time">${t('spawn_time')}: ${formatTime(boss.spawnDate)}${timeLabel}</span>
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

    // Check for notifications
    if (diff > 0) {
        checkNotifications(boss, diff);
    }

    // Update classes
    card.classList.toggle('past', isPast);
    card.classList.toggle('featured', isFeatured);

    const label = card.querySelector('.timer-label');
    const countdown = card.querySelector('.countdown');

    label.textContent = isPast ? t('status_past') : t('status_future');
    countdown.classList.toggle('urgent', isUrgent);

    let timeDisplay = '';

    if (isPast) {
        const passedMs = Math.abs(diff);
        const hours = Math.floor(passedMs / (1000 * 60 * 60));
        const mins = Math.floor((passedMs % (1000 * 60 * 60)) / (1000 * 60));
        timeDisplay = `${t('spawned')} ${hours > 0 ? hours + ' ' + t('hours') + ' ' : ''}${mins} ${t('minutes')}`;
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

function formatTimeDis(date) {
    const day = pad(date.getDate());
    const month = pad(date.getMonth() + 1);
    const year = date.getFullYear();
    return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
