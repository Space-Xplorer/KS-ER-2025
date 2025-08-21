# 🚀 Mission KS - Kaksya Sastra Space Escape Room

An interactive space exploration escape room challenge built with Next.js, React, and Bootstrap. Users embark on a mission through various stages including quizzes, puzzles, and space-themed challenges.

## ✨ Features

- **Interactive Escape Room**: Multi-stage space mission experience
- **Responsive Design**: Bootstrap 5.3.2 with custom neon effects
- **Real-time Progress**: Live tracking through quiz and puzzle stages  
- **Visual Effects**: Confetti celebrations, star field animations, neon hover effects
- **Sound Effects**: Dynamic audio feedback for user interactions
- **Data Collection**: CSV-based user registration and feedback system
- **Production Ready**: Optimized build with error boundaries and analytics support

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 18, Bootstrap 5.3.2
- **Animations**: Framer Motion
- **Effects**: Canvas Confetti, Custom CSS animations
- **Styling**: Bootstrap + Custom CSS with neon themes
- **Build**: SWC compiler, production optimizations
- **Deployment**: Vercel/Netlify ready

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Installation

1. Clone the repository
```bash
git clone [your-repo-url]
cd mission-ks-escape-room
```

2. Install dependencies
```bash
npm install
# or
pnpm install
```

3. Run development server
```bash
npm run dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Main page component
│   ├── sitemap.ts         # SEO sitemap
│   ├── robots.ts          # Robots.txt
│   └── api/               # API routes
│       ├── register/      # User registration endpoint
│       └── feedback/      # Feedback collection endpoint
├── src/
│   ├── components/        # React components
│   │   ├── IntroStage.jsx        # Welcome screen
│   │   ├── QuizStage.jsx         # Knowledge challenge
│   │   ├── CountdownStage.jsx    # Timed puzzle
│   │   ├── ClueReveal.jsx        # Final reveal
│   │   ├── RegistrationStage.jsx # User registration
│   │   ├── StarField.jsx         # Background animation
│   │   ├── Loading.jsx           # Loading screen
│   │   └── ErrorBoundary.jsx     # Error handling
│   ├── utils/
│   │   └── analytics.js   # Analytics tracking utilities
│   ├── App.jsx            # Main application component
│   └── index.css          # Custom styles and animations
├── public/                # Static assets
│   └── ks-logo.png       # Application logo
└── data/                  # Data storage
    ├── registrations.csv  # User registration data
    └── feedback.csv       # User feedback data
```

## 🎮 Game Flow

1. **Registration Stage**: User enters email and phone
2. **Intro Stage**: Mission briefing and context
3. **Quiz Stage**: Space knowledge challenge (6 questions)
4. **Countdown Stage**: Timed problem-solving puzzle
5. **Clue Reveal**: Mission completion and feedback collection

## 🎨 Key Features

### Neon Hover Effects
- Interactive quiz options with glowing neon borders
- Smooth transitions and hover animations
- Color-coded feedback (success/error states)

### Enhanced Audio
- Multi-layered celebratory sound effects
- Increased volume for final mission completion
- Web Audio API implementation with fallbacks

### Production Optimizations
- Error boundaries for graceful error handling
- Loading states for better UX
- SEO metadata and sitemap generation
- Security headers and performance optimizations
- Analytics tracking ready

## 🔧 Configuration

### Environment Variables

Create `.env.local` for development:
```bash
NEXT_PUBLIC_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Create `.env.production` for production:
```bash
NEXT_PUBLIC_ENV=production
NEXT_PUBLIC_APP_URL=https://your-domain.com
# NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

### Customization

#### Adding Analytics
Uncomment and configure Google Analytics in:
- `.env.production` - Add your GA tracking ID
- `src/utils/analytics.js` - Analytics events are pre-configured

#### Styling Customization
- `src/index.css` - Custom CSS animations and neon effects
- Bootstrap variables can be overridden in CSS
- Neon colors defined in CSS custom properties

## 📦 Build & Deployment

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Deploy to Vercel
```bash
npm i -g vercel
vercel
```

### Deploy to Netlify
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `.next`

## 🔒 Security Features

- XSS protection headers
- Content Security Policy
- Frame options protection  
- Input sanitization
- Error boundary protection

## 📊 Analytics Events

The application tracks:
- Page views and user progress
- Quiz completion rates and scores
- Mission completion times
- User interaction patterns

## 🐛 Error Handling

- Custom error boundaries for graceful failures
- Fallback UI for broken components
- Console logging in development
- Production error reporting ready

## 📝 Data Collection

- User registration data stored in CSV format
- Feedback collection with ratings and comments
- Timestamp tracking for user sessions
- GDPR-friendly data handling

## 🎯 Performance

- Next.js 15 with SWC compiler
- Image optimization
- Bundle size optimization
- Lazy loading components
- Production console.log removal

## 🌟 Browser Support

- Chrome 88+
- Firefox 87+
- Safari 14+
- Edge 88+

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 🆘 Support

For issues and questions:
- Check existing GitHub issues
- Create a new issue with detailed description
- Include browser and environment information

## 🎉 Acknowledgments

- Kaksya Sastra for the educational mission
- ISRO for space mission inspiration
- Bootstrap team for the CSS framework
- Framer Motion for smooth animations

---

**🚀 Ready for launch! Deploy your space mission today!**
