# Prompt: Build a UUID Tracking System with Chrome Extension

## Overview
Create a complete UUID tracking system consisting of:
1. A demo HTML page (styled like Ulta.com e-commerce site)
2. A Chrome extension to extract and interact with UUIDs
3. Supporting JavaScript and CSS files

---

## Part 1: Demo HTML Page (index.html)

### Requirements:
Create an e-commerce website mimicking Ulta Beauty with the following structure:

#### Layout Components:
1. **Top Banner**
   - Black background with white text
   - Promotional message about free shipping
   - Add data-uuid and name attributes

2. **Header Section**
   - Logo: "ULTA BEAUTY" in pink (#e91e63)
   - Search bar with input field and search button
   - Account and Cart buttons
   - All elements need data-uuid and name attributes

3. **Navigation Bar**
   - Sticky navigation with categories: Makeup, Skincare, Haircare, Fragrance, Bath & Body, Sale
   - "Sale" link should be highlighted in pink
   - Each nav item and link needs unique UUIDs

4. **Hero Banner**
   - Gradient background (pink tones)
   - Heading: "New Year, New Beauty Routine"
   - Subheading: "Discover the latest in skincare & makeup"
   - Call-to-action button

5. **Shop by Category Section**
   - Grid of 4 category cards (Makeup, Skincare, Haircare, Fragrance)
   - Each card has placeholder image and category name
   - Use placeholder images from https://via.placeholder.com

6. **Product Grid Section**
   - Title: "Trending Now"
   - 4 product cards in a responsive grid
   - Each product card contains:
     - Product image (placeholder)
     - Product name
     - Brand name (uppercase, gray text)
     - Price in pink
     - "Add to Bag" button
   - Example products:
     - Born This Way Foundation (Too Faced) - $42.00
     - Hyaluronic Acid Serum (The Ordinary) - $7.90
     - Velvet Matte Lipstick (MAC Cosmetics) - $19.00
     - Flowerbomb Eau de Parfum (Viktor & Rolf) - $135.00

7. **Footer**
   - Two columns: "Help & Support" and "About Ulta Beauty"
   - Links for shipping, returns, contact, about, careers, press
   - Copyright notice at bottom

#### UUID Implementation:
- **Every single element** must have both `data-uuid` and `name` attributes
- UUID format: descriptive-name-followed-by-uuid (e.g., `data-uuid="header-9a8b7c6d-5e4f-4321-9876-fedcba098765"`)
- Both attributes should have the same value
- Include UUIDs on: divs, sections, headers, buttons, links, images, paragraphs, etc.

#### Files Referenced:
- Link to `styles.css` for styling
- Link to `tooltip.js` for JavaScript functionality

---

## Part 2: Styling (styles.css)

### Design Requirements:

#### Color Scheme:
- Primary color: Pink (#e91e63)
- Secondary: Dark pink (#d81b60)
- Background: White (#fff)
- Text: Dark gray (#333)
- Borders: Light gray (#e0e0e0)

#### Key Styles:

1. **Top Banner**
   - Black background, white text, centered, 10px padding

2. **Header**
   - White background, border-bottom
   - Flexbox layout: logo, search bar, actions
   - Logo: 28px, bold, pink, letter-spacing 2px
   - Search input: rounded (25px), 2px border
   - Buttons: rounded, pink on hover

3. **Navigation**
   - Sticky position, white background
   - Horizontal flex layout
   - Links: 18px padding, underline on hover (pink, bottom border)
   - Sale link: pink color

4. **Hero Section**
   - Gradient background: linear-gradient(135deg, #e91e63 0%, #f06292 100%)
   - White text, 80px padding
   - Heading: 48px, bold
   - CTA button: white background, pink text, rounded, shadow

5. **Category Grid**
   - CSS Grid: auto-fit, minmax(250px, 1fr)
   - Cards: white background, border, border-radius 10px
   - Hover effect: lift up, shadow, pink border

6. **Product Grid**
   - CSS Grid: auto-fill, minmax(280px, 1fr)
   - Cards: white background, border, rounded
   - Images: 280px height, full width
   - Price: pink, bold
   - Add to Bag button: pink background, white text, full width

7. **Footer**
   - Light gray background (#f5f5f5)
   - Grid layout for sections
   - Links: gray, pink on hover

8. **IMPORTANT - UUID Tooltips Disabled**
   - Include commented-out section explaining tooltips are disabled
   - Note: "Use Chrome Extension instead"

#### Responsive Design:
- Media query for max-width 768px
- Stack header elements vertically
- Adjust grid columns for smaller screens

---

## Part 3: Page JavaScript (tooltip.js)

### Requirements:

1. **Click-to-Copy Functionality**
   - Only activate when Ctrl/Cmd key is pressed during click
   - Copy UUID to clipboard
   - Show "UUID copied!" notification (green, top-right, auto-dismiss after 2s)

2. **Hover Visual Feedback - DISABLED**
   - Comment out the mouseenter/mouseleave event listeners
   - Add note: "Visual feedback disabled - use Chrome Extension's hover mode instead"

3. **Notification Styling**
   - Fixed position, top-right
   - Green background (#2ecc71)
   - Slide-in/slide-out animations

---

## Part 4: Chrome Extension

### File Structure:
```
chrome-extension/
├── manifest.json
├── popup.html
├── popup.js
├── popup.css
├── content.js
├── content.css
├── icon16.png
├── icon48.png
└── icon128.png
```

### manifest.json:
```json
{
  "manifest_version": 3,
  "name": "UUID Extractor",
  "version": "1.0.0",
  "description": "Extract and copy UUID attributes from HTML elements",
  "permissions": ["activeTab", "scripting"],
  "action": {
    "default_popup": "popup.html",
    "default_icon": {
      "16": "icon16.png",
      "48": "icon48.png",
      "128": "icon128.png"
    }
  },
  "icons": {
    "16": "icon16.png",
    "48": "icon48.png",
    "128": "icon128.png"
  },
  "content_scripts": [
    {
      "matches": ["<all_urls>"],
      "js": ["content.js"],
      "css": ["content.css"]
    }
  ]
}
```

### popup.html:

#### Structure:
1. **Header**
   - Title: "UUID Extractor"
   - Subtitle: "Extract UUIDs from page elements"

2. **Toggle Hover Mode Button**
   - Separate controls section at top
   - Button text: "Enable Hover Mode" / "Disable Hover Mode"
   - Changes to green when active

3. **Main Controls**
   - "Extract UUIDs" button (primary blue)
   - "Export JSON" button (secondary purple, initially disabled)

4. **Search Box**
   - Input field for filtering UUIDs
   - Initially disabled until UUIDs are extracted

5. **Stats Display**
   - Shows count of found UUIDs
   - Hidden until extraction

6. **UUID List Container**
   - Scrollable list of UUID items
   - Placeholder state with icon and message

### popup.js:

#### Core Functionality:

1. **Toggle Hover Mode**
   - Send message to content script: `toggleHoverMode`
   - Update button text and styling (add 'active' class)
   - Show notification about hover mode status

2. **Extract UUIDs**
   - Query all elements with `[data-uuid]` or `[name]` attributes
   - Collect: uuid, element selector, text content
   - Send back array of UUID objects
   - Enable search and export buttons
   - Update stats display

3. **Search Functionality**
   - Filter UUIDs by: uuid value, element selector, or text content
   - Case-insensitive search
   - Update display and count in real-time

4. **Export to JSON**
   - Create blob with formatted JSON (2-space indent)
   - Download as `uuids-{timestamp}.json`

5. **Display UUIDs**
   - Create list items for each UUID
   - Each item shows:
     - Element selector (purple monospace)
     - UUID value (gray background, monospace)
     - Text preview (italic, gray)
   - Include copy and highlight buttons

6. **UUID Item Interactions**
   - **Click entire item**: Copy UUID to clipboard
   - **Copy button**: Copy UUID to clipboard
   - **Highlight button**: Highlight element on page (red, 3 seconds)
   - **Hover over item**:
     - Add 'hovering' class to item (orange background)
     - Send `previewHighlight` message to content script
     - Element on page gets orange pulsing outline
   - **Mouse leave item**:
     - Remove 'hovering' class
     - Send `removePreviewHighlight` message

7. **Notifications**
   - Green for success, red for errors
   - Fixed position top-right
   - Auto-dismiss after 2 seconds
   - Slide-in/slide-out animations

### popup.css:

#### Key Styles:

1. **Container**
   - Width: 400px, min-height: 500px
   - Gradient background: purple gradient (#667eea to #764ba2)

2. **Header**
   - White background, centered
   - Title in purple (#667eea)

3. **Buttons**
   - Primary: Blue (#667eea)
   - Secondary: Purple (#764ba2)
   - Toggle: Dark gray (#34495e), green when active (#27ae60)
   - Hover effects: lift up, shadow

4. **UUID List**
   - Max height: 350px, scrollable
   - Custom scrollbar (purple thumb)

5. **UUID Items**
   - Padding, border-bottom
   - Hover: light purple background, shift right
   - **Hovering class**: Orange background (#fff3e0), orange left border, shadow

6. **Icon Buttons**
   - Small, transparent, border
   - Hover: purple background, white color

### content.js:

#### State Management:
```javascript
let hoverModeEnabled = false;
let currentTooltip = null;
```

#### Core Functions:

1. **extractUUIDs()**
   - Query all `[data-uuid], [name]` elements
   - Return array of objects with: uuid, element selector, text, index

2. **Hover Mode Functions**
   - `enableHoverMode()`:
     - Set flag to true
     - Add mouseover/mouseout event listeners
     - Add 'uuid-extractor-active' class to body
   - `disableHoverMode()`:
     - Set flag to false
     - Remove event listeners
     - Remove tooltip and body class
   - `handleMouseOver()`: Add blue outline, show tooltip with UUID
   - `handleMouseOut()`: Remove outline and tooltip

3. **Tooltip Functions**
   - `showTooltip(element, event)`:
     - Create div with 'uuid-tooltip' class
     - Set text to UUID value
     - Position above element (or below if no space)
     - Adjust for screen edges
   - `removeTooltip()`: Remove tooltip element

4. **Highlight Functions**
   - `highlightElement(uuid)`:
     - Remove previous highlights
     - Add 'uuid-extractor-highlight' class (red outline)
     - Scroll into view
     - Auto-remove after 3 seconds
   - `previewHighlightElement(uuid)`:
     - Remove previous preview highlights
     - Add 'uuid-extractor-preview' class (orange pulsing)
     - Scroll into view
   - `removePreviewHighlight()`: Remove all preview highlights

5. **Message Listener**
   - Handle actions:
     - `extractUUIDs`: Return UUID array
     - `highlightElement`: Highlight specific element (red)
     - `previewHighlight`: Preview highlight (orange)
     - `removePreviewHighlight`: Remove preview
     - `enableHoverMode`: Enable hover mode
     - `disableHoverMode`: Disable hover mode
     - `toggleHoverMode`: Toggle and return state

### content.css:

#### Highlight Styles:

1. **Permanent Highlight** (.uuid-extractor-highlight)
   - Red outline (#ff6b6b), 3px
   - Light red background
   - Pulse animation (3 times)

2. **Hover Mode Active** (.uuid-extractor-hover)
   - Blue outline (#4285f4), 2px
   - Light blue background
   - Cursor: pointer

3. **Preview Highlight** (.uuid-extractor-preview)
   - Orange outline (#ffa726), 3px
   - Light orange background
   - Infinite pulsing animation (orange to darker orange)

4. **Tooltip** (.uuid-tooltip)
   - Dark background (#2c3e50)
   - White monospace text
   - Positioned absolute
   - Arrow pointing down
   - Fade-in animation

5. **Active Mode Indicator** (body.uuid-extractor-active::before)
   - Fixed top-right corner
   - "UUID Hover Mode Active" text
   - Blue background
   - Slide-in animation

### Icons (icon16.png, icon48.png, icon128.png):

Create simple blue square PNG icons with white "U" text in different sizes:
- 16x16 pixels
- 48x48 pixels
- 128x128 pixels
- Background color: #4285f4 (blue)
- Can use Node.js with built-in zlib to generate valid PNG files

---

## Complete Feature Set Summary:

### User Workflow:

1. **Open the demo page** - See Ulta-like e-commerce site, no UUIDs visible
2. **Open Chrome extension popup**
3. **Option A - Hover Mode**:
   - Click "Enable Hover Mode"
   - Indicator appears on page: "UUID Hover Mode Active"
   - Hover over any element to see UUID in tooltip
   - Click "Disable Hover Mode" to turn off
4. **Option B - Extract & Search**:
   - Click "Extract UUIDs"
   - See list of all elements with UUIDs
   - Use search box to filter
   - Hover over items to preview highlight on page (orange pulsing)
   - Click copy button or item to copy UUID
   - Click highlight button for permanent highlight (red, 3 sec)
   - Click "Export JSON" to download all UUIDs

### Color Coding:
- **Blue**: Hover mode active, hover mode tooltips
- **Red**: Permanent highlight (from highlight button)
- **Orange**: Preview highlight (from hovering over search results)
- **Purple**: Extension UI theme
- **Pink**: Ulta page theme

### Technical Requirements:
- Manifest V3 Chrome extension
- Pure vanilla JavaScript (no frameworks)
- Responsive CSS Grid layouts
- Proper event handling and cleanup
- XSS prevention (escapeHtml function)
- Smooth animations and transitions
- Clean, commented code

---

## Expected Output Files:

```
project/
├── index.html (Ulta-style e-commerce page)
├── styles.css (Page styling)
├── tooltip.js (Page JavaScript with Ctrl+Click copy)
└── chrome-extension/
    ├── manifest.json
    ├── popup.html
    ├── popup.js
    ├── popup.css
    ├── content.js
    ├── content.css
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

---

## Testing Checklist:

- [ ] Page loads with Ulta-style design, no visible UUIDs
- [ ] All elements have data-uuid and name attributes
- [ ] Ctrl/Cmd+Click copies UUID on page
- [ ] Extension loads without errors
- [ ] Toggle hover mode works (shows/hides tooltips)
- [ ] Extract UUIDs populates list
- [ ] Search filters UUID list
- [ ] Hovering over search results highlights element (orange)
- [ ] Copy button copies UUID
- [ ] Highlight button creates red highlight for 3 seconds
- [ ] Export JSON downloads valid JSON file
- [ ] Responsive design works on mobile
- [ ] All animations are smooth
- [ ] No console errors

---

## End of Prompt

Use this prompt with an AI coding assistant to generate the complete UUID tracking system with Chrome extension functionality.
