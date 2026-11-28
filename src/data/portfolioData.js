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
      'JavaScript',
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
        title: 'stack overflow big data processing',
        description:
          'Processed 65,000+ Stack Overflow Developer Survey responses with PySpark on an AWS EMR cluster and wrote the transformed dataset to S3 as Parquet.',
        tech: 'PYTHON, PYSPARK, AWS EMR, S3 PARQUET',
        image: '/projects/traceflow.svg',
        github: 'https://github.com/dpghazi/stack-overflow-big-data-processing',
        external: '',
      },
      {
        title: 'pink morsel',
        description:
          'Interactive Dash and Plotly dashboard exploring 5,600+ daily sales records across four US regions, backed by Pandas and PyTest.',
        tech: 'PYTHON, DASH, PLOTLY, PANDAS, PYTEST',
        image: '/projects/nebula.svg',
        github: 'https://github.com/dpghazi/quantium-transaction-dashboard',
        external: '',
      },
      {
        title: 'credit card fraud detection',
        description:
          'Compared logistic regression, random forest, and feed-forward neural network models on European cardholder transactions to catch fraudulent charges.',
        tech: 'PYTHON, JUPYTER NOTEBOOK, MACHINE LEARNING',
        image: '/projects/relay.svg',
        github: 'https://github.com/dpghazi/credit-card-fraud-detection',
        external: '',
      },
      {
        title: 'cisco sextant dashboard',
        description:
          'React dashboard displaying public IPv4/IPv6 details alongside real-time Pylon packet latency metrics.',
        tech: 'REACT.JS, JAVASCRIPT',
        image: '/projects/terracotta.svg',
        github: 'https://github.com/dpghazi/cisco-sextant-dashboard',
        external: '',
      },
    ],
    cards: [
      {
        title: 'Setlist Scout',
        description:
          'Pulls your Spotify top artists and cross-references them against the Setlist.fm API to surface upcoming and recent live shows — so you don\'t miss a tour announcement buried in your feed.',
        tech: 'Python, Spotify API, Setlist.fm API',
        github: 'https://github.com/dpghazi/setlist-scout',
        external: 'https://dpghazi.github.io/setlist-scout/',
      },
      {
        title: 'Log Whisperer',
        description:
          'Paste any stack trace or system log and get a plain-English breakdown of what went wrong, which component failed, and where to look next. Built from daily frustration debugging telemetry logs.',
        tech: 'Python, OpenAI API, Click',
        github: 'https://github.com/dpghazi/log-whisperer',
        external: 'https://dpghazi.github.io/log-whisperer/',
      },
      {
        title: 'SF Drift',
        description:
          'Suggests a San Francisco neighborhood to walk through based on live weather, air quality, and what\'s happening nearby — a small tool for days when you want to get outside but can\'t decide where.',
        tech: 'React, JavaScript, Open-Meteo API',
        github: 'https://github.com/dpghazi/sf-drift',
        external: 'https://dpghazi.github.io/sf-drift/',
      },
    ],
  },

  footer: {
    line1: 'Built and designed by Donald Ghazi.',
    line2: 'All rights reserved. © 2026',
  },
};
