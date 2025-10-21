// Enhanced tooltip functionality for UUID display
// Note: Visual hover feedback has been disabled - use Chrome Extension instead
document.addEventListener('DOMContentLoaded', function() {
    const elementsWithUUID = document.querySelectorAll('[data-uuid]');

    elementsWithUUID.forEach(element => {
        // Add click to copy functionality (only when holding Ctrl/Cmd key)
        element.addEventListener('click', function(e) {
            // Only copy when Ctrl (Windows/Linux) or Cmd (Mac) key is pressed
            if (!e.ctrlKey && !e.metaKey) {
                return;
            }

            const uuid = this.getAttribute('data-uuid');

            // Copy to clipboard
            navigator.clipboard.writeText(uuid).then(() => {
                // Create a temporary notification
                const notification = document.createElement('div');
                notification.textContent = 'UUID copied!';
                notification.style.cssText = `
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: #2ecc71;
                    color: white;
                    padding: 15px 25px;
                    border-radius: 5px;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
                    z-index: 10000;
                    font-family: 'Segoe UI', sans-serif;
                    animation: slideIn 0.3s ease-out;
                `;

                document.body.appendChild(notification);

                // Remove notification after 2 seconds
                setTimeout(() => {
                    notification.style.animation = 'slideOut 0.3s ease-out';
                    setTimeout(() => notification.remove(), 300);
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy UUID:', err);
            });

            // Prevent event from bubbling
            e.stopPropagation();
        });

        // Visual feedback disabled - use Chrome Extension's hover mode instead
        /*
        element.addEventListener('mouseenter', function() {
            this.style.outline = '2px dashed rgba(102, 126, 234, 0.5)';
        });

        element.addEventListener('mouseleave', function() {
            this.style.outline = 'none';
        });
        */
    });
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
