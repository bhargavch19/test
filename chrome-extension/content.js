// Content script to extract UUIDs from the page

// Track if hover mode is enabled
let hoverModeEnabled = false;
let currentTooltip = null;

// Function to extract all UUIDs from the page
function extractUUIDs() {
  const elementsWithUUID = document.querySelectorAll('[data-uuid], [name]');
  const uuidData = [];

  elementsWithUUID.forEach((element, index) => {
    const uuid = element.getAttribute('data-uuid') || element.getAttribute('name');

    if (uuid) {
      const tagName = element.tagName.toLowerCase();
      const classList = element.className ? `.${element.className.split(' ').join('.')}` : '';
      const id = element.id ? `#${element.id}` : '';
      const text = element.textContent.trim().substring(0, 50);

      uuidData.push({
        uuid: uuid,
        element: `${tagName}${id}${classList}`,
        text: text || '(no text)',
        index: index
      });
    }
  });

  return uuidData;
}

// Function to highlight element with UUID
function highlightElement(uuid) {
  const element = document.querySelector(`[data-uuid="${uuid}"], [name="${uuid}"]`);

  if (element) {
    // Remove previous highlights
    document.querySelectorAll('.uuid-extractor-highlight').forEach(el => {
      el.classList.remove('uuid-extractor-highlight');
    });

    // Add highlight
    element.classList.add('uuid-extractor-highlight');
    element.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Remove highlight after 3 seconds
    setTimeout(() => {
      element.classList.remove('uuid-extractor-highlight');
    }, 3000);
  }
}

// Function to create and show tooltip
function showTooltip(element, event) {
  if (!hoverModeEnabled) return;

  const uuid = element.getAttribute('data-uuid') || element.getAttribute('name');
  if (!uuid) return;

  // Remove existing tooltip if any
  removeTooltip();

  // Create tooltip
  const tooltip = document.createElement('div');
  tooltip.className = 'uuid-tooltip';
  tooltip.textContent = uuid;

  document.body.appendChild(tooltip);
  currentTooltip = tooltip;

  // Position tooltip above the element
  const rect = element.getBoundingClientRect();
  const tooltipRect = tooltip.getBoundingClientRect();

  let left = rect.left + (rect.width / 2) - (tooltipRect.width / 2);
  let top = rect.top - tooltipRect.height - 10;

  // Adjust if tooltip goes off screen
  if (left < 5) left = 5;
  if (left + tooltipRect.width > window.innerWidth - 5) {
    left = window.innerWidth - tooltipRect.width - 5;
  }
  if (top < 5) {
    top = rect.bottom + 10; // Show below if no space above
  }

  tooltip.style.left = `${left + window.scrollX}px`;
  tooltip.style.top = `${top + window.scrollY}px`;
}

// Function to remove tooltip
function removeTooltip() {
  if (currentTooltip) {
    currentTooltip.remove();
    currentTooltip = null;
  }
}

// Function to enable hover mode
function enableHoverMode() {
  if (hoverModeEnabled) return;

  hoverModeEnabled = true;

  // Add hover listeners to all elements with UUID
  document.addEventListener('mouseover', handleMouseOver);
  document.addEventListener('mouseout', handleMouseOut);

  // Add visual indicator that hover mode is active
  document.body.classList.add('uuid-extractor-active');
}

// Function to disable hover mode
function disableHoverMode() {
  if (!hoverModeEnabled) return;

  hoverModeEnabled = false;

  // Remove hover listeners
  document.removeEventListener('mouseover', handleMouseOver);
  document.removeEventListener('mouseout', handleMouseOut);

  // Remove tooltip if visible
  removeTooltip();

  // Remove visual indicator
  document.body.classList.remove('uuid-extractor-active');
}

// Mouse event handlers
function handleMouseOver(event) {
  const element = event.target;
  const uuid = element.getAttribute('data-uuid') || element.getAttribute('name');

  if (uuid) {
    element.classList.add('uuid-extractor-hover');
    showTooltip(element, event);
  }
}

function handleMouseOut(event) {
  const element = event.target;
  const uuid = element.getAttribute('data-uuid') || element.getAttribute('name');

  if (uuid) {
    element.classList.remove('uuid-extractor-hover');
    removeTooltip();
  }
}

// Function to preview highlight (temporary highlight on hover)
function previewHighlightElement(uuid) {
  // Remove any existing preview highlights
  document.querySelectorAll('.uuid-extractor-preview').forEach(el => {
    el.classList.remove('uuid-extractor-preview');
  });

  const element = document.querySelector(`[data-uuid="${uuid}"], [name="${uuid}"]`);
  if (element) {
    element.classList.add('uuid-extractor-preview');
    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

// Function to remove preview highlight
function removePreviewHighlight() {
  document.querySelectorAll('.uuid-extractor-preview').forEach(el => {
    el.classList.remove('uuid-extractor-preview');
  });
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'extractUUIDs') {
    const uuids = extractUUIDs();
    sendResponse({ uuids: uuids });
  } else if (request.action === 'highlightElement') {
    highlightElement(request.uuid);
    sendResponse({ success: true });
  } else if (request.action === 'previewHighlight') {
    previewHighlightElement(request.uuid);
    sendResponse({ success: true });
  } else if (request.action === 'removePreviewHighlight') {
    removePreviewHighlight();
    sendResponse({ success: true });
  } else if (request.action === 'enableHoverMode') {
    enableHoverMode();
    sendResponse({ success: true });
  } else if (request.action === 'disableHoverMode') {
    disableHoverMode();
    sendResponse({ success: true });
  } else if (request.action === 'toggleHoverMode') {
    if (hoverModeEnabled) {
      disableHoverMode();
    } else {
      enableHoverMode();
    }
    sendResponse({ enabled: hoverModeEnabled });
  }
  return true;
});
