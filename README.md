# European Business Visitor Regimes Comparison Tool

A professional web-based comparison tool for analyzing short-term business visitor policies across European countries. Perfect for law firms, consultants, and business professionals who need to present complex visa and entry regimes side-by-side.

## 🎯 Features

- **Interactive Country Selection**: Toggle countries on/off to build custom comparisons
- **Side-by-Side Comparison Table**: View all criteria across selected countries simultaneously
- **Smart Data Handling**: Automatically formats different data types (text, booleans, lists, objects)
- **Persistent Selection**: Browser remembers user's country selections using localStorage
- **Responsive Design**: Works beautifully on desktop, tablet, and mobile devices
- **Print-Friendly**: Optimized styling for printing comparisons
- **No Dependencies**: Pure vanilla JavaScript—no external libraries required
- **Easy Data Updates**: Simple data structure for adding/editing country information

## 📁 Files

- `index.html` - Main HTML structure
- `styles.css` - Complete styling with responsive design
- `script.js` - Application logic and interactivity
- `data.js` - Country regime data (editable)
- `README.md` - This file

## 🚀 Quick Start

1. **Save all files** to a folder on your computer
2. **Open `index.html`** in a web browser
3. **Select countries** using the checkboxes
4. **Review comparisons** in the table below

No server or build process required!

## 📝 Adding/Updating Country Data

Edit the `data.js` file to add or modify country information. Each country has this structure:

```javascript
'CountryName': {
    'Maximum Stay Duration': '90 days in 180 days',
    'Visa Required': false,
    'Entry Requirements': [
        'Valid passport',
        'Proof of financial means'
    ],
    'Permitted Activities': [
        'Business meetings',
        'Conferences'
    ],
    'Prohibited Activities': [
        'Employment',
        'Self-employment'
    ],
    'Additional Notes': 'Any relevant information'
}
```

### Data Types

The tool automatically handles different data types:

- **Strings**: Displayed as plain text
- **Booleans**: Shown as "Yes" or "No" with checkmarks/crosses
- **Arrays**: Displayed as bullet lists
- **Objects**: Shown as key-value pairs

### Customizing Criteria Order

Edit the `defineCriteriaOrder()` method in `script.js` to control the order criteria appear in the table:

```javascript
defineCriteriaOrder() {
    return [
        'Maximum Stay Duration',
        'Visa Required',
        'Entry Requirements',
        // ... add more in desired order
    ];
}
```

Any criteria not in this list will appear at the end in alphabetical order.

## 🎨 Customization

### Colors

All colors are defined as CSS variables in `styles.css`:

```css
:root {
    --color-primary: #1e3a8a;        /* Main blue */
    --color-success: #10b981;         /* Green for "Yes" */
    --color-danger: #ef4444;          /* Red for "No" */
    /* ... more colors ... */
}
```

### Layout & Spacing

Adjust the `--spacing-unit` variable to change overall spacing:

```css
--spacing-unit: 1rem;  /* Change to 0.8rem for more compact layout */
```

### Maximum Content Width

Change the `.container` max-width to adjust the page width:

```css
.container {
    max-width: 1400px;  /* Adjust as needed */
}
```

## 💾 Browser Storage

The tool automatically saves the user's selected countries to the browser's `localStorage`, so selections persist across page refreshes. To clear this, open browser DevTools and run:

```javascript
localStorage.removeItem('selectedCountries');
```

## 📱 Responsive Breakpoints

- **Desktop**: Full layout with all features
- **Tablet (≤768px)**: Adjusted grid and font sizes
- **Mobile (≤480px)**: Single-column layout, optimized for touch

## 🖨️ Printing

The tool includes print-specific CSS that:
- Hides the country selection panel
- Removes shadows and decorative styling
- Optimizes table layout for paper

Simply use your browser's print function (Ctrl+P or Cmd+P) to print a comparison.

## 🔒 Accessibility

- Semantic HTML structure
- Proper label associations for form inputs
- High contrast ratios meeting WCAG standards
- Keyboard navigation support
- Logical tab order

## 🛠️ Browser Support

Works in all modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📧 Tips for Law Firm Use

1. **Branding**: Customize colors and header to match your firm
2. **Data Management**: Keep data.js updated with latest information
3. **Client Sharing**: Host on a secure server or share the HTML locally
4. **Presentations**: Use full-screen mode and printed versions in client materials
5. **Regular Updates**: Set reminders to review country regulations quarterly

## 📄 Example Use Cases

- **Client Consultations**: Show business visitors all relevant regime options
- **Training Materials**: Use as educational tool for junior associates
- **Proposal Documents**: Include printed comparisons in client proposals
- **Internal Knowledge Base**: Keep as reference for complex visa questions
- **Market Analysis**: Compare ease of business travel across European markets

## 📋 License

Feel free to customize and use this tool for your law firm's needs.

---

**Need Help?**

- Review the code comments for technical details
- Check the example data in `data.js` for data structure patterns
- Inspect browser console (F12) for any error messages
- Test changes with a small dataset first before going live

Happy comparing! 🌍