/**
 * Static data, themes, word lists, quotes, settings definitions, and demo leaderboards
 * for the Monkeytype frontend recreation.
 */

window.MONKEY_DATA = {
  version: "v26.43.0",

  themes: [
    { id: "serika_dark", name: "serika dark", bg: "#323437", main: "#e2b714", caret: "#e2b714", sub: "#646669", subAlt: "#2c2e31", text: "#d1d0c5", error: "#ca4754", errorExtra: "#7e2a33", dark: true },
    { id: "serika", name: "serika", bg: "#e1e1e3", main: "#e2b714", caret: "#e2b714", sub: "#aaaeb3", subAlt: "#d1d3d6", text: "#323437", error: "#da3333", errorExtra: "#791717", dark: false },
    { id: "dracula", name: "dracula", bg: "#282a36", main: "#bd93f9", caret: "#bd93f9", sub: "#6272a4", subAlt: "#21222c", text: "#f8f8f2", error: "#ff5555", errorExtra: "#a52828", dark: true },
    { id: "nord", name: "nord", bg: "#242933", main: "#88c0d0", caret: "#88c0d0", sub: "#616e88", subAlt: "#2e3440", text: "#d8dee9", error: "#bf616a", errorExtra: "#793e44", dark: true },
    { id: "catppuccin", name: "catppuccin", bg: "#1e1e2e", main: "#cba6f7", caret: "#cba6f7", sub: "#7f849c", subAlt: "#181825", text: "#cdd6f4", error: "#f38ba8", errorExtra: "#a3536b", dark: true },
    { id: "gruvbox_dark", name: "gruvbox dark", bg: "#282828", main: "#d79921", caret: "#d79921", sub: "#665c54", subAlt: "#1d2021", text: "#ebdbb2", error: "#fb4934", errorExtra: "#cc241d", dark: true },
    { id: "monokai", name: "monokai", bg: "#272822", main: "#a6e22e", caret: "#a6e22e", sub: "#75715e", subAlt: "#1e1f1c", text: "#e2e2dc", error: "#f92672", errorExtra: "#9b1747", dark: true },
    { id: "onedark", name: "onedark", bg: "#2f343f", main: "#61afef", caret: "#61afef", sub: "#6b7385", subAlt: "#262b34", text: "#abb2bf", error: "#e06c75", errorExtra: "#963b43", dark: true },
    { id: "rose_pine", name: "rose pine", bg: "#1f1d27", main: "#9ccfd8", caret: "#ebbcba", sub: "#6e6a86", subAlt: "#26233a", text: "#e0def4", error: "#eb6f92", errorExtra: "#9a435c", dark: true },
    { id: "vscode", name: "vscode", bg: "#1e1e1e", main: "#007acc", caret: "#007acc", sub: "#5a5a5a", subAlt: "#252526", text: "#d4d4d4", error: "#f44747", errorExtra: "#9c2828", dark: true },
    { id: "solarized_dark", name: "solarized dark", bg: "#002b36", main: "#859900", caret: "#859900", sub: "#586e75", subAlt: "#073642", text: "#93a1a1", error: "#dc322f", errorExtra: "#851e1c", dark: true },
    { id: "olivia", name: "olivia", bg: "#1c1b1d", main: "#deaf9d", caret: "#deaf9d", sub: "#5a4d4d", subAlt: "#141315", text: "#f2efed", error: "#cf6679", errorExtra: "#873847", dark: true },
    { id: "8008", name: "8008", bg: "#333a45", main: "#f44c7f", caret: "#f44c7f", sub: "#7d8899", subAlt: "#2b313b", text: "#e9ecf0", error: "#da3333", errorExtra: "#791717", dark: true },
    { id: "bento", name: "bento", bg: "#2d394d", main: "#ff7a90", caret: "#ff7a90", sub: "#4a768d", subAlt: "#242e3f", text: "#fffaf8", error: "#ee2a3a", errorExtra: "#991b26", dark: true },
    { id: "carbon", name: "carbon", bg: "#313131", main: "#f66e0d", caret: "#f66e0d", sub: "#616161", subAlt: "#262626", text: "#f5e6c8", error: "#e72d2d", errorExtra: "#8c1a1a", dark: true },
    { id: "laser", name: "laser", bg: "#221b44", main: "#009eaf", caret: "#009eaf", sub: "#b82356", subAlt: "#1a1435", text: "#dbe7e8", error: "#ff4081", errorExtra: "#a3224f", dark: true },
    { id: "terminal", name: "terminal", bg: "#191a1b", main: "#79a617", caret: "#79a617", sub: "#48494b", subAlt: "#131415", text: "#e7eae0", error: "#a61717", errorExtra: "#6b0e0e", dark: true },
    { id: "miami_nights", name: "miami nights", bg: "#18181a", main: "#e4609b", caret: "#e4609b", sub: "#47bac0", subAlt: "#121214", text: "#ffffff", error: "#ff4f4f", errorExtra: "#9e2b2b", dark: true },
    { id: "matrix", name: "matrix", bg: "#000000", main: "#15ff00", caret: "#15ff00", sub: "#006500", subAlt: "#0a140a", text: "#d1ffcd", error: "#da3333", errorExtra: "#791717", dark: true },
    { id: "botanical", name: "botanical", bg: "#7b9c98", main: "#eaf1f3", caret: "#eaf1f3", sub: "#495755", subAlt: "#6d8c88", text: "#eaf1f3", error: "#ca4754", errorExtra: "#7e2a33", dark: false },
    { id: "mizu", name: "mizu", bg: "#afcbdd", main: "#fcfbf6", caret: "#fcfbf6", sub: "#6e8fa6", subAlt: "#9bb9cd", text: "#1a2633", error: "#bf616a", errorExtra: "#793e44", dark: false },
    { id: "vaporwave", name: "vaporwave", bg: "#a4a7ea", main: "#e368da", caret: "#e368da", sub: "#64679c", subAlt: "#9396db", text: "#f1ebf1", error: "#ff4f79", errorExtra: "#9c2443", dark: false },
    { id: "milkshake", name: "milkshake", bg: "#ffffff", main: "#212b43", caret: "#212b43", sub: "#62cfe6", subAlt: "#edf0f5", text: "#212b43", error: "#f19dac", errorExtra: "#d16278", dark: false }
  ],

  languages: {
    english: {
      label: "english",
      words: [
        "the", "be", "of", "and", "a", "to", "in", "he", "have", "it",
        "that", "for", "they", "i", "with", "as", "not", "on", "she", "at",
        "by", "this", "we", "you", "do", "but", "from", "or", "which", "one",
        "would", "all", "will", "there", "say", "who", "make", "when", "can", "more",
        "if", "no", "man", "out", "other", "so", "what", "time", "up", "go",
        "about", "than", "into", "could", "state", "only", "new", "year", "some", "take",
        "come", "these", "know", "see", "use", "get", "like", "then", "first", "any",
        "work", "now", "may", "such", "give", "over", "think", "most", "even", "find",
        "day", "also", "after", "way", "many", "must", "look", "before", "great", "back",
        "through", "long", "where", "much", "should", "well", "people", "down", "own", "just",
        "because", "good", "each", "those", "feel", "seem", "how", "high", "too", "place",
        "little", "world", "very", "still", "nation", "hand", "old", "life", "tell", "write",
        "become", "here", "show", "house", "both", "between", "need", "mean", "call", "develop",
        "under", "last", "right", "move", "thing", "general", "school", "never", "same", "another",
        "begin", "while", "number", "part", "turn", "real", "leave", "might", "want", "point",
        "form", "off", "child", "few", "small", "since", "against", "ask", "late", "home",
        "interest", "large", "person", "end", "open", "public", "follow", "during", "present", "without",
        "again", "hold", "govern", "around", "possible", "head", "consider", "word", "program", "problem",
        "however", "lead", "system", "set", "order", "eye", "plan", "run", "keep", "face",
        "fact", "group", "play", "stand", "increase", "early", "course", "change", "help", "line"
      ]
    },
    english_1k: {
      label: "english 1k",
      words: [
        "ability", "able", "above", "accept", "according", "account", "across", "action", "activity", "actually",
        "address", "administration", "admit", "adult", "affect", "after", "again", "against", "agency", "agent",
        "agree", "ahead", "allow", "almost", "alone", "along", "already", "although", "always", "american",
        "among", "amount", "analysis", "animal", "another", "answer", "anyone", "anything", "appear", "apply",
        "approach", "area", "argue", "around", "arrive", "article", "artist", "assume", "attack", "attention",
        "attorney", "audience", "author", "authority", "available", "avoid", "away", "baby", "balance", "bank",
        "base", "beautiful", "because", "become", "before", "begin", "behavior", "behind", "believe", "benefit",
        "best", "better", "between", "beyond", "billion", "black", "blood", "blue", "board", "body",
        "book", "born", "both", "break", "bring", "brother", "budget", "build", "building", "business",
        "camera", "campaign", "cancer", "candidate", "capital", "card", "care", "career", "carry", "case",
        "catch", "cause", "cell", "center", "central", "century", "certain", "certainly", "chair", "challenge",
        "chance", "change", "character", "charge", "check", "child", "choice", "choose", "church", "citizen",
        "city", "civil", "claim", "class", "clear", "clearly", "close", "coach", "cold", "collection",
        "college", "color", "come", "commercial", "common", "community", "company", "compare", "computer", "concern",
        "condition", "conference", "consider", "consumer", "contain", "continue", "control", "cost", "could", "country",
        "couple", "course", "court", "cover", "create", "crime", "cultural", "culture", "current", "customer",
        "dark", "data", "daughter", "dead", "deal", "death", "debate", "decade", "decide", "decision",
        "deep", "defense", "degree", "describe", "design", "despite", "detail", "determine", "develop", "development",
        "difference", "different", "difficult", "dinner", "direction", "director", "discover", "discuss", "discussion", "disease",
        "doctor", "document", "door", "down", "draw", "dream", "drive", "drop", "drug", "during",
        "early", "east", "easy", "economic", "economy", "edge", "education", "effect", "effort", "eight",
        "either", "election", "else", "employee", "energy", "enjoy", "enough", "enter", "entire", "environment",
        "especially", "establish", "even", "evening", "event", "ever", "every", "everybody", "everyone", "everything",
        "evidence", "exactly", "example", "executive", "exist", "expect", "experience", "expert", "explain", "factor",
        "fail", "fall", "family", "father", "fear", "federal", "feel", "feeling", "field", "fight",
        "figure", "fill", "film", "final", "finally", "financial", "find", "fine", "finger", "finish",
        "fire", "firm", "first", "fish", "five", "floor", "focus", "follow", "food", "foot",
        "force", "foreign", "forget", "form", "former", "forward", "four", "free", "friend", "front",
        "full", "fund", "future", "game", "garden", "general", "generation", "glass", "goal", "good",
        "government", "great", "green", "ground", "group", "grow", "growth", "guess", "happen", "happy"
      ]
    },
    code_javascript: {
      label: "code javascript",
      words: [
        "const", "let", "function", "return", "async", "await", "import", "export", "default", "class",
        "extends", "constructor", "this", "super", "try", "catch", "finally", "throw", "new", "typeof",
        "instanceof", "Promise", "resolve", "reject", "fetch", "JSON", "parse", "stringify", "Array", "Object",
        "map", "filter", "reduce", "forEach", "find", "some", "every", "includes", "slice", "splice",
        "push", "pop", "shift", "unshift", "document", "window", "addEventListener", "querySelector", "createElement", "appendChild",
        "localStorage", "setTimeout", "setInterval", "clearInterval", "console", "log", "error", "switch", "case", "break",
        "continue", "while", "for", "else", "true", "false", "null", "undefined", "NaN", "Math"
      ]
    },
    code_python: {
      label: "code python",
      words: [
        "def", "return", "class", "self", "import", "from", "as", "async", "await", "yield",
        "lambda", "with", "open", "try", "except", "finally", "raise", "assert", "pass", "break",
        "continue", "elif", "else", "while", "for", "in", "not", "and", "or", "is",
        "None", "True", "False", "print", "len", "range", "enumerate", "zip", "sorted", "reversed",
        "list", "dict", "set", "tuple", "str", "int", "float", "bool", "isinstance", "type",
        "append", "extend", "items", "keys", "values", "get", "join", "split", "strip", "format"
      ]
    },
    spanish: {
      label: "spanish",
      words: [
        "de", "la", "que", "el", "en", "y", "a", "los", "del", "se",
        "las", "por", "un", "para", "con", "no", "una", "su", "al", "lo",
        "como", "mas", "pero", "sus", "le", "ya", "o", "este", "si", "porque",
        "esta", "entre", "cuando", "muy", "sin", "sobre", "tambien", "me", "hasta", "hay",
        "donde", "quien", "desde", "todo", "nos", "durante", "todos", "uno", "les", "ni",
        "contra", "otros", "ese", "eso", "ante", "ellos", "e", "esto", "mi", "antes",
        "algunos", "unos", "yo", "otro", "otras", "otra", "tanto", "esa", "estos", "mucho",
        "quienes", "nada", "muchos", "cual", "poco", "ella", "estar", "estas", "algunas", "algo",
        "tiempo", "casa", "vida", "mundo", "forma", "parte", "lugar", "trabajo", "nuevo", "grande"
      ]
    },
    french: {
      label: "french",
      words: [
        "de", "la", "le", "et", "les", "des", "en", "un", "du", "une",
        "que", "est", "pour", "qui", "dans", "a", "par", "plus", "pas", "au",
        "sur", "ne", "se", "avec", "tout", "mais", "ou", "son", "elle", "nous",
        "vous", "comme", "bien", "fait", "faire", "dire", "voir", "temps", "jour", "monde",
        "homme", "femme", "enfant", "pays", "ville", "rue", "maison", "main", "yeux", "coeur",
        "grand", "petit", "nouveau", "premier", "dernier", "autre", "meme", "encore", "toujours", "jamais"
      ]
    },
    german: {
      label: "german",
      words: [
        "der", "die", "und", "in", "den", "von", "zu", "das", "mit", "sich",
        "des", "auf", "fur", "ist", "im", "dem", "nicht", "ein", "eine", "als",
        "auch", "es", "an", "werden", "aus", "er", "hat", "dass", "sie", "nach",
        "wird", "bei", "einer", "um", "am", "sind", "noch", "wie", "einem", "uber",
        "zeit", "jahr", "mensch", "tag", "hand", "leben", "welt", "stadt", "haus", "arbeit",
        "gut", "neu", "gross", "klein", "lang", "hoch", "immer", "schon", "mehr", "viel"
      ]
    }
  },

  quotes: [
    { id: 1, length: "short", text: "Simplicity is prerequisite for reliability.", source: "Edsger W. Dijkstra" },
    { id: 2, length: "short", text: "Programs must be written for people to read, and only incidentally for machines to execute.", source: "Harold Abelson" },
    { id: 3, length: "short", text: "The only way to do great work is to love what you do.", source: "Steve Jobs" },
    { id: 4, length: "short", text: "In the middle of difficulty lies opportunity.", source: "Albert Einstein" },
    { id: 5, length: "medium", text: "Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away. Good design stays out of your way so your thoughts flow directly to the screen.", source: "Antoine de Saint-Exupery" },
    { id: 6, length: "medium", text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand. Practice makes clarity second nature over time.", source: "Martin Fowler" },
    { id: 7, length: "medium", text: "First, solve the problem. Then, write the code. Rushing to type before understanding the structure only creates more friction down the road.", source: "John Johnson" },
    { id: 8, length: "long", text: "Typing is the bridge between thought and digital creation. When your fingers move without hesitation, your mind is free to focus entirely on logic, rhythm, and expression. Accuracy always builds speed faster than speed builds accuracy, because every correction breaks your flow and teaches your hands the wrong pattern.", source: "TypeRush Community" },
    { id: 9, length: "long", text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit. Every deliberate session spent focusing on clean keystrokes, steady cadence, and relaxed posture compounds into effortless muscle memory over weeks and months.", source: "Will Durant" },
    { id: 10, length: "thicc", text: "A mechanical keyboard clacks with quiet certainty while the cursor glides across dark slate. Notice how the mind settles when distractions fade away: no popups, no noise, only a clean row of words waiting to be turned into rhythm. Keep your eyes two words ahead, breathe evenly, and let errors pass only if recovering takes longer than pressing forward. Speed is simply what happens when accuracy becomes automatic and every unnecessary motion disappears from your hands." , source: "TypeRush Zen Essay" }
  ],

  leaderboardData: {
    "alltime_15": [
      { rank: 1, name: "Rocket", badge: "Mythical", wpm: 256.4, acc: 99.12, raw: 258.0, consistency: 92.4, date: "14 Nov 2026", time: "18:42" },
      { rank: 2, name: "Joshu", badge: "OG Account", wpm: 249.8, acc: 98.65, raw: 252.1, consistency: 91.0, date: "02 Dec 2026", time: "21:15" },
      { rank: 3, name: "myth", badge: "Contributor", wpm: 244.1, acc: 97.90, raw: 247.6, consistency: 89.7, date: "28 Nov 2026", time: "14:09" },
      { rank: 4, name: "syrup", badge: "Supporter", wpm: 238.6, acc: 98.40, raw: 241.0, consistency: 90.2, date: "19 Oct 2026", time: "09:31" },
      { rank: 5, name: "kaito", badge: "", wpm: 234.2, acc: 97.45, raw: 239.4, consistency: 88.5, date: "04 Dec 2026", time: "23:11" },
      { rank: 6, name: "vortex", badge: "OG Account", wpm: 229.9, acc: 98.05, raw: 233.2, consistency: 89.1, date: "11 Nov 2026", time: "16:48" },
      { rank: 7, name: "clack", badge: "", wpm: 226.5, acc: 96.88, raw: 231.0, consistency: 87.3, date: "22 Nov 2026", time: "11:20" },
      { rank: 8, name: "aurora", badge: "Supporter", wpm: 221.7, acc: 98.91, raw: 223.8, consistency: 91.8, date: "30 Nov 2026", time: "20:04" },
      { rank: 9, name: "zenith", badge: "", wpm: 218.4, acc: 97.12, raw: 222.5, consistency: 86.9, date: "17 Nov 2026", time: "07:55" },
      { rank: 10, name: "nova", badge: "", wpm: 215.0, acc: 97.80, raw: 218.1, consistency: 88.0, date: "05 Dec 2026", time: "19:27" },
      { rank: 11, name: "drift", badge: "", wpm: 211.3, acc: 96.50, raw: 216.0, consistency: 85.4, date: "01 Dec 2026", time: "12:14" },
      { rank: 12, name: "pixel", badge: "OG Account", wpm: 208.9, acc: 98.20, raw: 211.4, consistency: 89.6, date: "25 Nov 2026", time: "15:39" }
    ],
    "alltime_60": [
      { rank: 1, name: "Joshu", badge: "OG Account", wpm: 221.8, acc: 98.74, raw: 224.0, consistency: 91.2, date: "29 Nov 2026", time: "17:05" },
      { rank: 2, name: "Rocket", badge: "Mythical", wpm: 218.5, acc: 98.10, raw: 221.3, consistency: 90.4, date: "12 Nov 2026", time: "19:22" },
      { rank: 3, name: "aurora", badge: "Supporter", wpm: 212.4, acc: 99.02, raw: 214.1, consistency: 92.6, date: "03 Dec 2026", time: "22:18" },
      { rank: 4, name: "myth", badge: "Contributor", wpm: 207.9, acc: 97.85, raw: 211.2, consistency: 88.9, date: "20 Nov 2026", time: "10:44" },
      { rank: 5, name: "syrup", badge: "Supporter", wpm: 203.1, acc: 97.60, raw: 206.8, consistency: 88.1, date: "15 Nov 2026", time: "13:50" },
      { rank: 6, name: "vortex", badge: "OG Account", wpm: 199.4, acc: 98.12, raw: 202.0, consistency: 89.5, date: "04 Dec 2026", time: "08:19" },
      { rank: 7, name: "kaito", badge: "", wpm: 195.8, acc: 96.95, raw: 200.4, consistency: 86.7, date: "27 Nov 2026", time: "21:33" },
      { rank: 8, name: "pixel", badge: "OG Account", wpm: 192.2, acc: 97.90, raw: 194.9, consistency: 88.8, date: "18 Nov 2026", time: "16:12" }
    ],
    "daily_15": [
      { rank: 1, name: "kaito", badge: "", wpm: 224.6, acc: 98.50, raw: 227.1, consistency: 90.3, date: "06 Dec 2026", time: "11:40" },
      { rank: 2, name: "nova", badge: "", wpm: 213.8, acc: 97.92, raw: 216.9, consistency: 88.9, date: "06 Dec 2026", time: "10:15" },
      { rank: 3, name: "aurora", badge: "Supporter", wpm: 209.1, acc: 99.10, raw: 210.5, consistency: 92.1, date: "06 Dec 2026", time: "09:08" },
      { rank: 4, name: "drift", badge: "", wpm: 196.4, acc: 97.10, raw: 200.8, consistency: 87.2, date: "06 Dec 2026", time: "12:51" },
      { rank: 5, name: "clack", badge: "", wpm: 188.7, acc: 96.40, raw: 193.5, consistency: 85.8, date: "06 Dec 2026", time: "08:30" }
    ],
    "daily_60": [
      { rank: 1, name: "aurora", badge: "Supporter", wpm: 205.2, acc: 98.88, raw: 207.4, consistency: 91.5, date: "06 Dec 2026", time: "11:22" },
      { rank: 2, name: "kaito", badge: "", wpm: 194.6, acc: 97.40, raw: 198.2, consistency: 88.4, date: "06 Dec 2026", time: "09:47" },
      { rank: 3, name: "pixel", badge: "OG Account", wpm: 187.0, acc: 98.05, raw: 189.6, consistency: 89.0, date: "06 Dec 2026", time: "12:19" }
    ],
    "weekly_xp": [
      { rank: 1, name: "syrup", badge: "Supporter", wpm: 184.2, acc: 97.8, raw: 187.5, consistency: 89.2, xp: "48,920 XP", date: "06 Dec 2026", time: "14:55" },
      { rank: 2, name: "nova", badge: "", wpm: 176.9, acc: 97.1, raw: 180.1, consistency: 87.6, xp: "42,150 XP", date: "06 Dec 2026", time: "13:10" },
      { rank: 3, name: "drift", badge: "", wpm: 168.4, acc: 96.4, raw: 172.9, consistency: 86.0, xp: "37,640 XP", date: "06 Dec 2026", time: "12:03" },
      { rank: 4, name: "clack", badge: "", wpm: 162.0, acc: 95.9, raw: 167.2, consistency: 84.9, xp: "31,200 XP", date: "06 Dec 2026", time: "10:42" }
    ]
  },

  notifications: [
    {
      id: "n1",
      category: "announcements",
      title: "v26.43.0 Update",
      date: "05 Dec 2026",
      body: "Improved smooth caret pacing, refined chart hover precision, and added 23 classic community color palettes."
    },
    {
      id: "n2",
      category: "notifications",
      title: "Notice",
      date: "01 Dec 2026",
      body: "Local profile storage is active. Sign in or create a local account to track Personal Bests across all modes."
    }
  ],

  settingsSchema: [
    {
      group: "behavior",
      items: [
        {
          key: "quickRestart",
          title: "quick restart",
          desc: "Press tab, esc, or enter to quickly restart the test, or to quickly jump to the test page.",
          options: [
            { value: "off", label: "off" },
            { value: "tab", label: "tab" },
            { value: "esc", label: "esc" },
            { value: "enter", label: "enter" }
          ]
        },
        {
          key: "difficulty",
          title: "test difficulty",
          desc: "Normal is the classic type test experience. Expert fails the test if you submit an incorrect word. Master fails if you press a single incorrect key.",
          options: [
            { value: "normal", label: "normal" },
            { value: "expert", label: "expert" },
            { value: "master", label: "master" }
          ]
        },
        {
          key: "blindMode",
          title: "blind mode",
          desc: "No errors or incorrect words are highlighted. Helps you to focus on raw speed.",
          options: [
            { value: false, label: "off" },
            { value: true, label: "on" }
          ]
        },
        {
          key: "freedomMode",
          title: "freedom mode",
          desc: "Allows you to delete any word, even if it was typed correctly.",
          options: [
            { value: false, label: "off" },
            { value: true, label: "on" }
          ]
        },
        {
          key: "confidenceMode",
          title: "confidence mode",
          desc: "When enabled, you will not be able to go back to previous words to fix mistakes.",
          options: [
            { value: "off", label: "off" },
            { value: "on", label: "on" },
            { value: "max", label: "max" }
          ]
        }
      ]
    },
    {
      group: "input",
      items: [
        {
          key: "stopOnError",
          title: "stop on error",
          desc: "Letter mode stops input when pressing any incorrect letters. Word mode will not allow you to continue to the next word until you correct all mistakes.",
          options: [
            { value: "off", label: "off" },
            { value: "word", label: "word" },
            { value: "letter", label: "letter" }
          ]
        },
        {
          key: "indicateTypos",
          title: "indicate typos",
          desc: "Shows typos that you've made. Below shows what you typed below the letters, replace will replace the letters with the ones you typed.",
          options: [
            { value: "off", label: "off" },
            { value: "below", label: "below" },
            { value: "replace", label: "replace" }
          ]
        },
        {
          key: "hideExtraLetters",
          title: "hide extra letters",
          desc: "Will not display extra letters when typing past the length of the word.",
          options: [
            { value: false, label: "off" },
            { value: true, label: "on" }
          ]
        },
        {
          key: "strictSpace",
          title: "strict space",
          desc: "Pressing space at the beginning of a word will insert a space character instead of skipping.",
          options: [
            { value: false, label: "off" },
            { value: true, label: "on" }
          ]
        }
      ]
    },
    {
      group: "sound",
      items: [
        {
          key: "soundOnClick",
          title: "play sound on click",
          desc: "Plays a short synthesized mechanical switch sound as you press keys.",
          options: [
            { value: "off", label: "off" },
            { value: "click", label: "click" },
            { value: "beep", label: "beep" },
            { value: "pop", label: "pop" },
            { value: "nk_cream", label: "nk cream" }
          ]
        },
        {
          key: "soundOnError",
          title: "play sound on error",
          desc: "Plays a subtle error tone if you press an incorrect key.",
          options: [
            { value: false, label: "off" },
            { value: true, label: "on" }
          ]
        }
      ]
    },
    {
      group: "caret",
      items: [
        {
          key: "smoothCaret",
          title: "smooth caret",
          desc: "The caret will move smoothly between letters and words.",
          options: [
            { value: "off", label: "off" },
            { value: "slow", label: "slow" },
            { value: "medium", label: "medium" },
            { value: "fast", label: "fast" }
          ]
        },
        {
          key: "caretStyle",
          title: "caret style",
          desc: "Change the style of the caret during the test.",
          options: [
            { value: "off", label: "off" },
            { value: "default", label: "|" },
            { value: "block", label: "▮" },
            { value: "outline", label: "▯" },
            { value: "underline", label: "_" }
          ]
        }
      ]
    },
    {
      group: "appearance",
      items: [
        {
          key: "smoothLineScroll",
          title: "smooth line scroll",
          desc: "When enabled, the line transition will be animated smoothly.",
          options: [
            { value: false, label: "off" },
            { value: true, label: "on" }
          ]
        },
        {
          key: "liveWpm",
          title: "live speed",
          desc: "Displays a live WPM speed during the test.",
          options: [
            { value: false, label: "off" },
            { value: true, label: "on" }
          ]
        },
        {
          key: "liveAcc",
          title: "live accuracy",
          desc: "Displays a live accuracy percentage during the test.",
          options: [
            { value: false, label: "off" },
            { value: true, label: "on" }
          ]
        },
        {
          key: "fontSize",
          title: "font size",
          desc: "Change the font size of the test words.",
          options: [
            { value: "1.25", label: "1.25" },
            { value: "1.5", label: "1.5" },
            { value: "2", label: "2" },
            { value: "3", label: "3" },
            { value: "4", label: "4" }
          ]
        },
        {
          key: "fontFamily",
          title: "font family",
          desc: "Change the font family used across the application.",
          options: [
            { value: "Roboto Mono", label: "Roboto Mono" },
            { value: "JetBrains Mono", label: "JetBrains Mono" },
            { value: "Fira Code", label: "Fira Code" },
            { value: "Lexend Deca", label: "Lexend Deca" }
          ]
        }
      ]
    },
    {
      group: "theme",
      items: [
        {
          key: "colorfulMode",
          title: "colorful mode",
          desc: "When enabled, the test words will use the theme's main color for correct letters.",
          options: [
            { value: false, label: "off" },
            { value: true, label: "on" }
          ]
        },
        {
          key: "flipTestColors",
          title: "flip test colors",
          desc: "By default, typed text is brighter than untyped text. Flipping swaps the two.",
          options: [
            { value: false, label: "off" },
            { value: true, label: "on" }
          ]
        }
      ]
    },
    {
      group: "hide elements",
      items: [
        {
          key: "showKeyTips",
          title: "key tips",
          desc: "Shows the keybind tips at the bottom of the typing page.",
          options: [
            { value: false, label: "hide" },
            { value: true, label: "show" }
          ]
        },
        {
          key: "showCapsLock",
          title: "caps lock warning",
          desc: "Displays a warning pill when Caps Lock is turned on.",
          options: [
            { value: false, label: "hide" },
            { value: true, label: "show" }
          ]
        },
        {
          key: "showOutOfFocus",
          title: "out of focus warning",
          desc: "Shows a message and blurs the words when the test is not focused.",
          options: [
            { value: false, label: "hide" },
            { value: true, label: "show" }
          ]
        }
      ]
    }
  ],

  histogramBins: [
    { wpm: 10, count: 120 }, { wpm: 20, count: 480 }, { wpm: 30, count: 1450 },
    { wpm: 40, count: 3820 }, { wpm: 50, count: 7640 }, { wpm: 60, count: 12900 },
    { wpm: 70, count: 16850 }, { wpm: 80, count: 17920 }, { wpm: 90, count: 15100 },
    { wpm: 100, count: 11200 }, { wpm: 110, count: 7450 }, { wpm: 120, count: 4620 },
    { wpm: 130, count: 2740 }, { wpm: 140, count: 1490 }, { wpm: 150, count: 790 },
    { wpm: 160, count: 410 }, { wpm: 170, count: 195 }, { wpm: 180, count: 95 },
    { wpm: 190, count: 45 }, { wpm: 200, count: 22 }, { wpm: 210, count: 9 },
    { wpm: 220, count: 4 }
  ]
};
