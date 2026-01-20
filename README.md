# Zen Pay - Fintech App Dashboard

A modern, responsive fintech payment dashboard application built with vanilla JavaScript and CSS. Zen Pay provides a comprehensive platform for managing virtual cards, sending money, tracking transactions, and analyzing financial data.

## Features

✨ **Core Features:**
- 🎴 **Virtual Card Management** - Flip card display with front and back views
- 📊 **Cash Flow Analytics** - Visual charts and trend reports
- 📞 **Contact History** - Manage and track frequently contacted users
- 💬 **Recent Transactions** - View transaction history in a detailed table
- 🌓 **Dark/Light Theme** - Toggle between dark and light modes
- 📱 **Responsive Design** - Fully responsive across all devices
- 🎯 **Sidebar Navigation** - Easy access to all app sections

## Technologies Used

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Icons:** Lucide Icons
- **Charts:** Chart.js
- **Design:** Modern UI with CSS Grid and Flexbox

## Project Structure

```
Fintech-App-Dashboard/
├── index.html          # Main HTML file
├── main.js             # JavaScript functionality
├── README.md           # This file
├── assets/             # Static assets
│   ├── profile.jpg
│   ├── world.svg
│   ├── chip.png
│   ├── visa.png
│   ├── mastercard.png
│   ├── Flag_of_India.svg
│   ├── us-flag.png
│   ├── receiver.jpg
│   ├── user1.jpg
│   ├── user2.jpg
│   ├── user3.jpg
│   ├── partern.jpg
│   └── [other assets]
└── css/
    ├── index.css       # Component styles
    └── main.css        # Main stylesheet
```

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required (uses CDN links)

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/yourusername/Fintech-App-Dashboard.git
cd Fintech-App-Dashboard
```

2. **Open in your browser:**
```bash
# Simply open the index.html file in your web browser
start index.html  # Windows
open index.html   # macOS
xdg-open index.html  # Linux
```

Or use a local server:
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (with http-server package)
npx http-server
```

Then navigate to `http://localhost:8000` in your browser.

## Usage

### Main Dashboard
- The dashboard displays your virtual card with balance information
- Toggle the card between front and back view by clicking on it
- View your available balance and recent activity

### Sending Money
1. Enter the amount in the "Send Money" section
2. Select the recipient from contacts
3. Confirm the transaction

### Quick Transfer
1. Navigate to "Quick Transfer" section
2. Enter the amount to transfer
3. Choose from available action buttons (Send, Receive, Invoice, More)

### Theme Toggle
- Click the "Theme" button in the sidebar to switch between dark and light modes

### Navigation
- Use the sidebar to navigate between different sections:
  - Dashboard
  - Messages
  - Invoices
  - Wallet
  - Analytics
  - My Activity
  - Settings

## File Descriptions

- **index.html** - Contains the HTML structure with semantic markup for the dashboard layout
- **css/main.css** - Main stylesheet with color schemes and component styling
- **css/index.css** - Additional component-specific styles
- **main.js** - JavaScript logic for interactivity, theme switching, and dynamic content
- **assets/** - Contains images, icons, and other static resources

## Features in Detail

### Virtual Card
- Realistic card display with chip and visa logo
- Flip animation to show card details and security information
- Displays cardholder name and validity date

### Analytics
- Cash flow visualization using Chart.js
- Trend reports showing savings growth
- Multiple chart type options

### Statistics
- User trust metrics
- Global reach information
- Transaction volume tracking
- Customer reviews count

### Contact Management
- Quick access to frequently used contacts
- Display of last transaction amount
- Add new contacts functionality

## Customization

### Changing Colors
Edit the CSS variables in `css/main.css` to customize the color scheme:
```css
:root {
  --primary-color: #your-color;
  --bg-color: #your-color;
  /* ... more variables ... */
}
```

### Adding New Contacts
Update the contact list in `index.html` within the `.profile-container` section.

### Modifying Card Information
Edit the card details in the `.visa-card` section of `index.html`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lightweight and fast-loading
- No heavy dependencies
- Optimized asset delivery via CDN
- Responsive design for all screen sizes

## Future Enhancements

- Backend API integration
- User authentication
- Real transaction processing
- Multi-language support
- Advanced analytics and reporting
- Mobile app version
- Payment gateway integration

## Known Issues

None currently reported. Please create an issue if you encounter any problems.

## Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Acknowledgments

- [Lucide Icons](https://lucide.dev/) - Beautiful icon library
- [Chart.js](https://www.chartjs.org/) - JavaScript charting library
- Inspiration from modern fintech applications

---

**Made with ❤️ by Vikhyat Kumar**
