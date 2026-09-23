// Single source of truth for the project cards and their detail pages.
// Screenshots live in /public/projects; personal data in them is blurred.

export const projects = [
  {
    slug: 'xs-hair-beauty',
    category: 'main',
    name: 'XS Hair & Beauty',
    description: 'A real, in-use full stack salon website with 6 pages and an admin dashboard, built with JWT-secured authentication for managing bookings and content.',
    tags: ['React', 'Vite', 'Tailwind', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: 'https://xs-hair-beauty.vercel.app',
    repoUrl: 'https://github.com/desai1611/xs-hair-beauty',
    role: 'Solo project: design, frontend, backend, deployment and ongoing maintenance. I look after the live site for the salon.',
    overview: [
      'XS Hair & Beauty is a neighbourhood hair and beauty salon in Auckland. They needed a website customers could actually book from, and a way for the owner to update services, prices, offers and photos without touching code.',
      'I built the whole thing end to end: a fast public site, a REST API, and a private admin dashboard. Every page is driven from the database, so the salon can change content themselves while I focus on keeping the site running.',
    ],
    features: [
      'Public site: Home, Hair Services, Beauty Services, Advanced Beauty, Products, Reviews and Contact',
      'Booking form that saves to MongoDB and emails the salon automatically (Nodemailer)',
      'JWT-secured admin dashboard with overview stats and a booking inbox with status tracking (New → Contacted → Completed)',
      'Full CRUD screens for services, products, gallery, offers, transformations and reviews',
      'Service and product search with category filters',
      'Automated tests (Jest + Supertest backend, Vitest frontend) and GitHub Actions CI on every push',
    ],
    images: [
      { src: '/projects/xs-home.webp', caption: 'Home page' },
      { src: '/projects/xs-hair-services.webp', caption: 'Hair services, loaded from the database' },
      { src: '/projects/xs-admin-overview.webp', caption: 'Admin dashboard overview (customer details blurred)' },
      { src: '/projects/xs-admin-bookings.webp', caption: 'Booking inbox with status tracking (contact details blurred)' },
    ],
  },
  {
    slug: 'employee-service-recognition',
    category: 'main',
    name: 'Employee Service Recognition System',
    description: 'A full-stack web application that helps organizations recognize employee service achievements by automatically identifying eligible employees, generating PDF certificates, and sending congratulatory emails.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'PDFKit', 'Nodemailer'],
    repoUrl: 'https://github.com/desai1611/employee-service-recognition-system',
    role: 'Solo project: data model, API, PDF and email pipeline, and the dashboard UI.',
    overview: [
      'Recognising long-serving staff is easy to forget and tedious to do by hand. HR has to work out who hit 5 or 10 years, make a certificate for each person and send it out.',
      'This system automates the whole flow. An admin uploads a CSV of employees, and the app calculates years of service, flags who is eligible, generates a personalised PDF certificate and emails it with one click.',
    ],
    features: [
      'CSV upload (Multer + CSV parser) that imports employee records into MongoDB',
      'Automatic years-of-service calculation and 5-year / 10-year eligibility',
      'Personalised PDF certificates generated on the fly with PDFKit',
      'Congratulatory emails sent with Nodemailer, with the sent status tracked per employee',
      'Dashboard with live analytics (total, 5-year, 10-year, emails sent) and a Recharts chart',
      'Searchable, filterable employee directory with a "recognition only" view',
    ],
    images: [
      { src: '/projects/esrs-dashboard.webp', caption: 'Recognition dashboard with live analytics' },
      { src: '/projects/esrs-directory.webp', caption: 'Employee directory (names and emails blurred)' },
      { src: '/projects/esrs-certificate.webp', caption: 'Auto-generated PDF certificate (sample data)' },
    ],
  },
  {
    slug: 'xauusd-research-strategy',
    category: 'side',
    name: 'XAUUSD Research Strategy',
    description: 'A TradingView research indicator for gold (XAUUSD) that detects chart and candlestick patterns, paper-trades every one of them, and reports a live scorecard, alongside a next-candle lean, similar-candle stats and DXY / US10Y context.',
    tags: ['Pine Script v6', 'TradingView', 'Pattern Recognition', 'Statistics'],
    role: 'Solo side project, built out of curiosity about how far rule-based signals can go.',
    overview: [
      'This project researches a simple question about gold (XAUUSD): do the chart and candlestick patterns traders talk about actually predict what happens next?',
      'XAUUSD Research Strategy is a Pine Script v6 indicator that answers it on the chart itself. It detects each pattern as it forms, paper-trades it with a stop and a target, and keeps a running scorecard, so every pattern is judged on its real results instead of its reputation. A live panel sums up the evidence for the next candle, and flags plainly when the numbers are close to a coin flip.',
    ],
    features: [
      'Chart-pattern detection: double and triple tops / bottoms, head & shoulders (and inverse), rectangles, symmetrical / ascending / descending triangles, rising and falling wedges, bull and bear flags, pipe tops / bottoms and narrow-range breakouts',
      'Every detected pattern is labelled on the chart with its breakout target and stop',
      'Pattern scorecard: each pattern is paper-traded (stop vs target), with trade count, hit-target % and average R',
      'Candlestick patterns (hammer, inverted hammer and more) labelled with their own hit-rate on the chart',
      'Next-candle panel: overall lean, a similar-candle (nearest-neighbour) search, expected candle range from ATR, and the % of up candles at this time of day',
      'Market context: higher-timeframe trend, plus the latest DXY and US10Y moves and their correlation with gold',
    ],
    images: [
      { src: '/projects/xauusd-research-chart.webp', caption: 'Live next-candle lean, similar-candle stats, chart patterns and the pattern scorecard on XAUUSD (1h)' },
    ],
    note: 'A personal research tool, not financial advice.',
  },
  {
    slug: 'raja-impulse-entry-strategy',
    category: 'side',
    name: 'Raja Impulse Entry Strategy',
    description: "A TradingView indicator that turns Raja Banks' price-action method for gold into live, rule-based signals: four entry setups, top-down trend, auto-drawn zones, news blackouts, and a colour-coded NOW / LIVE / NEXT banner with entry, stop-loss and target.",
    tags: ['Pine Script v6', 'TradingView', 'Price Action'],
    role: 'Solo side project: I translated a discretionary trading method into exact, testable rules.',
    overview: [
      "This project analyses Raja Banks' price-action method for gold (XAUUSD). The method relies on judgement in the moment: is the trend up, is this a real pullback, is there enough room to the next zone? My research goal was to turn those judgement calls into exact rules that give the same answer every time, so the method can be measured.",
      'The result is a ~670-line Pine Script v6 indicator that encodes the method as precise rules. It shows whether to wait (and exactly why), flags the next setup before it triggers, tracks each signal to its outcome, and keeps an honest scorecard of how each setup has performed on the chart.',
    ],
    features: [
      'Top-down trend: market structure (higher highs / lower lows) or EMA 50 on the 4-hour chart, checked against the daily. Built on closed candles, so signals never repaint',
      'Four entry setups: impulse with the trend, counter-trend impulse at a zone, a candle closing through a zone, and break-and-retest of prior-day / Asia levels',
      'Auto-drawn "thin zones" where candles keep rejecting price, with targets at the next zone or wick fill (capped at 4R) and a minimum-room filter',
      'Risk rules: skip oversized stops and big pullback candles, move the stop to break-even after a profitable 1-hour close, optional daily trade and loss limits',
      'Session filters (London / New York open) and news blackout windows around high-impact US data',
      'Colour-coded action banner (NOW / LIVE / NEXT / PAST), live entry, stop-loss and target lines, alerts, and a stats table with win %, average R and trade count per setup',
    ],
    images: [
      { src: '/projects/gold-lab-chart.webp', caption: 'Indicator running on XAUUSD: NEXT setup banner, zones, levels and the per-setup stats table' },
    ],
    note: 'A personal research tool, not financial advice. The stats table reports real results on the chart, including the setups that do not have an edge.',
  },
  {
    slug: 'gold-market-research',
    category: 'side',
    name: 'Gold Market Research & Backtesting',
    description: 'A JavaScript toolkit that pulls TradingView bar data to test trading ideas: similar-candle (kNN) search, a logistic model and DXY / US10Y correlations. Honest result: direction is close to a coin flip, but candle range is predictable by time of day.',
    tags: ['JavaScript', 'Statistics', 'kNN', 'Backtesting'],
    liveUrl: 'https://claude.ai/artifact/5RzVSuqj7LxaY8H8BuJSJZ',
    liveLabel: 'Research Report',
    role: 'Solo side project covering data collection, modelling and write-up.',
    overview: [
      'Before trusting any trading rule, I wanted to test it. I wrote a JavaScript toolkit that runs in the browser on a TradingView chart, pulls thousands of historical candles and backtests ideas against them.',
      'The most useful result was a negative one: most "predict the next move" ideas land at about 50%. Reporting that honestly, instead of cherry-picking a lucky backtest, was the point of the project.',
    ],
    features: [
      'Browser-console data pipeline that extracts OHLC bars straight from the TradingView chart',
      'Candlestick-pattern hit-rates across ~9,800 hourly candles, split by trend and trading session',
      'Similar-candle search (k-nearest neighbours) with walk-forward, out-of-sample testing',
      'Logistic-regression model on 16 features, with a train/test split to avoid overfitting',
      'Correlation and lead/lag analysis of gold against the US Dollar Index (DXY) and 10-year yield (US10Y)',
    ],
    stats: [
      { value: '~50%', label: 'Candlestick patterns, next-candle direction (H1, 9,822 bars)' },
      { value: '51.7%', label: 'kNN similar-candle search, out-of-sample' },
      { value: '49.5%', label: 'Logistic model, 1-hour direction on unseen data' },
      { value: '0.50', label: 'Correlation: time-of-day forecast vs actual candle range' },
    ],
    images: [
      { src: '/projects/research-report-hero.webp', caption: 'Published research report' },
      { src: '/projects/research-report-results.webp', caption: 'The bottom line: direction ≈ 50/50, range is forecastable' },
      { src: '/projects/research-report-candle.webp', caption: 'Explainer built from a real 15-minute XAUUSD candle' },
    ],
    note: 'Takeaway: direction is close to a coin flip, but volatility (candle range) is genuinely predictable.',
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
