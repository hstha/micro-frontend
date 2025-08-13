# Micro Frontend Platform (MFP) - Educational Project

A comprehensive educational project demonstrating micro frontend architecture using **Webpack Module Federation**. This project showcases how to build, integrate, and deploy independent frontend applications that work together as a unified system.

## 🎯 Project Overview

This project implements a micro frontend architecture with four independent applications:

- **Container** - The host application that orchestrates all micro frontends
- **Marketing** - Landing and pricing pages (React)
- **Auth** - Authentication flows with sign-in/sign-up (React)
- **Dashboard** - Protected dashboard interface (Vue 3)

Each application can be developed, tested, and deployed independently while seamlessly integrating into the main container application.

## 🏗️ Architecture

### Micro Frontend Pattern

This project uses **Webpack Module Federation** to achieve true runtime integration of independently deployed applications.

```
┌───────────────────────────────────────────────────┐
│                   Container App                   │
│                  (Host - Port 8080)               │
│  ┌─────────────────────────────────────────────┐  │
│  │           Header & Navigation               │  │
│  └─────────────────────────────────────────────┘  │
│  ┌──────────────┬──────────────┬──────────────┐   │
│  │  Marketing   │    Auth      │  Dashboard   │   │
│  │  Remote      │   Remote     │   Remote     │   │
│  │  (8081)      │   (8082)     │   (8083)     │   │
│  │              │              │              │   │
│  │  - Landing   │  - SignIn    │  - Vue 3     │   │
│  │  - Pricing   │  - SignUp    │  - Charts    │   │
│  └──────────────┴──────────────┴──────────────┘   │
└───────────────────────────────────────────────────┘
```

### Technology Stack

#### Container Application
- **Framework**: React 17
- **Router**: React Router DOM v5
- **UI Library**: Material-UI v4
- **Port**: 8080
- **Role**: Host application, manages routing and state

#### Marketing Application
- **Framework**: React 17
- **Router**: React Router DOM v5
- **UI Library**: Material-UI v4
- **Port**: 8081
- **Exposed Module**: `./MarketingApp`

#### Auth Application
- **Framework**: React 17
- **Router**: React Router DOM v5
- **UI Library**: Material-UI v4
- **Port**: 8082
- **Exposed Module**: `./AuthApp`

#### Dashboard Application
- **Framework**: Vue 3
- **UI Library**: PrimeVue 3
- **Charts**: Chart.js 3
- **Port**: 8083
- **Exposed Module**: `./DashboardApp`

## 📁 Project Structure

```
mfp/
├── container/              # Host application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js         # Main app with routing
│   │   ├── bootstrap.js   # Async bootstrap
│   │   ├── index.js
│   │   └── components/
│   │       ├── Header.js        # Navigation header
│   │       ├── Progress.js      # Loading indicator
│   │       ├── AuthApp.js       # Auth integration
│   │       ├── MarketingApp.js  # Marketing integration
│   │       └── DashboardApp.js  # Dashboard integration
│   ├── webpack.common.js
│   ├── webpack.dev.js
│   ├── webpack.prod.js
│   └── package.json
│
├── marketing/             # Marketing micro frontend
│   ├── public/
│   ├── src/
│   │   ├── App.js
│   │   ├── bootstrap.js
│   │   └── components/
│   │       ├── Landing.js
│   │       └── Pricing.js
│   └── webpack.*.js
│
├── auth/                  # Authentication micro frontend
│   ├── public/
│   ├── src/
│   │   ├── App.js
│   │   ├── bootstrap.js
│   │   └── components/
│   │       ├── Signin.js
│   │       └── Signup.js
│   └── webpack.*.js
│
├── dashboard/             # Dashboard micro frontend (Vue)
│   ├── public/
│   ├── src/
│   │   ├── bootstrap.js
│   │   └── components/
│   │       └── Dashboard.vue
│   └── webpack.*.js
│
└── .github/
    └── workflows/         # CI/CD pipelines
        ├── container.yaml
        ├── marketing.yaml
        ├── auth.yaml
        └── dashboard.yaml
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Basic understanding of React and Vue

### Installation

1. **Clone the repository**
   ```bash
   cd mfp
   ```

2. **Install dependencies for all applications**

   ```bash
   # Container
   cd container
   npm install

   # Marketing
   cd ../marketing
   npm install

   # Auth
   cd ../auth
   npm install

   # Dashboard
   cd ../dashboard
   npm install
   ```

### Running in Development Mode

You need to run all four applications simultaneously. Open four terminal windows:

**Terminal 1 - Container (Host)**
```bash
cd container
npm start
# Runs on http://localhost:8080
```

**Terminal 2 - Marketing**
```bash
cd marketing
npm start
# Runs on http://localhost:8081
```

**Terminal 3 - Auth**
```bash
cd auth
npm start
# Runs on http://localhost:8082
```

**Terminal 4 - Dashboard**
```bash
cd dashboard
npm start
# Runs on http://localhost:8083
```

### Accessing the Application

Once all applications are running:

- **Main Application**: http://localhost:8080
- **Routes**:
  - `/` - Marketing landing page
  - `/pricing` - Pricing page
  - `/auth/signin` - Sign in page
  - `/auth/signup` - Sign up page
  - `/dashboard` - Dashboard (requires sign-in)

## 🔧 How It Works

### Module Federation Configuration

#### Container (Host)
```javascript
new ModuleFederationPlugin({
  name: 'container',
  remotes: {
    marketing: 'marketing@http://localhost:8081/remoteEntry.js',
    auth: 'auth@http://localhost:8082/remoteEntry.js',
    dashboard: 'dashboard@http://localhost:8083/remoteEntry.js'
  },
  shared: packageJson.dependencies
})
```

#### Remote Applications
Each remote exposes its bootstrap module:
```javascript
new ModuleFederationPlugin({
  name: 'marketing', // or 'auth', 'dashboard'
  filename: 'remoteEntry.js',
  exposes: {
    './MarketingApp': './src/bootstrap'
  },
  shared: packageJson.dependencies
})
```

### Communication Between Applications

#### 1. **Navigation Integration**
Each micro frontend communicates with the container for routing:

```javascript
mount(ref.current, {
  initialPath: history.location.pathname,
  onNavigate: ({ pathname: nextPathname }) => {
    history.push(nextPathname);
  }
});
```

#### 2. **State Management**
The container manages global state (e.g., authentication):

```javascript
const [isSignedIn, setIsSignedIn] = React.useState(false);

// Pass down to Auth app
<AuthApp onSignIn={() => setIsSignedIn(true)} />

// Protect Dashboard route
{!isSignedIn && <Redirect to="/" />}
```

#### 3. **CSS Isolation**
Using Material-UI's `StylesProvider` to prevent CSS conflicts:

```javascript
const generateClassName = createGenerateClassName({
  productionPrefix: 'container',
});
```

### Lazy Loading

Micro frontends are lazy loaded for optimal performance:

```javascript
const LazyAuthApp = React.lazy(() => import('./components/AuthApp'));
const LazyMarketingApp = React.lazy(() => import('./components/MarketingApp'));
const LazyDashboardApp = React.lazy(() => import('./components/DashboardApp'));

<React.Suspense fallback={<Progress />}>
  <Route path="/auth" component={LazyAuthApp} />
</React.Suspense>
```

## 🏭 Production Build

### Building for Production

Each application can be built independently:

```bash
# Build all applications
cd container && npm run build
cd ../marketing && npm run build
cd ../auth && npm run build
cd ../dashboard && npm run build
```

### Production Configuration

The production webpack config uses different public paths:

```javascript
// webpack.prod.js
module.exports = {
  mode: 'production',
  output: {
    filename: '[name].[contenthash].js',
    publicPath: '/container/latest/'
  }
}
```

## 🚢 Deployment

### CI/CD with GitHub Actions

Each micro frontend has its own deployment pipeline:

- **Triggers**: On push to `main` branch when files in the respective folder change
- **Process**:
  1. Install dependencies
  2. Build production bundle
  3. Deploy to AWS S3
  4. Optionally invalidate CloudFront cache

### Deployment Strategy

```
S3 Bucket Structure:
├── container/latest/
│   ├── index.html
│   └── main.[hash].js
├── marketing/latest/
│   └── remoteEntry.js
├── auth/latest/
│   └── remoteEntry.js
└── dashboard/latest/
    └── remoteEntry.js
```

## 📚 Key Learning Concepts

### 1. **Module Federation**
- Runtime integration of independent applications
- Shared dependencies to avoid duplication
- Remote module loading

### 2. **Framework Agnostic**
- React and Vue working together
- Isolated runtime environments
- Framework-specific optimizations

### 3. **Independent Deployments**
- Each app deployed separately
- No need to rebuild container when updating remotes
- Version management strategies

### 4. **Routing Coordination**
- Bi-directional communication
- History synchronization
- Preventing infinite loops

### 5. **CSS Isolation**
- Scoped class names
- Framework-specific styling solutions
- Avoiding global CSS conflicts

### 6. **Performance Optimization**
- Lazy loading of micro frontends
- Code splitting
- Shared dependency deduplication

## 🐛 Common Issues and Solutions

### Issue: Module Not Found
**Solution**: Ensure all applications are running and accessible at their configured ports.

### Issue: CSS Conflicts
**Solution**: Use unique `generateClassName` prefixes for each application using Material-UI.

### Issue: Infinite Routing Loop
**Solution**: Check for pathname equality before triggering navigation in both parent and child apps.

### Issue: CORS Errors
**Solution**: Ensure webpack dev server has CORS headers configured (see `dashboard/webpack.dev.js`).

## 🔍 Development Tips

1. **Start in Order**: Start remotes before the container
2. **Hot Reload**: Changes in remotes automatically reflect in container
3. **Port Conflicts**: Ensure ports 8080-8083 are available
4. **Browser Console**: Module Federation logs helpful debugging info
5. **Network Tab**: Verify `remoteEntry.js` files are loading

## 📖 Further Reading

- [Webpack Module Federation Documentation](https://webpack.js.org/concepts/module-federation/)
- [Micro Frontend Architecture Patterns](https://martinfowler.com/articles/micro-frontends.html)
- [Module Federation Examples](https://github.com/module-federation/module-federation-examples)

## 🎓 Educational Objectives

This project teaches:

- ✅ Micro frontend architecture patterns
- ✅ Webpack Module Federation setup
- ✅ Multi-framework integration (React + Vue)
- ✅ Independent deployment strategies
- ✅ Routing in distributed applications
- ✅ State management across boundaries
- ✅ CSS isolation techniques
- ✅ CI/CD for micro frontends
- ✅ Performance optimization strategies

## 📝 License

This project is for educational purposes.

## 🤝 Contributing

This is an educational project. Feel free to fork and experiment!

---

**Note**: This project demonstrates micro frontend concepts and is designed for learning purposes. Production implementations should consider additional factors like error boundaries, monitoring, security, and more sophisticated state management.
