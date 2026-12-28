# Lottery Inventory — Shift Calculator

A modern, mobile-friendly web application for lottery retailers to calculate and track inventory, float sheets, and daily sales. Built with [Preact](https://preactjs.com/) and vanilla JavaScript, with a responsive design optimized for both desktop and mobile devices.

## Features

### 📊 Three Calculation Modes
- **Shift Data**: Track stock, activated tickets, and sold tickets to calculate closing inventory
- **Float Sheet**: Manage opening float inventory levels
- **Daily Sales**: Record and calculate daily sales revenue

### 💾 Data Persistence
- Automatic save to browser's localStorage
- Separate state management for each mode
- Metadata storage (date and cashier name)
- No backend required — works like an installed app: it opens at once from the copy saved on the device, even with no internet, and checks for a new version in the background ("A new version is ready — Reload")
- Nothing is loaded from other sites (fonts and libraries are stored with the app)
- If two tabs (or the home-screen app and a browser tab) are open, each shows the other's changes instead of overwriting them

### 🗓️ Shift History (7 days)
- **Save Shift**: Stores the shift, float and sales on screen in the History tab. Saving again updates the same entry.
- **Copy Prev Day**: Saves the shift on screen, then starts the next day with each **Total** as the new **Stock**. Activated, Minus and Daily Sales are cleared; Float is kept.
- If Stock is empty, Copy Prev Day fills it from the latest saved shift and keeps anything already typed.
- Rows with an error (below zero) are named and left blank.
- History is grouped by date. Each saved shift has three buttons:
  - **Copy to Stock**: its Totals become the new Stock
  - **Copy to Original Fields**: puts every number back where it was, with its date and cashier. Numbers already on screen are saved to History first. Saving after a change adds a new entry, so the original is kept.
  - **Delete**: removes it, with **Undo** for 10 seconds
- Shifts are removed 7 days after they were last saved. They are stored only in that browser on that device.
- Saving a sheet that was first saved on an earlier day saves it as a new shift, so the earlier day is never overwritten.
- **Back up / Restore** (History tab): downloads all data as a `.json` file and brings it back on any device. Restore adds the saved shifts; if the screen already has numbers, the backup's open sheet is added to History instead of replacing them.
- **Moving from the old address**: on `lottery-calculator-eight.vercel.app` a banner offers **Move my data**, which opens lotto.arvostra.com with everything included.

### 📱 Responsive Design
- **Computer** (840px and wider): One centred page, up to 1,080px wide. The table is on the left; the totals, buttons and keypad stay in view on the right.
- **Tablet and narrow windows**: The phone view, centred.
- **Phone**: The page scrolls under pinned tabs, and column headings stay in view. The app's own number keypad fills a little under half the screen (on the right when sideways) and is used on every tab, including Total Sales, where **clr** becomes a decimal point.
- **Phone keypad (optional)**: Off by default. The **Use phone keypad** bar at the bottom of the screen (also in ☰) switches to the phone's own keypad; **Show app keypad** switches back. The choice is remembered.
- **Animations**: Short fades and slides, switched off when the device asks for reduced motion.
- **Phone menu (☰)**: Date, cashier, card view, theme and keypad.
- **Log Book** (Shift Data): shows each price's Total and Value in large bold type, for copying into a paper log book. **Close** returns to the sheet.
- Virtual numeric keypad optimized for data entry
- Smooth transitions between denominations

### 📤 Export & Print
- **CSV Export**: The whole day in one file: Shift Data, Float Sheet, Daily Sales and the four totals, with the date, cashier and any error rows. In the installed phone app it opens the share sheet.
- **Print to PDF**: Generate physical reports with formatting
- Printed in black on white with the date and cashier at the top

### 🎯 Real-Time Calculations
- Instant closing inventory calculations (Stock + Activated - Sold)
- Automatic value calculations (closing inventory × denomination)
- Error detection for negative inventory, with a warning when a row is left out of the totals
- Running totals for all modes. Shift Data shows four boxes, each with its working underneath:
  - **Shift value** = Safe count + Float value
  - **Safe count** = value of Stock + Activated − Minus
  - **Previous day total** = Shift value + Total sales
  - **Total sales** = from Daily Sales (the typed-in total, if there is one; the box then says "typed in" and **Use Sold total** clears it)

### 🎨 Modern UI
- Dark theme with green accent colors
- Smooth animations and transitions
- Clear visual feedback for active inputs
- Error highlighting for invalid calculations
- Accessibility features (ARIA labels, semantic HTML)

## Quick Start

1. Open `index.html` in any modern web browser
2. Select your calculation mode (Shift Data, Float Sheet, or Daily Sales)
3. Choose your view: Table for full data, Card for mobile-optimized input
4. Enter data using the virtual keypad or by clicking cells
5. Export or print your report when complete

## Supported Denominations

The calculator supports lottery ticket denominations:
- $2, $3, $4, $5, $10, $20, $30, $50, $100

## Browser Support

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge
- Any modern browser supporting ES6+ and localStorage

## Technical Details

### Technologies
- **Framework**: Preact 10.19.6 (lightweight React alternative)
- **Templating**: htm (JSX-like syntax)
- **Storage**: Browser localStorage API
- **CSS**: Modern CSS with CSS custom properties (variables)
- **Fonts**: DM Mono and Outfit, stored in `lib/fonts/` (SIL Open Font License, see `lib/fonts/OFL.txt`)
- **Offline**: Service worker (`sw.js`, cache-first with background updates) and local copies of the libraries in `lib/`
- **Hosting**: `vercel.json` sets security headers (Content-Security-Policy, no framing) and caching

When deploying, upload `index.html`, `terms.html`, `sw.js`, `manifest.webmanifest`, `favicon.ico`, `vercel.json` and the `lib/` and `icons/` folders together. The live site is https://lotto.arvostra.com (Vercel, deployed from `master`).

### Architecture
- Single-page application (SPA) with no build step
- Modular component structure
- State management with React hooks
- Logic isolation for calculations

## Data Storage Keys

The application uses these localStorage keys:
- `lotto_v2_state`: Shift calculation data
- `lotto_v2_float_state`: Float sheet data
- `lotto_v2_sales_state`: Daily sales data
- `lotto_v2_meta`: Metadata (date, cashier, current sheet id)
- `lotto_v2_history`: Shifts saved in the last 7 days
- `lotto_v2_tab`: Currently active tab
- `lotto_v2_viewMode`: Currently active view mode
- `lotto_v2_manual_sales`: Typed-in sales total
- `lotto_v2_theme`: Dark or light theme
- `lotto_v2_num_pad`: `phone` when the phone's own keypad is used instead of the app's

**Note**: Clearing browser data or localStorage will reset all entries.

## Keyboard & Input

- **Virtual Keypad**: Click buttons or use keyboard numbers
- **CLR** (keyboard: Delete): Clear current field
- **DEL** (keyboard: Backspace): Delete last digit
- **Next** (keyboard: Enter): Move to next field or denomination
- **Reset This Tab**: Clears only the tab on screen, with **Undo** for 10 seconds. It is not saved to History first.
- **Reset All**: Clears the numbers on all three tabs; date and cashier are kept. The sheet is saved to History first, and **Undo** brings it back for 10 seconds.
- Each box takes up to 4 digits; a leading 0 is dropped
- **Direct Click**: Click any cell to select it

## Troubleshooting

### Data disappeared after closing the browser
- Check browser privacy settings — localStorage may be disabled
- Try a different browser
- Ensure you're not in private/incognito mode

### Export doesn't work
- Check browser security settings
- Ensure pop-ups aren't blocked
- Try a different browser

### View toggle not working
- Try refreshing the page
- Clear localStorage by opening DevTools → Application → Clear All

## License

© 2026 Arvostra. All rights reserved. This is not open source.

You may use the live app at https://lotto.arvostra.com for free for your own store. You may not sell, copy, host, rebrand or reuse the app or its code without written permission. See [terms.html](terms.html) for the full terms of use.

The bundled libraries in `lib/` (Preact and htm) keep their own MIT licenses.

## Contact

For permission requests or questions, use https://arvostra.com/feedback.
