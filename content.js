/* ------------------------------------------------------------------
   EDIT THIS FILE to change what the portfolio says.
   Photo: save your picture as photo.jpg in this same folder.
   Leave any link or text as "" to hide it.
------------------------------------------------------------------- */
const ME = {
  name: "Mohsin Raza",
  photo: "photo.jpg",
  role: "Cybersecurity and web development student",
  intro: "I study computer science and IT. I build websites and AI projects, and I'm learning how to test and secure them.",
  status: "Open to internships and junior roles",

  links: {
    email: "mohsinrazaa925@gmail.com",
    github: "https://github.com/Mohsin-Razaa",
    linkedin: "https://www.linkedin.com/in/mohsinrazauol/",
    resume: ""              // for example "resume.pdf", saved in this folder
  },

  about: [
    "I'm a computer science and IT student focused on the point where web development and security meet. I like knowing how a page is built, and then working out how someone might misuse it.",
    "My coursework has given me a solid base in artificial intelligence, from search algorithms to document Q&A. I measure what I build, and I report the results that didn't work as well as the ones that did."
  ],
  education: [
    { title: "Degree in computer science and IT", place: "", when: "In progress", text: "Programming, databases, networks and artificial intelligence." },
    { title: "Web application security", place: "", when: "Self-study", text: "Working through the OWASP Top 10 with hands-on practice labs." }
  ],

  // [name, logo]  Logos are listed in LOGOS at the bottom of this file.
  skills: [
    { area: "Web", items: [["HTML", "html"], ["CSS", "css"], ["JavaScript", "js"], ["React", "react"], ["Node.js", "node"]] },
    { area: "Programming and data", items: [["Python", "python"], ["C++", "cpp"], ["MySQL", "mysql"], ["pandas", "pandas"], ["NumPy", "numpy"]] },
    { area: "AI", items: [["TensorFlow", "tensorflow"], ["Keras", "keras"], ["scikit-learn", "sklearn"], ["Ollama", "ollama"], ["Jupyter", "jupyter"]] },
    { area: "Security", note: "Learning now", items: [["Kali Linux", "kali"], ["Wireshark", "wireshark"], ["Burp Suite", "burp"], ["OWASP", "owasp"], ["Linux", "linux"]] },
    { area: "Tools", items: [["Git", "git"], ["GitHub", "github"], ["VS Code", "vscode"], ["Bash", "bash"]] }
  ],

  // stats (optional): [["81%", "Accuracy", "short note"], ...]
  // art: nurture, farm, phish, ids, cheat, obesity or churn (leave it out for no picture).  Fill in link to show a "View the code" link.
  projects: [
    { art: "nurture", title: "Child Nurture AI", text: "A website where parents ask questions about raising their child, such as sleep, food, behaviour or milestones, and an AI assistant answers in plain, friendly language.", result: "Parenting help in simple words, any time of day", stack: ["html", "css", "js", "python"], also: "AI chat assistant", link: "" },
    { art: "farm", title: "FarmFetch", text: "A website that connects farmers directly with restaurants and kitchens. Restaurants order fresh produce straight from the farm instead of going through the local mandi, so farmers earn more and kitchens get fresher food.", result: "Cuts out the middlemen between farm and kitchen", stack: ["html", "css", "js", "node", "mysql"], also: "Marketplace, ordering", link: "" },
    { art: "phish", title: "Phishing website prediction", text: "A machine learning model that decides whether a website is real or a phishing trap, using clues in the link and the page, such as lookalike names, missing HTTPS and very long addresses.", result: "Flags fake login pages before you type a password", stack: ["python", "sklearn", "pandas"], also: "Classification", link: "" },
    { art: "ids", title: "Network intrusion detection", text: "Analyses network traffic and flags activity that looks malicious, such as port scans, brute-force logins and flooding attacks, so an analyst can see the threats among thousands of normal connections.", result: "Separates attacks from normal traffic", stack: ["python", "sklearn", "pandas", "wireshark"], also: "Traffic flow features", link: "" },
    { art: "cheat", wide: true, title: "CS2 cheat detection", text: "Detects aimbots and triggerbots in Counter-Strike 2. It processes match demo files, extracts every player's aim movement tick by tick, and turns it into velocity, acceleration and jerk features. An LSTM neural network reads these as a sequence over time and learns the difference between natural human aim and the instant snaps and inhuman reactions of cheats.", result: "LSTM model that spots aimbots and triggerbots from aim movement", stats: [["81%", "Accuracy"], ["91%", "Legit recall", "Clean players correctly cleared"], ["60%", "Cheat recall", "Cheaters caught"]], stack: ["python", "tensorflow", "keras", "pandas", "numpy"], also: "LSTM, CS2 demo files", link: "" },
    { art: "obesity", title: "Obesity level estimation", text: "Predicts a person's weight category from everyday habits such as diet, water intake, exercise, screen time and transport, so risks can be spotted early.", result: "Sorts people into 7 weight levels from their habits", stack: ["python", "sklearn", "pandas", "numpy"], also: "Multi-class model", link: "" }
  ],

  // art: flag, game, music or book
  hobbies: [
    { art: "flag", title: "Capture the flag", text: "Security puzzles with one hidden line of text as the prize." },
    { art: "game", title: "Gaming", text: "Quick decisions and good teamwork." },
    { art: "music", title: "Music", text: "Usually playing while I code." },
    { art: "book", title: "Reading", text: "Breach write-ups, and the odd novel." }
  ]
};

const DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/";
const SIMPLE = "https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/";
const dev = n => DEV + n + "/" + n + "-original.svg";
// [address, label, true = one-colour logo shown in white]
const LOGOS = {
  html: [dev("html5"), "HTML"], css: [dev("css3"), "CSS"], js: [dev("javascript"), "JavaScript"], react: [dev("react"), "React"], node: [dev("nodejs"), "Node.js"],
  python: [dev("python"), "Python"], cpp: [dev("cplusplus"), "C++"], mysql: [dev("mysql"), "MySQL", true], pandas: [dev("pandas"), "pandas", true], numpy: [dev("numpy"), "NumPy"],
  tensorflow: [dev("tensorflow"), "TensorFlow"], keras: [dev("keras"), "Keras"], sklearn: [dev("scikitlearn"), "scikit-learn"], jupyter: [dev("jupyter"), "Jupyter"],
  linux: [dev("linux"), "Linux"], git: [dev("git"), "Git"], github: [dev("github"), "GitHub", true], vscode: [dev("vscode"), "VS Code"], bash: [dev("bash"), "Bash", true],
  ollama: [SIMPLE + "ollama.svg", "Ollama", true], kali: [SIMPLE + "kalilinux.svg", "Kali Linux", true], wireshark: [SIMPLE + "wireshark.svg", "Wireshark", true], burp: [SIMPLE + "burpsuite.svg", "Burp Suite", true], owasp: [SIMPLE + "owasp.svg", "OWASP", true]
};
