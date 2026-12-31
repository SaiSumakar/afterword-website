/**
 * Everything on the website that you might want to change: text, links, images and settings.
 * Edit this file, then build again.
 */

export const site = {
  name: "AfterWord",
  /** Tells search engines apart from the other apps called Afterword. Not shown on the page. */
  alternateName: "AfterWord: Reading Journal",
  /** Browser tab, Google result and shared-link title. */
  title: "AfterWord: Reading Journal and Book Notes for Android",
  /** Google result and shared-link text. */
  description:
    "AfterWord is an offline reading journal for Android. Track your books, and keep quotes, thoughts and photos of pages from them. No account needed.",
  /** Describes public/og-image.png, the picture shown when the link is shared. */
  imageAlt: "The AfterWord icon, an open book with a bookmark, and the words: Some thoughts stay.",
  /** The final address without a slash at the end, e.g. "https://example.com". Shared-link images need it. */
  url: "https://afterword-app.pages.dev",
  /** From Umami: Settings, Websites, Edit, Website ID. Empty means no analytics. */
  umamiWebsiteId: "f9bcbb7b-c55e-40da-9d79-d47d99971370",
  /** From Google Search Console, the "content" part of its HTML tag. Keep it: removing it ends the verification. */
  googleVerification: "A54oV26jktJZ1mlaeH8bInyPZ_WOjSYDKRWcQwYXrgo",
  /**
   * Which install steps to show.
   * false: today's steps, also right after 2027 if you verify as an Android developer.
   * true: Google's longer steps for apps from unverified developers.
   */
  showUnverifiedInstallSteps: false,
};

export const links = {
  /** public/qr.svg holds this link too: make a new one if it changes. */
  download: "https://github.com/SaiSumakar/afterword-releases/releases/latest/download/AfterWord.apk",
  releases: "https://github.com/SaiSumakar/afterword-releases/releases",
  // The repo is private for now. If it is public again, uncomment this, the footer link and the answer to
  // "Is the APK safe to install?".
  // source: "https://github.com/SaiSumakar/AfterWord",
};

/** Kept in two parts so the address is never written out on the page. */
export const feedbackEmail = {
  user: "dev.apps.support",
  domain: "gmail.com",
  subject: "Feedback about AfterWord",
};

export const downloadLabel = "Download APK";

export const hero = {
  tagline: "Some thoughts stay.",
  /** Part of the main heading: says plainly what this is, for people and for search engines. */
  kind: "A reading tracker and book notes app for Android",
  intro:
    "AfterWord is a reading journal. Keep track of your books, catch a thought or a quote while you read, and find it again in seconds.",
  /** Update the version when you publish a new APK. */
  facts: ["Version 1.2.0", "Android 7 or later", "No account"],
  /** Beside the QR code, on computers only. */
  scan: "On a computer? Scan this with your Android phone to download the APK.",
  /** Read out by screen readers for the arrow at the bottom. */
  more: "More below",
  screenshot: { file: "home.webp", alt: "Home screen with the current book, its progress and a few past notes" },
  exampleNote: {
    caption: "An example note",
    quote: "How many a man has dated a new era in his life from the reading of a book.",
    thought: "Which book was that for me? I think I know, and I should read it again.",
    book: "Walden",
    author: "Henry David Thoreau",
  },
};

export const why = {
  title: "Why I built it",
  paragraphs: [
    "I love reading physical books, and I’m always finding a line I like or having a thought I want to hold on to. I tried highlighting. But a highlight lives inside the book, so if the book is lost, or on a shelf somewhere else, everything I marked is there too.",
    "So I built AfterWord. It’s an easy way to capture a thought or a quote, search through all of them later, and keep track of what I’m reading, all in one place.",
  ],
  // signature: "",
  // signature: "Sai Sumakar",
};

/** What the app does, in parts. Each has a picture from public/screenshots beside it. */
export const features = [
  {
    title: "Your thoughts",
    file: "notes.webp",
    alt: "Quotes, thoughts, a photo of a page and a voice note from different books, all in one place",
    items: [
      {
        title: "Catch it before it’s gone",
        text: "Write, photograph a page or record your voice, one tap from Home.",
      },
      {
        title: "Quotes beside your thoughts",
        text: "Keep the author’s words and your own together, with the page number.",
      },
      {
        title: "Find it again",
        text: "Search all your books and notes, or start from your quotes, photos, voice notes or summaries. Filter by shelf or tag, and pin the notes that matter most.",
      },
      {
        title: "Old notes come back",
        text: "A few past notes appear on Home each day. No streaks, no reminders.",
      },
    ],
  },
  {
    title: "Your books",
    file: "library.webp",
    alt: "The library with books grouped on shelves such as Classics, Comfort reads and Gothic",
    items: [
      {
        title: "Your books, in order",
        text: "Scan a barcode or type a book in. Mark it as want to read, reading, finished or stopped, and group your books on shelves you name yourself.",
      },
      {
        title: "Know where you are",
        text: "Update your page and see how far you’ve read. A note with a page number moves your progress forward too.",
      },
      {
        title: "Decide what’s next",
        text: "Keep up to three books in Up next. When you’re between books, start one from Home with a tap.",
      },
      {
        title: "Finish with a few words",
        text: "Finishing a book gets a small moment of its own, with a line from your quotes if you kept one. Write or record a short summary then, or whenever you’re ready.",
      },
    ],
  },
];

/** Files live in public/screenshots. Replace a file with the same name and nothing here has to change. */
export const screenshots = {
  title: "A look inside",
  items: [
    { file: "book-details.webp", caption: "Book details", alt: "A book’s page with its progress and its notes, including a photo of a page and a voice note" },
    { file: "note-editor.webp", caption: "Writing a note", alt: "The note editor with a quote and a thought" },
    { file: "finish.webp", caption: "Finishing a book", alt: "The screen for finishing a book: its cover with scraps of paper flying around it, its 317 pages and a quote kept from it" },
    { file: "search.webp", caption: "Search", alt: "Search results from summaries and notes, with the matching words marked" },
  ],
};

export const privacy = {
  title: "Your notes stay on your phone",
  paragraphs: [
    "There is no account and no AfterWord server. Your books, notes, photos and recordings are stored on your device.",
    "AfterWord goes online to look up a book by its ISBN, fetch its cover and check for updates. Your notes are never part of that.",
    "If Google backup is on, Android may keep your books and written notes in your own Google account. Photos, covers and recordings aren’t included, so export a backup to keep those.",
    "You can export a backup file whenever you like, and keep it wherever you want. You can also delete everything from Settings.",
  ],
};

export const install = {
  title: "How to install",
  intro: "AfterWord isn’t on the Play Store yet, so Android asks you to confirm a few things first.",
  /** Shown when site.showUnverifiedInstallSteps is false. */
  steps: [
    { title: "Download the APK", text: "Open this page on your Android phone and tap Download APK." },
    {
      title: "Open the file",
      text: "If Android asks, allow your browser to install unknown apps. That is the setting for apps from outside the Play Store.",
    },
    {
      title: "If Play Protect warns you",
      text: "It does this because AfterWord doesn’t come from the Play Store. If you’re happy to continue, choose Install anyway.",
    },
    {
      title: "Add your first book",
      text: "You’re ready to read. You can now turn the browser’s install permission off again.",
    },
  ],
  /** Shown when site.showUnverifiedInstallSteps is true. Source: developer.android.com/developer-verification/guides/faq */
  unverifiedIntro:
    "Android now asks for a one-time setup before it installs apps from developers who haven’t registered with Google. It includes a one-day wait, and the names of settings can differ between phones.",
  unverifiedSteps: [
    {
      title: "Turn on developer options",
      text: "In Settings, open About phone and tap Build number seven times.",
    },
    {
      title: "Allow apps from unverified developers",
      text: "Find this setting in Developer options. Android checks that nobody is pressuring you to change it. If someone is, stop here.",
    },
    { title: "Restart your phone", text: "Unlock it again when it comes back on." },
    {
      title: "Come back after one day",
      text: "Open the same setting and confirm with your fingerprint, face or PIN. You can allow these apps for 7 days or indefinitely.",
    },
    {
      title: "Download and open the APK",
      text: "Open this page on your phone and tap Download APK. If you’re happy to continue past the warning, choose Install anyway.",
    },
    { title: "Add your first book", text: "You’re ready to read." },
  ],
  updateNote:
    "Small updates arrive on their own: AfterWord downloads them when you open it, and uses them the next time. For a new version, go to Settings, then Check for updates, and install it over the old one. Your notes are kept, but export a backup first to be safe.",
};

export const questions = {
  title: "Common questions",
  items: [
    {
      question: "Is it free?",
      answer: "Yes, it’s free to use now. Just download the APK from this site and install it.",
    },
    {
      question: "Can I use it offline?",
      answer:
        "Yes. You can add books, write notes, search and read everything without a connection. You only need one to look up a book by its barcode or ISBN, fetch its cover and get updates.",
    },
    {
      question: "Can I use it just to keep track of my books?",
      answer:
        "Yes. Add your books, set where you are with each one and update your page as you read. Notes are optional. There are no reading goals, streaks or charts.",
    },
    {
      question: "Can I import my books from Goodreads or Kindle?",
      answer: "No. You add books one at a time, by scanning the barcode or typing them in.",
    },
    {
      question: "Is there an iPhone version?",
      answer: "Not right now. AfterWord is only available for Android.",
    },
    {
      question: "Is the APK safe to install?",
      // With a public repo:
      // answer:
      //   "The source code is public on GitHub, so anyone can check what the app does. Only download the APK from this site or the GitHub releases page, not from a copy shared somewhere else.",
      answer:
        "Yes, as long as you download it from this site or the GitHub releases page, not from a copy shared somewhere else. The app stores your notes on your phone.",
    },
    {
      question: "Can I use it with e-books?",
      answer:
        "Yes. If your reading app lets you share selected text, share it to AfterWord and it becomes a quote in a new note. If it doesn’t, share a screenshot instead. You can also type or photograph anything you want to keep.",
    },
    {
      question: "Can it turn a photo of a page into text?",
      answer: "No. The photo is saved with your note, so type the quote as well if you want to find it by searching.",
    },
    {
      question: "Can I read my notes without the app?",
      answer:
        "Yes. A backup is a zip file, and inside it is a text file with all your written notes, sorted by book. Any text app can open it.",
    },
    {
      question: "What if I change phones?",
      answer:
        "Export a backup from Settings, move the file to your new phone and import it there. It includes your books, shelves, notes, photos and voice recordings.",
    },
    {
      question: "Is this the same as other apps called Afterword?",
      answer:
        "No. A few apps share the name, and they aren’t connected to this one. This AfterWord is a reading tracker and book notes app for Android. You can get it from this site and its GitHub releases page.",
    },
  ],
};

/** The page shown for an address that doesn’t exist. */
export const notFound = {
  title: "This page doesn’t exist",
  link: "Go to the AfterWord home page",
};

export const feedback = {
  title: "Tell me what you think",
  text: "Found a problem, or have an idea? I read every email.",
  button: "Send feedback",
};

export const footer = {
  /** One of the headings the app shows when you finish a book. */
  closing: "Last page turned.",
  links: [
    { label: install.title, href: "#install" },
    { label: questions.title, href: "#questions" },
    // { label: "Source code", href: links.source },
    { label: "Releases", href: links.releases },
  ],
  copyright: "© 2026 AfterWord",
  analyticsNote: "This site counts visits without cookies.",
};
