export interface Project {
  id: string;
  title: string;
  tagline: string;
  period: string;
  role?: string;
  description: string;
  highlights: string[];
  /** The first link is where the picture goes. */
  links: { label: string; href: string }[];
  skills: string[];
  /** 16:10 screenshot in /public. Without one, the route drawing is shown. */
  image?: string;
}

export const projects: Project[] = [
  {
    id: "the-pass",
    title: "The Pass He Didn't See",
    tagline: "When should an AI say \"I can't see enough\"?",
    period: "Dec 2026",
    role: "Personal project",
    description:
      "A TV picture of a football match hides some players and blurs where the rest are. This project turns the picture into a map, finds the best pass, and tests how often that answer can be trusted. You can drag the players and watch it change.",
    highlights: [
      "From a simulated TV view, the best pass matched the full-pitch answer only 41% of the time (95% interval 38% to 43%) on 2,006 passes",
      "Letting the AI refuse raised that to 75%, but it then answers only 18% of passes. That missed the bar I set in advance",
      "Places players within 0.51 m (median) on matches it had never seen. The ball is still the weak spot, so one tap is usually needed",
    ],
    links: [
      { label: "Live site", href: "https://raaooddee.github.io/the-pass-he-didnt-see/" },
      { label: "Code", href: "https://github.com/Raaooddee/the-pass-he-didnt-see" },
      { label: "Report", href: "https://github.com/Raaooddee/the-pass-he-didnt-see/blob/main/REPORT.md" },
    ],
    skills: ["Python", "PyTorch", "YOLO", "OpenCV", "scikit-learn", "NumPy", "pandas", "JavaScript", "GitHub Actions"],
    image: "/the-pass-screenshot.png",
  },
  {
    id: "four-tickets",
    title: "Four Tickets",
    tagline: "Did employers aim for the H-1B wage cutoffs?",
    period: "Dec 2026",
    role: "Personal project",
    description:
      "In 2026 the H-1B visa lottery began giving higher wage levels more entries. This project uses public Labor Department filings to separate what employers changed from what the lottery does by itself.",
    highlights: [
      "Among offers above the level their job requires, the share just over a wage cutoff rose from 14.7% to 23.0% (+8.3 points, 95% interval 5.7 to 11.4)",
      "That's only about 2% of likely lottery filings. The lottery itself explains most of the wider shift toward higher wage levels",
      "The plan was written before the 2026 results were opened, and comparison groups like universities and visa extensions showed no clear jump",
    ],
    links: [
      { label: "Live site", href: "https://raaooddee.github.io/four-tickets/" },
      { label: "Code", href: "https://github.com/Raaooddee/four-tickets" },
      { label: "Report", href: "https://github.com/Raaooddee/four-tickets/blob/main/REPORT.md" },
    ],
    skills: ["Python", "SQL", "DuckDB", "pandas", "NumPy", "Causal inference", "Bootstrap", "Simulation"],
    image: "/four-tickets-screenshot.png",
  },
  {
    id: "information-gap",
    title: "The Information Gap",
    tagline: "How close can free data get to the betting market?",
    period: "Dec 2026",
    role: "Personal project",
    description:
      "Bookmakers are the best public football forecasters. This project predicts Premier League matches from free data alone, then measures how much of the market's edge it recovers and where it falls short.",
    highlights: [
      "Recovers 82% of the market's edge over 2,280 matches (95% interval 76% to 88%), and 62% on a locked final season run once (17% to 83%)",
      "Finds that about 81% of the market's remaining lead is already there days before kickoff, so late team news isn't the main reason",
      "Saves live forecasts before kickoff and never changes them, so anyone can check the record",
    ],
    links: [
      { label: "Live site", href: "https://raaooddee.github.io/information-gap/" },
      { label: "Code", href: "https://github.com/Raaooddee/information-gap" },
    ],
    skills: ["Python", "SQL", "DuckDB", "scikit-learn", "pandas", "NumPy", "GitHub Actions"],
    image: "/information-gap-screenshot.png",
  },
  {
    id: "who-told-the-gate",
    title: "Who Told the Gate That?",
    tagline: "How easily can an AI help desk be tricked?",
    period: "Dec 2026",
    role: "Personal project",
    description:
      "An AI works the IT help desk at a made-up company, and attackers lie to it to steal accounts. A gate made of ordinary code checks every risky action first. This project attacks the facts that gate relies on, and counts the real employees each defense locks out.",
    highlights: [
      "The strictest gate cut successful attacks from 64% to 29%, and full account takeovers from 23% to 7%",
      "Safety had a price: real employees the AI didn't help rose from 20% to 41%",
      "Everything was frozen before a final test of 3,360 runs on 2 models, and the site shows what still breaks",
    ],
    links: [
      { label: "Live site", href: "https://raaooddee.github.io/who-told-the-gate/" },
      { label: "Code", href: "https://github.com/Raaooddee/who-told-the-gate" },
    ],
    skills: ["Python", "Ollama", "Qwen", "Granite", "SQLite", "Pydantic", "pytest", "JavaScript", "GitHub Actions"],
    image: "/who-told-the-gate-screenshot.png",
  },
  {
    id: "unsaid",
    title: "Unsaid",
    tagline: "Finds what an AI-written medical note left out",
    period: "Dec 2026",
    role: "Personal project",
    description:
      "AI scribes write up doctor visits. A wrong fact is there on the page to catch, but a missing one is not. Unsaid reads the visit and the note, then points to lines that look missing. It's a research demo, not a medical device.",
    highlights: [
      "Runs two fine-tuned models entirely in the browser, so visit text never leaves the device",
      "Catches 11.9% of omissions on a public benchmark at 8.0% false alarms, and shows where it fails",
      "Tested a second version on 86 unseen visits under rules fixed in advance. Its practice gain disappeared, so the original stayed live",
    ],
    links: [
      { label: "Live site", href: "https://unsaid-theta.vercel.app" },
      { label: "Code", href: "https://github.com/Raaooddee/unsaid" },
    ],
    skills: ["Python", "PyTorch", "Hugging Face", "ModernBERT", "ONNX Runtime Web", "TypeScript", "Vite", "GitHub Actions"],
    image: "/unsaid-screenshot.png",
  },
  {
    id: "smarttransit",
    title: "SmartTransit",
    tagline: "A bus planner that tells you when to leave",
    period: "Feb 2026",
    role: "MadData25, team of 4, led frontend and UI",
    description:
      "UW-Madison's Route 80 is hard to plan around. SmartTransit goes past arrival times to answer what students really ask: when should I leave, should I walk instead, how crowded will it be, and is the bus actually coming?",
    highlights: [
      "Estimates crowding and the risk of a bus that never shows up from live bus counts, class times, and weather",
      "Computes segment travel times from GTFS transit data and live Madison Metro positions",
      "Handles Route 80's circular loop by matching each live bus to the right stop sequence",
    ],
    links: [
      { label: "Live site", href: "https://www.smarttransit.help" },
      { label: "Code", href: "https://github.com/Raaooddee/SmartTransit" },
      { label: "Devpost", href: "https://devpost.com/software/smarttransit" },
    ],
    skills: ["Python", "FastAPI", "GTFS", "BusTime API", "Next.js", "TypeScript", "Tailwind CSS", "Leaflet"],
    image: "/smarttransit-screenshot.png",
  },
  {
    id: "pl-watch-party",
    title: "PL Watch Party",
    tagline: "Find where to watch your club, anywhere in the US",
    period: "2026",
    role: "Personal project",
    description:
      "Finding out which bar is showing your match is mostly guesswork. PL Watch Party matches Premier League fixtures to nearby venues and lets fans RSVP, so they know who else will be there.",
    highlights: [
      "Covers a full 380-fixture season, 400+ venues and 64 supporters' groups",
      "Syncs the season's fixtures automatically and ranks Google Places venues by popularity",
      "Shows live attendance as fans RSVP, and sorts venues by distance",
    ],
    links: [
      { label: "Live site", href: "https://pl-watch-party.vercel.app" },
      { label: "Code", href: "https://github.com/Raaooddee/pl-watch-party" },
    ],
    skills: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Google Places API", "football-data.org", "Node.js", "Tailwind CSS"],
    image: "/pl-watch-party-screenshot.png",
  },
  {
    id: "campus-navigator",
    title: "Campus Navigator",
    tagline: "Shortest paths across a real campus map",
    period: "Jun 2025 – Jul 2025",
    role: "UW-Madison",
    description:
      "A Java web app that finds the shortest walk between two campus buildings, and the farthest place you could go from any of them.",
    highlights: [
      "Runs Dijkstra's algorithm on a map of 160+ places and 800+ paths",
      "Stores the graph in a hashtable written from scratch",
      "Serves results through its own HTTP server, tested end to end with JUnit",
    ],
    links: [
      {
        label: "Watch the demo",
        href: "https://mediaspace.wisc.edu/media/Kaltura+Capture+recording+-+July+15th+2025%2C+2%3A00%3A36+pm/1_7p8ao9w1",
      },
    ],
    skills: ["Java", "Graph algorithms", "Data structures", "JUnit"],
  },
  {
    id: "goodneighbor",
    title: "GoodNeighbor",
    tagline: "A directory of charities you can check before you give",
    period: "Nov 2025",
    role: "Founder",
    description:
      "When people want to help, the hard part shouldn't be working out where to give or whether a link is legitimate. GoodNeighbor lists charities by cause and country, then sends you to each one's official donation page.",
    highlights: [
      "Search and filter by cause and country",
      "Clear descriptions, so people can make an informed choice",
      "Never handles payments or takes a cut",
    ],
    links: [
      { label: "Live site", href: "https://goodneighbor-beta.vercel.app" },
      { label: "Code", href: "https://github.com/Raaooddee/goodneighbor" },
    ],
    skills: ["Next.js", "React", "TypeScript"],
    image: "/goodneighbor-screenshot.png",
  },
];
