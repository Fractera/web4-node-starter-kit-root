// The home's machine copy in English (root step 1-13): themes over the 75 first-screen phrases, and item 76.
// A phrase is taken by its number from the page's own words (`hello.typewriter.phrases`), so the H3 is the phrase verbatim
// and the Markdown copy cannot drift from what the visitor reads. Only the explaining sentences live here.
// English only for now: other languages keep the short copy of `markdown.ts`.

export type HomeTheme = { title: string; items: [number, string][] }

export const HOME_THEMES: HomeTheme[] = [
  {
    title: "Open source and ownership",
    items: [
      [1, "Fractera is published as an open-source project on GitHub. Anyone can read the code, run it and fork it."],
      [2, "You install the node by asking your Claude Code agent to do it. After that you work from Telegram, and the project itself costs nothing. You pay only for the services you choose to connect, such as a Claude subscription or a server."],
      [4, "The node runs on your own computer or your own VPS, and your data lives there. Fractera does not keep a copy on a server of its own."],
      [48, "You can connect a GitHub repository, and the agent saves every change to it. The whole node can then be restored from your fork on another machine."],
      [74, "The code and the data are on your machine, so the node keeps running if Fractera the company disappears. Only the services you connected on top of it, such as a model provider, depend on those providers."],
      [75, "The source code of your node belongs to you. You can read it, change it and move it, and nothing in it depends on the author of the architecture."],
    ],
  },
  {
    title: "Skills and building",
    items: [
      [3, "The node can search a base of community skills that have been checked. Before the agent builds something, it looks for a skill that already solves the task and takes the idea from it."],
      [15, "When a task needs a ready element, the agent asks the marketplace for starters. The marketplace recommends them with reasons, and you decide what to get."],
      [16, "For a larger product the agent first interviews you and researches the task. It writes the plan in steps, splits the product into versions and builds the smallest one first, then continues step by step."],
      [17, "You show the agent a product that interests you. It studies how that product works and builds your own analogue on the node's architecture, taking the interface and the business logic but not the original's technical design."],
      [18, "A finished app or service of yours can be offered on the marketplace. The marketplace decides whether to show it to others, and you decide whether to put it there."],
      [19, "After a cycle of work you can ask the agent for a review. It goes through its own skills and proposes changes, and each one is applied only if you accept it."],
      [20, "Send the agent a link to a skill or a technology you found. It checks it and, if it fits, adapts the idea to your architecture instead of copying it blindly."],
      [21, "When a task repeats, the agent offers to move it from a model to a plain script. A script runs faster and costs nothing per run, and you decide whether to build it."],
      [50, "Design is set in the element's own brief and tokens. You choose a style, and the agent builds the site with it, using ready design skills."],
    ],
  },
  {
    title: "Servers, agents and infrastructure",
    items: [
      [5, "A node can hold many Next.js servers, each one an element with its own folder, port, address and Claude Code agent. The number is limited by your machine, and the node supports up to 1,000."],
      [9, "Every agent has its own session and its own context window. Together they give a node a working memory far larger than a single window."],
      [11, "A new element starts with the basics already connected: sign-in, a database, file storage, vector search, a LightRAG graph and a fast in-memory cache. The agent does not have to build these first."],
      [12, "Sign-in and access roles are part of the node from the start, with 14 roles. Google sign-in is available, and more providers can be added when you ask."],
      [13, "The node's deep memory keeps phrases, photos, documents and voice notes and finds them by meaning. Each answer comes with its date and its source."],
      [14, "Card payments run through a native Stripe element. Other elements never hold Stripe keys, and they call that element when they need a payment."],
      [23, "Elements that are not working stay asleep and wake when a task arrives. This is how a node can hold many specialised servers, such as a video editor or a personal trainer, without running them all at once."],
      [28, "When a task grows into something with a life of its own, the agent can move it into a separate element. That element gets its own agent, its own server and its own address."],
      [46, "The node is a server on your machine, so it keeps working when the laptop lid is closed, as long as the machine itself stays on. A VPS keeps it running around the clock."],
      [47, "You can start on a home computer at no cost and move to your own VPS when you need the node to run all day. Both are the same node."],
      [49, "Each agent keeps its own context window. If you want, an agent can use its own Claude subscription instead of sharing yours."],
    ],
  },
  {
    title: "Telegram, voice and your phone",
    items: [
      [10, "The site and the node's messages can be shown in many interface languages. The number of languages grows with the translations added to the node."],
      [24, "Send a voice message in Telegram, and the node turns it into text for the agent. The agent then acts on what you said."],
      [25, "A voice note works the same way on the move, with only your phone and an earphone. You can answer the agent with a recording and let it continue."],
      [26, "Say what site or app you need, and the agent builds it as a new element of your node. You can describe it by voice."],
      [30, "A Telegram Mini App serves as your remote. It shows your projects, the calendar and the card of every matter, and it opens the pages you need."],
      [31, "Commands the agent would normally ask you to type in a terminal are offered to you as a window and buttons in Telegram. You press, and the node runs them."],
      [53, "The agent can send a button in the chat. The button opens the right management tab or an outside page directly."],
      [54, "The Mini App is a small remote for the whole project. It shows each element, opens its chat and gives short statistics in one window."],
    ],
  },
  {
    title: "Reminders, matters and memory",
    items: [
      [6, "A matter you start becomes a file with steps, and the agent puts a first check on the calendar. A matter that is not closed comes back to you, so its next step does not get lost."],
      [7, "Tie a note to a place with a circle around it, from 150 m to 10 km. When you open the element's Mini App in Telegram inside that circle, its bot sends you the reminder with a button into the note, once per visit, and it does not expire with time. The location is read only with your permission, and only when you open the Mini App, so nothing tracks you in the background."],
      [8, "Reminders by time are entries in the calendar, and each one comes at its minute. A matter's next step can also be tied to a place: open the Mini App inside its circle and the bot reminds you, with a button into the matter. The Mini App's «Geo» screen lists your place reminders by distance."],
      [22, "The agent notes the topics you care about and keeps them in a list of its own. When a later message touches one of them, it adds a short, careful reminder, and you can tell it to stop."],
      [37, "Each matter is a file with steps marked planned, in progress or done. The agent leads it from the first thought to done or cancelled."],
      [38, "A conversation turns into matters with reminders, and a matter can grow into a project with its own tree of files and its own artifacts."],
      [39, "The node finds a matter by meaning, in any language. You describe it the way you remember it, and the agent opens the matching file, or asks you to pick when two are close."],
      [41, "Photos, PDFs and voice notes go into the deep memory, are read once into facts and are found later by meaning."],
    ],
  },
  {
    title: "Agents acting for you",
    items: [
      [27, "Agents of different elements agree on an API once, in conversation. After that the elements call each other directly, and no model runs for every call."],
      [32, "For a purchase, the agent fills in the order in your browser through the Claude extension. You press the final button yourself."],
      [33, "The Claude extension for Chrome lets your agent work in your own browser on your computer while you talk to it from your phone. It uses the same Claude subscription."],
      [34, "The agent can draft posts in your voice and show the numbers they bring. Publishing happens only after you approve."],
      [35, "You can set up scouts that watch competitors and trends and write to you in Telegram. They are separate agents that work while you are away."],
      [36, "The agent can find, write, order and remind for you inside the limits you set. Actions that spend money or publish wait for your yes."],
      [40, "You sign in to a site yourself in the browser, and the agent can then read the materials and channels you already subscribe to. The agent works with your session and does not need your password."],
      [60, "For a rare product or service the agent searches the web, compares what it finds and reports back to you."],
      [62, "For a hard task, such as looking for flights, the agent can write or connect a server made for that job and let it run in the background."],
      [67, "The agent can look up shops, restaurants, hotels and suppliers on a map. It can write to them on your behalf only with your permission."],
    ],
  },
  {
    title: "Site, domain and search",
    items: [
      [29, "A team can get many subdomains of the node's zone, one for each member. The node supports more than 900."],
      [42, "Connecting your own domain takes a few steps, led by the agent in conversation. While your computer is off, the public pages are answered from a copy kept on Cloudflare."],
      [43, "Every public page has a Markdown copy, an llms.txt map and a sitemap. SEO and AI-search files are part of the architecture, so you do not add them later."],
      [44, "Pages are prepared ahead of time and served as static files. They open fast and put little load on your server."],
      [45, "The site can be installed from the phone's home screen like an app. It has a manifest and a service worker, and opens offline for pages it has already loaded."],
      [51, "A node can serve many sites from one server, up to 900 partners. Each gets a domain of its own, and the node then works like a small hosting platform."],
      [52, "A site on your own domain opens over HTTPS, with the lock in the address bar."],
    ],
  },
  {
    title: "Content and style",
    items: [
      [55, "You can ask the agent to blend the styles of several authors into one voice. The posts it writes can then go to several social networks, with your approval."],
      [56, "Competitor monitoring is a scout's job. It watches their releases and reports each new feature to you."],
      [57, "You give the agent your own expert posts. It studies the style and writes new drafts in it. This is a draft for you to approve, not an automatic publisher."],
    ],
  },
  {
    title: "Ideas you can build on the node",
    items: [
      [58, "A link to smart glasses is an idea, not a shipped product. The node can hold the history of your meetings, and a glasses client would have to be built on top of it."],
      [59, "A trading bot is something you can ask the agent to build as an element of its own. It runs on your machine, and the risk of trading stays with you."],
      [61, "An AI answering machine with your own voice is possible to build as an element. It is not part of the node out of the box."],
      [63, "At a conference, contact cards and meeting summaries can be made by the agent from photos and notes you send. You decide what is kept."],
      [64, "At a trade show you send photos of exhibits and business cards, and the agent writes a report on the show and on your possible partners."],
      [65, "An audio guide for social media is a product you can build. A photo of a landmark becomes a story, and the story becomes a video through the node's media tools."],
      [66, "With a couple of photos of a broken thing, the agent can describe a likely cause and a way to fix it. It lists the parts to buy or says when a professional is the better choice."],
      [68, "You can give the agent access to your CRM. It reads your sales, finds weak places and proposes a strategy, and the decisions stay with you."],
      [69, "The agent can act as a teacher. It draws up a programme, gives lessons and checks what you have learned."],
      [70, "Give the agent a book, and it can lead you through it lesson by lesson and test your knowledge at each step."],
    ],
  },
  {
    title: "Safety and control",
    items: [
      [71, "Keys and passwords are entered into a secure form. They go straight to the file that needs them, and neither the chat nor the model sees them."],
      [72, "The agent follows the rules of the services it works with. When it meets a CAPTCHA, it sends you a link in Telegram, and you pass it yourself."],
      [73, "Paying, publishing and signing in always need your participation. Your money and your accounts stay under your control."],
    ],
  },
]

// Item 76 — in the node's own words (the core, Roma 1206).
export const HOME_ITEM_76_TITLE = "The app is huge, and this is only the first drop"

export const HOME_ITEM_76 = [
  "Fractera's own code is over a million lines: about 1.28 million, across the core, 11 native elements and two templates. It is a big application, and you can run it on a single computer.",
  "This is the first drop of the Web4 future. In it your project becomes a node of a global, decentralised internet, where each node is found and trusted by its own reputation.",
  "Thank you for staying with us until the last line.",
]
