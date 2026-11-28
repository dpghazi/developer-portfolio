/**
 * Central portfolio content configuration.
 * Populated from Donald Park Ghazi's resume, donaldghazi.com, and github.com/dpghazi.
 */
export const portfolioData = {
  brandName: 'Donald Ghazi',
  greetingPrefix: 'hi, ',
  greetingName: 'donald',
  greetingSuffix: ' here.',
  heroSubtitle:
    'I live in San Francisco, debug humanoid robot software by day, and build small tools around music, travel, and everyday curiosities on the side.',
  email: 'donald@donaldghazi.com',

  socialLinks: {
    email: 'mailto:donald@donaldghazi.com',
    github: 'https://github.com/dpghazi',
    linkedin: 'https://www.linkedin.com/in/dpghazi/',
  },

  about: {
    heading: '/ about me',
    paragraphs: [
      {
        parts: [
          { text: "I'm a " },
          { text: 'Support Engineer', bold: true },
          { text: ' on the ' },
          { text: 'Optimus', bold: true },
          { text: ' software team at ' },
          { text: 'Tesla', link: 'https://www.tesla.com/' },
          {
            text: ' down in Palo Alto. A lot of my week goes into tracing telemetry glitches, untangling sensor logs, and bridging the gap between field operations and the engineers writing the code.',
          },
        ],
      },
      {
        parts: [
          { text: 'Before that, I studied ' },
          { text: 'Cognitive Science', bold: true },
          { text: ' and ' },
          { text: 'Education', bold: true },
          { text: ' at ' },
          { text: 'UC Berkeley', link: 'https://www.berkeley.edu/' },
          {
            text: " — which left me with a lasting soft spot for how people learn, think, and interact with messy systems. I'm especially drawn to where ",
          },
          { text: 'machine learning', bold: true },
          { text: ' and ' },
          { text: 'user experience', bold: true },
          {
            text: ' meet, using real data to understand what makes products feel intuitive.',
          },
        ],
      },
    ],
    techHeading: 'Here are some technologies I have been working with:',
    techStack: [
      'Python',
      'React.js',
      'JavaScript ES6+',
      'PostgreSQL',
      'LLM APIs',
      'REST APIs & Webhooks',
      'AWS',
      'Linux & Git',
    ],
    closingNote:
      "Away from the terminal, you'll usually find me digging for electronic tracks (hit the spinning icon in the corner if you want a soundtrack), taking long walks around SF, or planning the next trip.",
    avatarSrc: '/donald.jpg',
    avatarAlt: 'Donald Ghazi',
  },

  experience: {
    heading: '/ experience',
    roles: [
      {
        company: 'Tesla',
        title: 'Support Engineer, Optimus',
        range: 'SEP 2023 - PRESENT  •  PALO ALTO, CA',
        bullets: [
          "Frontline support for Tesla's Optimus software team — monitoring telemetry pipelines and triaging fleet incidents in Jira.",
          'Tracked down recurring sensor issues like thermal throttling and firmware timeouts using AWS OpenSearch logs and custom Python parsers (Pandas, NumPy).',
          'Investigated a fleet-wide telemetry latency spike and traced it to unindexed PostgreSQL queries, then documented Linux CLI recovery runbooks in Confluence for field engineers.',
          'Wired Grafana alerts to Mattermost with a Python REST webhook so critical issues reach engineering right away.',
        ],
      },
      {
        company: 'OpenHarbor',
        title: 'Product Support Specialist',
        range: 'JAN 2023 - AUG 2023  •  REMOTE',
        bullets: [
          'Ran technical support for an automated crypto trading platform via Intercom, reproducing edge-case bugs before handing them off to engineering.',
          'Tested Binance API endpoints in Postman and checked Datadog logs to figure out whether failures were on the user side or the exchange side.',
          'Queried PostgreSQL transaction logs to investigate balance discrepancies and triaged iOS crashes in Sentry with clear reproduction steps.',
        ],
      },
      {
        company: 'Streamlabs @ Logitech',
        title: 'Technical Support Specialist',
        range: 'OCT 2021 - NOV 2022  •  SAN FRANCISCO, CA',
        bullets: [
          "Supported content creators on Streamlabs' live broadcasting platform through Zendesk across streaming infrastructure, widgets, and alerts.",
          'Used Chrome DevTools to trace widget failures to WebSocket drops and separate local network issues from server-side bugs.',
          'Debugged HTML, CSS, and JavaScript conflicts in custom stream overlays that were breaking Alerts and Chatbox.',
        ],
      },
      {
        company: 'SafeInHome',
        title: 'Technical Support Specialist',
        range: 'SEP 2020 - SEP 2021  •  WALNUT CREEK, CA',
        bullets: [
          'Supported IoT home monitoring systems remotely in Freshdesk, guiding field techs through sensor pairing, signal interference, and connection drops.',
          'Isolated connectivity issues between hardware faults, mesh networks, and local ISPs so tickets landed with the right team.',
        ],
      },
      {
        company: 'ChakraEdge',
        title: 'Product Research Intern',
        range: 'AUG 2019 - APR 2020  •  SAN FRANCISCO, CA',
        bullets: [
          'Audited competing wellness platforms for scheduling and payment gaps, and shadowed salon owners on-site to see how their workflows actually ran.',
          'Built Typeform churn surveys and analyzed the responses in Python and Pandas to help guide where new booking features lived in the UI.',
        ],
      },
    ],
  },

  projects: {
    heading: '/ projects',
    viewAllLabel: 'View all on GitHub',
    viewAllUrl: 'https://github.com/dpghazi?tab=repositories',
    featured: [
      {
        title: 'last train home',
        description:
          'San Francisco nightlife and last-train cutoff planner combining OpenStreetMap walking routes, BART/Caltrain schedules, and live Open-Meteo weather.',
        tech: 'PYTHON, JAVASCRIPT, LEAFLET, OPEN-METEO API, PYTEST',
        image: '/projects/traceflow.svg',
        github: 'https://github.com/dpghazi/last-train-home',
        external: 'https://dpghazi.github.io/last-train-home/',
      },
      {
        title: 'fare glitch',
        description:
          'Mistake-fare and positioning-hub anomaly scanner backed by multi-provider LLM retries (OpenAI, Anthropic, xAI), SQLite telemetry, and live Frankfurter FX rates.',
        tech: 'PYTHON, PYDANTIC, HTTPX, FRANKFURTER API, PYTEST',
        image: '/projects/nebula.svg',
        github: 'https://github.com/dpghazi/fare-glitch',
        external: 'https://dpghazi.github.io/fare-glitch/',
      },
      {
        title: 'golden hour stroll',
        description:
          'Neighborhood walk recommender for San Francisco that scores scenic, low-grade OpenStreetMap loops against live Open-Meteo wind, cloud cover, and sunset data.',
        tech: 'PYTHON, LEAFLET, OPEN-METEO API, WEB SPEECH API',
        image: '/projects/relay.svg',
        github: 'https://github.com/dpghazi/golden-hour-stroll',
        external: 'https://dpghazi.github.io/golden-hour-stroll/',
      },
      {
        title: 'crate & bpm',
        description:
          'Electronic music harmonic setlist and transition builder using Camelot wheel compatibility math, BPM drift scoring, and live iTunes Search audio previews.',
        tech: 'PYTHON, JAVASCRIPT, CAMELOT MATH, ITUNES API, PYTEST',
        image: '/projects/terracotta.svg',
        github: 'https://github.com/dpghazi/crate-and-bpm',
        external: 'https://dpghazi.github.io/crate-and-bpm/',
      },
    ],
    cards: [
      {
        title: 'TMDb Movie Data Analysis',
        description:
          'Exploratory analysis of 10,000 TMDb movies looking at how budgets, genres, and ratings relate to box office revenue.',
        tech: 'Python, Pandas, Jupyter Notebook',
        github: 'https://github.com/dpghazi/tmdb-movie-data-analysis',
        external: '',
      },
      {
        title: 'Time-Series Forecasting (Prophet)',
        description:
          'Time-series forecasting notebook using Prophet to model seasonal trends and predict future avocado prices.',
        tech: 'Python, Prophet, Jupyter Notebook',
        github: 'https://github.com/dpghazi/time-series-forecasting-using-prophet',
        external: '',
      },
      {
        title: 'Skyscanner Flight Schedule',
        description:
          "Flight date picker built with Skyscanner's Backpack UI components and covered by automated React tests.",
        tech: 'React.js, JavaScript, Backpack',
        github: 'https://github.com/dpghazi/skyscanner-flight-schedule',
        external: '',
      },
      {
        title: 'E-Commerce A/B Testing',
        description:
          'Hypothesis testing and conversion analysis on e-commerce traffic to evaluate whether to ship a redesigned landing page.',
        tech: 'Python, Statistics, Jupyter Notebook',
        github: 'https://github.com/dpghazi/ecommerce-ab-testing',
        external: '',
      },
      {
        title: 'Twitter API Data Analysis',
        description:
          'Collected and cleaned WeRateDogs tweets via the Twitter API and paired them with image classification outputs.',
        tech: 'Python, Twitter API, Pandas',
        github:
          'https://github.com/dpghazi/twitter-api-web-scraping-and-data-analysis',
        external: '',
      },
      {
        title: 'Personal Website (AWS)',
        description:
          'Earlier hand-coded personal site in HTML, CSS, and JavaScript, hosted on AWS S3 with Route 53 and CloudFront.',
        tech: 'HTML, CSS, JavaScript, AWS',
        github: 'https://github.com/dpghazi/personal-website-aws',
        external: '',
      },
    ],
  },

  footer: {
    line1: 'Built and designed by Donald Ghazi.',
    line2: 'All rights reserved. © 2026',
  },
};
