# HealthCare AI - Frontend

Modern, responsive React frontend for the AI-Powered Healthcare Intelligence System built with TypeScript, Vite, and Tailwind CSS.

## 🚀 Features

- **🎨 Modern UI**: Beautiful, responsive design with dark theme
- **⚡ Fast Development**: Vite for instant hot module replacement
- **🎯 Type Safe**: Full TypeScript support
- **📱 Responsive**: Works seamlessly on desktop, tablet, and mobile
- **🌙 Dark Theme**: Eye-friendly dark color scheme
- **♿ Accessible**: WCAG compliant components

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navigation.tsx      # Top navigation bar
│   │   └── Footer.tsx          # Footer component
│   ├── pages/
│   │   ├── Home.tsx            # Landing page
│   │   ├── DiseasePrediction.tsx    # Disease prediction page
│   │   ├── DrugRecommendation.tsx   # Drug recommendation page
│   │   ├── HeartDisease.tsx    # Heart disease risk assessment
│   │   └── Medibot.tsx         # AI chatbot page
│   ├── services/
│   │   └── api.ts              # API service layer
│   ├── App.tsx                 # Main app component
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles
├── index.html                  # HTML template
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript config
├── tailwind.config.js          # Tailwind CSS config
├── postcss.config.js           # PostCSS config
├── vite.config.ts              # Vite config
└── README.md                   # This file
```

## 🛠️ Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env.local
   ```

4. **Update `.env.local` with your API base URL**
   ```
   VITE_API_URL=http://localhost:8000
   ```

## 📦 Development

### Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🎨 Styling

The frontend uses:
- **Tailwind CSS** for utility-first styling
- **Custom CSS** for animations and theming
- **Dark theme** with primary blue accent color

### Color Scheme
- Primary Dark: `#0d1b2a`
- Primary Blue: `#1e90ff`
- Section Background: `#1e1e1e`
- Light Text: `#e0e0e0`

## 🔗 API Integration

The frontend integrates with backend APIs through `/src/services/api.ts`. 

### Available Endpoints

#### Disease Prediction
- `POST /predict-disease` - Predict disease from symptoms
- `GET /disease-info/:disease` - Get disease information

#### Drug Recommendation
- `GET /medicines` - Get list of medicines
- `GET /recommend-drugs/:medicine` - Get drug recommendations
- `GET /medicine-description/:medicine` - Get medicine description

#### Heart Disease Assessment
- `POST /heart-disease-risk` - Assess heart disease risk

#### Chatbot
- `POST /chat` - Send message to chatbot

## 🧩 Components

### Navigation
Top navigation bar with links to all pages. Responsive mobile menu included.

### Footer
Footer with contact information and social media links.

### Pages

#### Home
Landing page with feature overview, how-it-works section, and key benefits.

#### Disease Prediction
- Input symptoms (comma-separated)
- AI-powered disease prediction
- Display results with description, precautions, medications, diet, and workout recommendations

#### Drug Recommendation
- Search for medicines
- Get AI-recommended alternatives
- Links to purchase medicines

#### Heart Disease Assessment
- Comprehensive health form
- Input personal health data
- Get risk score and personalized recommendations

#### Medibot
- Chat interface for AI health assistant
- Real-time messaging
- Medical knowledge-based responses

## 🚀 Building & Deployment

### Build
```bash
npm run build
```

Output will be in the `dist/` folder.

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

## 📝 Environment Variables

Create `.env.local` file in the frontend directory:

```env
VITE_API_URL=http://localhost:8000
```

## 🐛 Troubleshooting

### Port already in use
Change the port in `vite.config.ts`:
```typescript
server: {
  port: 3000  // Change to your desired port
}
```

### API not connecting
Ensure your backend server is running and the `VITE_API_URL` is correct.

### Tailwind CSS not working
Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## 📚 Dependencies

- **react** - UI library
- **react-dom** - React DOM rendering
- **react-router-dom** - Client-side routing
- **axios** - HTTP client
- **lucide-react** - Icon library
- **tailwindcss** - CSS framework
- **vite** - Build tool
- **typescript** - Type safety

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Abhay Singh**
- GitHub: [@AbhaySingh71](https://github.com/AbhaySingh71)
- LinkedIn: [Abhay Singh](https://www.linkedin.com/in/abhay-singh-050a5b293/)
- Twitter: [@AbhaySingh71711](https://x.com/AbhaySingh71711)

## 📞 Support

For issues and questions, please open an issue on GitHub or contact: abhaysingh71711@gmail.com
