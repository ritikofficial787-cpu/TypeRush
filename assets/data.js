/**
 * Static data, themes, word lists, quotes, settings definitions, and demo leaderboards
 * for the Monkeytype frontend recreation.
 */

window.MONKEY_DATA = {
  version: "v26.43.0",

  themes: [
    { id: "typerush_noir", name: "typerush studio", bg: "#0b0f17", main: "#ffbe3b", caret: "#38bdf8", sub: "#64748b", subAlt: "#141b27", text: "#eef2f7", error: "#fb4d6d", errorExtra: "#9e2239", dark: true },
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
    { id: 1, lang: "english", length: "short", text: "Simplicity is prerequisite for reliability.", source: "Edsger W. Dijkstra" },
    { id: 2, lang: "english", length: "short", text: "Programs must be written for people to read, and only incidentally for machines to execute.", source: "Harold Abelson" },
    { id: 3, lang: "english", length: "short", text: "The only way to do great work is to love what you do.", source: "Steve Jobs" },
    { id: 4, lang: "english", length: "short", text: "In the middle of difficulty lies opportunity.", source: "Albert Einstein" },
    { id: 5, lang: "english", length: "medium", text: "Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away. Good design stays out of your way so your thoughts flow directly to the screen.", source: "Antoine de Saint-Exupery" },
    { id: 6, lang: "english", length: "medium", text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand. Practice makes clarity second nature over time.", source: "Martin Fowler" },
    { id: 7, lang: "english", length: "medium", text: "First, solve the problem. Then, write the code. Rushing to type before understanding the structure only creates more friction down the road.", source: "John Johnson" },
    { id: 8, lang: "english", length: "long", text: "Typing is the bridge between thought and digital creation. When your fingers move without hesitation, your mind is free to focus entirely on logic, rhythm, and expression. Accuracy always builds speed faster than speed builds accuracy, because every correction breaks your flow and teaches your hands the wrong pattern.", source: "TypeRush Community" },
    { id: 9, lang: "english", length: "long", text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit. Every deliberate session spent focusing on clean keystrokes, steady cadence, and relaxed posture compounds into effortless muscle memory over weeks and months.", source: "Will Durant" },
    { id: 10, lang: "english", length: "thicc", text: "A mechanical keyboard clacks with quiet certainty while the cursor glides across dark slate. Notice how the mind settles when distractions fade away: no popups, no noise, only a clean row of words waiting to be turned into rhythm. Keep your eyes two words ahead, breathe evenly, and let errors pass only if recovering takes longer than pressing forward. Speed is simply what happens when accuracy becomes automatic and every unnecessary motion disappears from your hands.", source: "TypeRush Zen Essay" },
    { id: 11, lang: "code_python", length: "short", text: "def greet(name): return f'Hello, {name}'", source: "Python Snippet" },
    { id: 12, lang: "code_python", length: "medium", text: "def filter_even(nums): return [n for n in nums if n % 2 == 0]", source: "Python List Comprehension" },
    { id: 13, lang: "code_javascript", length: "short", text: "const sum = (a, b) => a + b;", source: "JavaScript Snippet" },
    { id: 14, lang: "code_javascript", length: "medium", text: "const active = users.filter((u) => u.active).map((u) => u.name);", source: "JavaScript Array Pipeline" },
    { id: 15, lang: "spanish", length: "short", text: "La practica constante convierte el esfuerzo en ritmo y precision.", source: "Practica en Espanol" },
    { id: 16, lang: "spanish", length: "medium", text: "Escribir rapido empieza con escribir bien. Cada palabra limpia entrena tus dedos para mantener un flujo natural sin pausas innecesarias.", source: "Consejo de Escritura" },
    { id: 17, lang: "french", length: "short", text: "La regularite transforme chaque frappe en un geste simple et fluide.", source: "Pratique en Francais" },
    { id: 18, lang: "german", length: "short", text: "Sauberes Tippen baut Geschwindigkeit ganz von selbst durch ruhige Routine auf.", source: "Ubung auf Deutsch" }
  ],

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
  ]
};
