# 🏏 IPL Live - Indian Premier League Web Application

A comprehensive, modern web application for tracking IPL (Indian Premier League) cricket matches with live scores, match schedules, points table, stadium information, and ticket availability.

![IPL Live](https://img.shields.io/badge/IPL-Live-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## 🎯 Features

### 1️⃣ Live Scores
- **Real-time match updates** with auto-refresh every 30 seconds
- Current run rate (CRR) and required run rate (RRR)
- Live wickets, overs, and scores
- Match status indicators
- Manual refresh option

### 2️⃣ Match Center
- **Previous Matches**: Complete match results with Man of the Match
- **Upcoming Matches**: Full fixture schedule with countdown timers
- **Advanced Filters**: Filter by team and date
- Detailed match information including venue and timing

### 3️⃣ Points Table
- **Real-time standings** for all IPL teams
- Comprehensive stats: Matches played, Won, Lost, NRR, Points
- Visual indicators for:
  - ✅ Qualified teams (top 4)
  - ⚠️ Teams in contention
  - ❌ Eliminated teams
- Team performance statistics
- Best NRR, most wins, and current form highlights

### 4️⃣ Grounds/Stadiums
- Complete list of all IPL venues
- Stadium details:
  - Capacity
  - Location
  - Home team
  - Year established
- Interactive modal with Google Maps integration
- Beautiful card-based layout

### 5️⃣ Ticket Availability
- Match-wise ticket status:
  - 🟢 Available
  - 🟡 Limited seats
  - 🔴 Sold out
- Ticket categories and pricing:
  - General Stand (₹500-₹1,500)
  - Premium Stand (₹2,000-₹5,000)
  - VIP/Corporate Box (₹10,000+)
- Official ticketing partner links
- Comprehensive FAQ section

### 6️⃣ Additional Features
- 🌙 **Dark/Light Theme Toggle**
- 📱 **Fully Responsive Design** (mobile, tablet, desktop)
- ⚡ **Fast Loading** with optimized assets
- 🎨 **Beautiful UI** with bold cricket-themed design
- ♿ **Accessible** with semantic HTML
- 🔄 **Auto-refresh** for live scores
- ⚠️ **Error Handling** with user-friendly messages
- 💾 **LocalStorage** for theme preference

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Optional: Live Server extension for VS Code or any local server

### Installation

1. **Clone or Download** the repository:
```bash
git clone https://github.com/yourusername/ipl-web-app.git
cd ipl-web-app
```

2. **Open the application**:
   - Simply open `index.html` in your web browser, or
   - Use a local server (recommended):
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js
     npx serve
     ```
   - Then navigate to `http://localhost:8000`

## 🔧 Configuration

### API Setup (Optional)

The application comes with **mock data** for demonstration. To use **real live data**:

1. **Get API Key**:
   - Sign up at [RapidAPI](https://rapidapi.com/)
   - Subscribe to [Cricbuzz Cricket API](https://rapidapi.com/cricketapilive/api/cricbuzz-cricket) or similar cricket API
   - Copy your API key

2. **Configure API**:
   - Open `js/api.js`
   - Replace `'YOUR_RAPIDAPI_KEY_HERE'` with your actual API key:
   ```javascript
   const API_CONFIG = {
       RAPIDAPI_KEY: 'your-actual-api-key-here',
       // ... rest of config
   };
   ```

3. **Enable Live Data**:
   - In `js/api.js`, change:
   ```javascript
   async function fetchData(endpoint, useMock = true) {
   ```
   to:
   ```javascript
   async function fetchData(endpoint, useMock = false) {
   ```

### Google Maps Setup (Optional)

To enable stadium maps:

1. Get a Google Maps API key from [Google Cloud Console](https://console.cloud.google.com/)
2. Open `grounds.html`
3. Replace `YOUR_API_KEY` with your actual API key in the map iframe URL

## 📁 Project Structure

```
IPL-Web-App/
│
├── index.html              # Home page (Live Scores)
├── matches.html            # Matches page (Previous & Upcoming)
├── points-table.html       # Points Table
├── grounds.html            # Stadiums/Venues
├── tickets.html            # Ticket Availability
│
├── css/
│   └── style.css          # Main stylesheet (bold cricket theme)
│
├── js/
│   ├── api.js             # API configuration & data handling
│   ├── liveScore.js       # Live scores functionality
│   ├── matches.js         # Matches page logic
│   └── pointsTable.js     # Points table functionality
│
├── assets/                # Images and icons (optional)
│
└── README.md              # This file
```

## 🎨 Design Features

### Typography
- **Display Font**: Bebas Neue (bold, energetic headers)
- **Body Font**: Chakra Petch (modern, sporty aesthetic)

### Color Scheme
- **Primary**: Cyan (#00D9FF) - Energy and excitement
- **Accent**: Pink (#FF3366) - Passion and intensity
- **Success**: Green (#00FF88)
- **Warning**: Amber (#FFB800)
- **Danger**: Red (#FF3366)

### Animations
- Smooth transitions and hover effects
- Pulsating live indicators
- Slide-in animations for content
- Rotating theme toggle
- Bouncing cricket ball icon

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 968px
- Desktop: > 968px

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid, Flexbox, Variables
- **JavaScript (ES6+)**: Vanilla JS for functionality
- **Google Fonts**: Bebas Neue & Chakra Petch
- **Google Maps API**: Stadium locations (optional)
- **RapidAPI**: Cricket data (optional)

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 🔮 Future Enhancements

- [ ] Player statistics and profiles
- [ ] Ball-by-ball commentary
- [ ] Match highlights and videos
- [ ] Social media integration
- [ ] Push notifications for live matches
- [ ] Fantasy team builder
- [ ] Match predictions and polls
- [ ] User accounts with favorites
- [ ] Progressive Web App (PWA) support
- [ ] Multiple language support

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- IPL and BCCI for the inspiration
- Cricket APIs for data
- Google Maps for location services
- The cricket community



## ⚠️ Disclaimer

This is an **educational project** and is not affiliated with BCCI, IPL, or any cricket organization. All team names, logos, and trademarks are the property of their respective owners.

For official IPL information, visit [iplt20.com](https://www.iplt20.com/)

---

**Made with ❤️ for Cricket Fans**

🏏 Enjoy the IPL excitement! 🏏
