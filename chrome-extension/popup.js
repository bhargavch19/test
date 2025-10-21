// Popup script for UUID Extractor Chrome Extension

let allUUIDs = [];
let filteredUUIDs = [];

// DOM elements
const toggleHoverBtn = document.getElementById('toggleHoverBtn');
const hoverBtnText = document.getElementById('hoverBtnText');
const extractBtn = document.getElementById('extractBtn');
const exportBtn = document.getElementById('exportBtn');
const searchInput = document.getElementById('searchInput');
const uuidList = document.getElementById('uuidList');
const stats = document.getElementById('stats');
const countSpan = document.getElementById('count');

// Track hover mode state
let hoverModeEnabled = false;

// Toggle hover mode
toggleHoverBtn.addEventListener('click', async () => {
    try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

        chrome.tabs.sendMessage(tab.id, { action: 'toggleHoverMode' }, (response) => {
            if (chrome.runtime.lastError) {
                showNotification('Error: ' + chrome.runtime.lastError.message, 'error');
                return;
            }

            if (response) {
                hoverModeEnabled = response.enabled;

                // Update button appearance
                if (hoverModeEnabled) {
                    toggleHoverBtn.classList.add('active');
                    hoverBtnText.textContent = 'Disable Hover Mode';
                    showNotification('Hover mode enabled - Hover over elements to see UUIDs', 'success');
                } else {
                    toggleHoverBtn.classList.remove('active');
                    hoverBtnText.textContent = 'Enable Hover Mode';
                    showNotification('Hover mode disabled', 'success');
                }
            }
        });
    } catch (error) {
        showNotification('Error toggling hover mode: ' + error.message, 'error');
    }
});

// Extract UUIDs from the page
extractBtn.addEventListener('click', async () => {
    try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

        chrome.tabs.sendMessage(tab.id, { action: 'extractUUIDs' }, (response) => {
            if (chrome.runtime.lastError) {
                showNotification('Error: ' + chrome.runtime.lastError.message, 'error');
                return;
            }

            if (response && response.uuids) {
                allUUIDs = response.uuids;
                filteredUUIDs = allUUIDs;
                displayUUIDs(filteredUUIDs);

                // Enable search and export
                searchInput.disabled = false;
                exportBtn.disabled = false;

                // Show stats
                stats.style.display = 'block';
                countSpan.textContent = allUUIDs.length;

                showNotification(`Found ${allUUIDs.length} UUID(s)`, 'success');
            }
        });
    } catch (error) {
        showNotification('Error extracting UUIDs: ' + error.message, 'error');
    }
});

// Search functionality
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();

    if (searchTerm === '') {
        filteredUUIDs = allUUIDs;
    } else {
        filteredUUIDs = allUUIDs.filter(item =>
            item.uuid.toLowerCase().includes(searchTerm) ||
            item.element.toLowerCase().includes(searchTerm) ||
            item.text.toLowerCase().includes(searchTerm)
        );
    }

    displayUUIDs(filteredUUIDs);
    countSpan.textContent = filteredUUIDs.length;
});

// Export to JSON
exportBtn.addEventListener('click', () => {
    const dataStr = JSON.stringify(allUUIDs, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });

    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `uuids-${Date.now()}.json`;
    link.click();

    URL.revokeObjectURL(url);
    showNotification('UUIDs exported to JSON', 'success');
});

// Display UUIDs in the list
function displayUUIDs(uuids) {
    if (uuids.length === 0) {
        uuidList.innerHTML = `
            <div class="placeholder">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <path d="M24 4L24 44M4 24H44" stroke="#ccc" stroke-width="3" stroke-linecap="round"/>
                    <circle cx="24" cy="24" r="20" stroke="#ccc" stroke-width="3"/>
                </svg>
                <p>No UUIDs found</p>
            </div>
        `;
        return;
    }

    uuidList.innerHTML = '';

    uuids.forEach((item, index) => {
        const uuidItem = document.createElement('div');
        uuidItem.className = 'uuid-item';

        uuidItem.innerHTML = `
            <div class="uuid-header">
                <span class="uuid-element">${escapeHtml(item.element)}</span>
                <div class="uuid-actions">
                    <button class="icon-btn copy-btn" data-uuid="${escapeHtml(item.uuid)}" title="Copy UUID">
                        <svg viewBox="0 0 16 16" fill="currentColor">
                            <path d="M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V2Z"/>
                            <path d="M2 6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-1H8v1a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h1V6H2Z"/>
                        </svg>
                    </button>
                    <button class="icon-btn highlight-btn" data-uuid="${escapeHtml(item.uuid)}" title="Highlight element">
                        <svg viewBox="0 0 16 16" fill="currentColor">
                            <path d="M8 0a.5.5 0 0 1 .5.5v7h7a.5.5 0 0 1 0 1h-7v7a.5.5 0 0 1-1 0v-7h-7a.5.5 0 0 1 0-1h7v-7A.5.5 0 0 1 8 0z"/>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="uuid-value">${escapeHtml(item.uuid)}</div>
            <div class="uuid-text">${escapeHtml(item.text)}</div>
        `;

        // Copy button handler
        const copyBtn = uuidItem.querySelector('.copy-btn');
        copyBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            copyToClipboard(item.uuid);
        });

        // Highlight button handler
        const highlightBtn = uuidItem.querySelector('.highlight-btn');
        highlightBtn.addEventListener('click', async (e) => {
            e.stopPropagation();
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            chrome.tabs.sendMessage(tab.id, {
                action: 'highlightElement',
                uuid: item.uuid
            });
            showNotification('Element highlighted', 'success');
        });

        // Hover to highlight element on page
        uuidItem.addEventListener('mouseenter', async () => {
            uuidItem.classList.add('hovering');
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            chrome.tabs.sendMessage(tab.id, {
                action: 'previewHighlight',
                uuid: item.uuid
            });
        });

        // Remove highlight when mouse leaves
        uuidItem.addEventListener('mouseleave', async () => {
            uuidItem.classList.remove('hovering');
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            chrome.tabs.sendMessage(tab.id, {
                action: 'removePreviewHighlight'
            });
        });

        // Click entire item to copy
        uuidItem.addEventListener('click', () => {
            copyToClipboard(item.uuid);
        });

        uuidList.appendChild(uuidItem);
    });
}

// Copy to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('UUID copied to clipboard!', 'success');
    }).catch(err => {
        showNotification('Failed to copy: ' + err.message, 'error');
    });
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'copy-notification';
    notification.textContent = message;
    notification.style.background = type === 'success' ? '#2ecc71' : '#e74c3c';

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Auto-extract on popup open (optional)
// Uncomment the following lines to automatically extract UUIDs when the popup opens
/*
window.addEventListener('DOMContentLoaded', () => {
    extractBtn.click();
});
*/
