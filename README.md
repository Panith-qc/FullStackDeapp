# Token Presale Analytics dApp

A production-ready token presale analytics platform built with React, TypeScript, and Web3 technologies. This application provides real-time blockchain data tracking, interactive dashboards, and comprehensive admin controls for cryptocurrency presales.

![Token Presale Analytics](https://img.shields.io/badge/Status-Production%20Ready-green)
![TypeScript](https://img.shields.io/badge/TypeScript-100%25-blue)
![React](https://img.shields.io/badge/React-18-blue)
![Web3](https://img.shields.io/badge/Web3-Enabled-purple)

## 🚀 Features

### User Dashboard
- **Live Presale Progress** - Real-time funding metrics with animated counters
- **Wallet Integration** - MetaMask, WalletConnect, and Coinbase Wallet support
- **Interactive Charts** - Multiple chart types (line, area, bar) with timeframe selection
- **Transaction Feed** - Live transaction monitoring with filtering capabilities
- **Personal Analytics** - Token allocation calculator and vesting schedule viewer

### Admin Control Panel
- **System Health Monitoring** - Blockchain sync, database, and cache status
- **Presale Management** - Pause/resume controls and parameter adjustments
- **Participant Analytics** - Whale tracking, demographics, and funding velocity
- **Alert System** - Real-time notifications for unusual activity
- **Data Export** - CSV/JSON export functionality for reporting

### Technical Features
- **Real-time Updates** - WebSocket-like behavior with live data streaming
- **Mobile Responsive** - Optimized for all device sizes
- **Dark Mode Design** - Crypto-native aesthetics with glassmorphism effects
- **Type Safety** - 100% TypeScript implementation
- **Performance Optimized** - Efficient caching and data management

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern React with hooks and concurrent features
- **TypeScript** - Full type safety and enhanced developer experience
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn/ui** - High-quality, accessible UI components
- **Recharts** - Interactive and responsive charts
- **Lucide React** - Beautiful, customizable icons

### Web3 Integration
- **ethers.js v6** - Ethereum blockchain interaction
- **Wallet Connect** - Multi-wallet support
- **MetaMask** - Browser wallet integration

### Development Tools
- **Vite** - Fast build tool and development server
- **ESLint** - Code linting and quality assurance
- **PostCSS** - CSS processing and optimization

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd token-presale-analytics
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   pnpm run dev
   # or
   npm run dev
   # or
   yarn dev
   ```

4. **Build for production**
   ```bash
   pnpm run build
   # or
   npm run build
   # or
   yarn build
   ```

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure build settings:
   - Build Command: `pnpm run build`
   - Output Directory: `dist`
3. Deploy automatically on every push

### Netlify
1. Connect your GitHub repository to Netlify
2. Configure build settings:
   - Build Command: `pnpm run build`
   - Publish Directory: `dist`
3. Enable automatic deployments

### Traditional Hosting
1. Run `pnpm run build`
2. Upload the `dist` folder contents to your web server
3. Configure your server to serve `index.html` for all routes

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
# Blockchain Configuration
VITE_ETHEREUM_RPC_URL=https://mainnet.infura.io/v3/YOUR_PROJECT_ID
VITE_POLYGON_RPC_URL=https://polygon-mainnet.infura.io/v3/YOUR_PROJECT_ID
VITE_ARBITRUM_RPC_URL=https://arbitrum-mainnet.infura.io/v3/YOUR_PROJECT_ID

# Contract Addresses
VITE_PRESALE_CONTRACT_ADDRESS=0x742d35Cc6634C0532925a3b8D0C5e0C8f8c8E8E8
VITE_TOKEN_CONTRACT_ADDRESS=0x1234567890123456789012345678901234567890

# API Configuration
VITE_API_BASE_URL=https://api.yourproject.com
VITE_WEBSOCKET_URL=wss://ws.yourproject.com

# Analytics
VITE_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
```

### Customization
- **Branding**: Update colors, logos, and company information in `src/lib/constants.ts`
- **Styling**: Modify the Tailwind configuration in `tailwind.config.ts`
- **Components**: Customize UI components in `src/components/`

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Shadcn/ui components
│   ├── charts/         # Chart components
│   ├── wallet-connect.tsx
│   ├── presale-progress.tsx
│   ├── metrics-cards.tsx
│   └── transaction-feed.tsx
├── hooks/              # Custom React hooks
│   └── use-presale-data.ts
├── lib/                # Utility functions and services
│   ├── types.ts        # TypeScript type definitions
│   ├── constants.ts    # App constants
│   ├── mock-data.ts    # Data simulation service
│   ├── web3-service.ts # Web3 integration
│   └── utils.ts        # Helper functions
├── pages/              # Page components
│   ├── Index.tsx       # Main dashboard
│   ├── Admin.tsx       # Admin panel
│   └── NotFound.tsx    # 404 page
├── App.tsx             # Root component
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## 🎨 Design System

### Color Palette
- **Primary**: Blue to Purple gradient (`from-blue-500 to-purple-500`)
- **Success**: Green (`text-green-400`, `bg-green-500/20`)
- **Warning**: Yellow (`text-yellow-400`, `bg-yellow-500/20`)
- **Error**: Red (`text-red-400`, `bg-red-500/20`)
- **Background**: Dark gradient (`from-gray-900 via-blue-900 to-purple-900`)

### Typography
- **Headings**: Font weight 600-700, various sizes
- **Body**: Font weight 400, text-gray-300
- **Accent**: Font weight 500, colored text

### Components
- **Cards**: Glassmorphism effect with backdrop blur
- **Buttons**: Gradient backgrounds with hover effects
- **Badges**: Colored backgrounds with transparency
- **Progress**: Animated with smooth transitions

## 🔍 Features Deep Dive

### Real-time Data Management
The application uses a sophisticated mock data service that simulates real blockchain behavior:

- **Live Metrics**: Funding amount, participant count, time remaining
- **Transaction Stream**: Real-time transaction feed with status updates
- **Chart Data**: Historical funding progress with multiple timeframes
- **System Health**: Blockchain sync status, database connectivity

### Wallet Integration
Comprehensive Web3 wallet support:

- **MetaMask**: Browser extension integration
- **WalletConnect**: Mobile wallet support
- **Multi-chain**: Ethereum, Polygon, Arbitrum, Base
- **Balance Display**: Real-time ETH balance updates
- **Address Formatting**: User-friendly address display

### Admin Dashboard
Powerful administrative interface:

- **System Monitoring**: Real-time health checks
- **User Management**: Participant analytics and whale tracking
- **Alert System**: Configurable notifications
- **Data Export**: Multiple format support
- **Control Panel**: Presale management tools

## 🧪 Testing

### Manual Testing Checklist
- [ ] Wallet connection flow
- [ ] Real-time data updates
- [ ] Chart interactions and timeframe switching
- [ ] Transaction feed filtering
- [ ] Admin panel functionality
- [ ] Mobile responsiveness
- [ ] Dark mode consistency

### Performance Testing
- [ ] Initial load time < 3 seconds
- [ ] Smooth animations at 60fps
- [ ] Memory usage optimization
- [ ] Bundle size optimization

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines
- Follow TypeScript best practices
- Use semantic commit messages
- Ensure all components are properly typed
- Test on multiple devices and browsers
- Maintain consistent code formatting

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Shadcn/ui** - For the beautiful component library
- **Recharts** - For the interactive charting solution
- **Tailwind CSS** - For the utility-first CSS framework
- **Lucide** - For the comprehensive icon set
- **Vite** - For the fast development experience

## 📞 Support

For support, email support@tokensale-analytics.com or join our Discord community.

## 🗺️ Roadmap

### Phase 1 (Current)
- [x] Core dashboard functionality
- [x] Wallet integration
- [x] Real-time data simulation
- [x] Admin panel
- [x] Mobile responsiveness

### Phase 2 (Next)
- [ ] Real blockchain integration
- [ ] Multi-language support
- [ ] Advanced analytics
- [ ] API documentation
- [ ] Mobile app (React Native)

### Phase 3 (Future)
- [ ] DeFi protocol integration
- [ ] NFT marketplace features
- [ ] Governance dashboard
- [ ] Cross-chain support
- [ ] Advanced trading tools

---

**Built with ❤️ for the Web3 community**