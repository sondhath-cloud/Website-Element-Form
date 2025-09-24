# Website Pricing Calculator

A modern, sleek pricing calculator for website development services with glassmorphism design and interactive features.

## Features

### 🎨 Modern Design
- **Animated Gradient Background** - Dynamic color transitions
- **Glassmorphism Effects** - Modern translucent design elements
- **Smooth Animations** - Hover effects and micro-interactions
- **Responsive Design** - Optimized for mobile and desktop

### 💰 Pricing Features
- **Base Package Display** - Shows included components with "Included" labels
- **Add-On Selection** - Interactive component selection with real-time pricing
- **Running Cost Display** - Live cost updates as you select components
- **Promo Code Support** - Built-in discount code functionality

### 🔧 Interactive Elements
- **Accordion Details** - Click arrows to expand component information
- **Real-Time Updates** - Instant price calculations
- **Quote Generation** - Save and share quote functionality
- **Payment Integration** - Ready for payment processing

## Technology Stack

- **HTML5** - Semantic markup structure
- **CSS3** - Modern styling with flexbox and grid
- **JavaScript (ES6+)** - Interactive functionality
- **No Dependencies** - Pure vanilla implementation

## Getting Started

### Prerequisites
- A modern web browser
- Python 3 (for local development server)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/sondhath-cloud/website-pricing-calculator.git
cd website-pricing-calculator
```

2. Start a local development server:
```bash
python3 -m http.server 8000
```

3. Open your browser and navigate to:
```
http://localhost:8000
```

## Usage

### For Clients
1. **Review Base Package** - See what's included in the standard website package
2. **Select Add-Ons** - Choose additional features you need
3. **Apply Promo Codes** - Enter discount codes if available
4. **Get Quote** - Submit your information to receive a detailed quote
5. **Pay Deposit** - Start your project with a 50% deposit

### For Developers
- **Customize Components** - Edit `script.js` to modify available services
- **Update Pricing** - Change prices in the component data arrays
- **Modify Styling** - Customize the design in `styles.css`
- **Add Features** - Extend functionality as needed

## File Structure

```
website-pricing-calculator/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and animations
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## Customization

### Adding New Components
Edit the `coreComponents` and `extraComponents` arrays in `script.js`:

```javascript
{
    id: 'unique-id',
    title: 'Component Name',
    price: 500,
    description: 'Brief description',
    features: ['Feature 1', 'Feature 2'],
    sellingPoints: 'Why this matters to the client'
}
```

### Styling Modifications
- **Colors**: Update CSS custom properties
- **Animations**: Modify transition and animation properties
- **Layout**: Adjust flexbox and grid properties
- **Typography**: Change font families and sizes

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

**Sondra Hathaway**
- Email: webdesign@sondrahathaway.com
- Phone: (602) 380-7231

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

Built with ❤️ for modern web development
