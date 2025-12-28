import { auth } from '../utils/auth.js';
import { storage } from '../utils/storage.js';
import { dummyGenerator } from '../utils/dummyGenerator.js';
import '../utils/common.js'; // Auth check & Header

const STORAGE_PW_KEY = 'tradeJournalHash';

document.addEventListener('DOMContentLoaded', () => {
    // 1. DOM Elements
    const exportBtn = document.getElementById('exportBtn');
    const importBtn = document.getElementById('importBtn');
    const importInput = document.getElementById('importInput');
    const clearDataBtn = document.getElementById('clearDataBtn');
    const logoutBtn = document.getElementById('logoutBtn');

    // Modal Elements
    const securityModal = document.getElementById('securityModal');
    const confirmClearBtn = document.getElementById('confirmClearBtn');
    const cancelClearBtn = document.getElementById('cancelClearBtn');
    const securityPasswordInput = document.getElementById('securityPasswordInput');
    const securityErrorMsg = document.getElementById('securityErrorMsg');

    // 2. Export Data
    exportBtn.addEventListener('click', () => {
        const data = storage.getData();
        if (Object.keys(data).length === 0) {
            alert("No data to export.");
            return;
        }

        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", `trade_journal_backup_${new Date().toISOString().slice(0, 10)}.json`);
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
    });

    // 3. Import Data
    importBtn.addEventListener('click', () => importInput.click());

    // Import Change Listener...
    importInput.addEventListener('change', (e) => {
        // ... (existing import logic stays here, but implicit in 'replace' is we must keep context or be precise)
        // Wait, 'replace_file_content' replaces the CHUNK. I need to be careful not to delete the import logic if I didn't include it in replacement.
        // My 'TargetContent' below must allow me to insert AFTER import logic or I must include valid import logic.
        // Let's target the end of import listener or a stable anchor.
    });

    // 3b. Demo Data
    const generateDemoBtn = document.getElementById('generateDemoBtn');
    if (generateDemoBtn) {
        generateDemoBtn.addEventListener('click', () => {
            if (dummyGenerator.seedDummyData()) {
                alert('Demo data generated successfully! Dashboard updated.');
                window.location.reload();
            }
        });
    }

    importInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const importedData = JSON.parse(event.target.result);

                // Basic validation: Check if it looks like our data (or allow empty object)
                if (typeof importedData !== 'object') throw new Error("Invalid format");

                if (confirm('CAUTION: This will OVERWRITE all current trade data. Continue?')) {
                    if (storage.setData(importedData)) {
                        alert('Data restored successfully!');
                        window.location.reload();
                    } else {
                        alert('Failed to save data.');
                    }
                }
            } catch (err) {
                alert('Invalid JSON file.');
            }
            // Reset input so same file can be selected again if needed
            importInput.value = '';
        };
        reader.readAsText(file);
    });

    // 4. Logout
    logoutBtn.addEventListener('click', () => {
        auth.logout();
    });

    // 5. Secure Clear Data
    clearDataBtn.addEventListener('click', () => {
        securityModal.classList.add('open');
        securityPasswordInput.value = '';
        securityErrorMsg.style.display = 'none';
        securityPasswordInput.focus();
    });

    const closeSecurityModal = () => {
        securityModal.classList.remove('open');
    };

    cancelClearBtn.addEventListener('click', closeSecurityModal);

    // Confirm Clear Logic
    confirmClearBtn.addEventListener('click', async () => {
        const pwd = securityPasswordInput.value;
        if (!pwd) return;

        // Hash input
        const hash = await auth.hashPassword(pwd);
        const storedHash = localStorage.getItem(STORAGE_PW_KEY);

        if (hash === storedHash) {
            // Correct Password
            localStorage.removeItem('tradeJournalData');
            localStorage.removeItem(STORAGE_PW_KEY); // Optionally clear password too? User asked to clear "All Data"
            // If we clear password, they can't log in again easily. 
            // The request said: "Clear localStorage, sessionStorage" and "Redirect to entry page".
            // If we clear the hash, the user acts as a new user next time (First Run). This is cleaner for a "Hard Reset".

            auth.logout(); // This clears session and redirects
        } else {
            // Incorrect
            securityErrorMsg.textContent = 'Incorrect Password';
            securityErrorMsg.style.display = 'block';
        }
    });

    // Allow Enter key in modal
    securityPasswordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') confirmClearBtn.click();
    });
});
