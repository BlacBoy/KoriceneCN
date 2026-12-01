// Single place to edit copy, links and placeholder data. Everything here is TEMPORARY.
export const site = {
  name: "Koricene Creator Network",
  short: "Koricene",
  url: "https://koricenecn.com",
  email: "hello@koricenecn.com",
  applyUrl: "https://www.tiktok.com/link/v2?aid=1988&lang=en-GB&scene=bio_url&target=https%3A%2F%2Fwww.tiktok.com%2Ft%2FZMAXsYU4u%2F",
  tiktok: "https://www.tiktok.com/@koricene_cn_uk",
  tiktokHandle: "@koricene_cn_uk",
  tagline: "We turn TikTok creators into brands.",
  description:
    "Koricene is a TikTok creator network. We manage creator accounts, sharpen content and branding, and give you a clear blueprint for growth.",
};

export const nav = [
  { href: "/#services", label: "Services" },
  { href: "/#process", label: "How it works" },
  { href: "/#creators", label: "Creators" },
  { href: "/#faq", label: "FAQ" },
];

export const services = [
  { title: "Content elevation", body: "Stronger hooks, tighter edits and smarter posting, so people stop scrolling and watch till the end." },
  { title: "Account management", body: "Schedules, comments, analytics and TikTok's rules, all kept in check. You bring the vibes, we handle the admin." },
  { title: "Branding", body: "A handle, bio and look that match your vibe, plus a voice people recognise in one scroll." },
  { title: "Growth blueprint", body: "A plan with monthly targets, LIVE activity and tested formats for your niche. Clear goals, zero panic." },
  { title: "LIVE support", body: "Go-live schedules, co-host matching and gifting tips to help you own the LIVE stage." },
];

export const steps = [
  { title: "Apply", body: "Share your handle and niche. Takes two minutes." },
  { title: "Audit", body: "We review your account and send back what to fix first." },
  { title: "Onboard", body: "Sign the agreement, grant access, and meet your account lead." },
  { title: "Grow", body: "Weekly content plans, edits and reports. We adjust as the data comes in." },
];

// CREATORS: add one object per creator. Put their photo in /public/creators/<slug>.jpg
// and set `image` to "/creators/<slug>.jpg". Leave `image` out to show the gradient placeholder.
// Only publish creators who have given you written permission.
export type Creator = {
  slug: string;            // used in the URL: /creators/<slug>
  name: string;
  handle: string;          // with @
  niche: string;
  views?: string;          // e.g. "2.4M" (optional; use real, current numbers only)
  image?: string;          // e.g. "/creators/creator-one.jpg" (portrait, 3:4 works best)
  tagline?: string;        // one line shown on the profile page
  bio?: string[];          // paragraphs, each string is one paragraph
  highlights?: string[];   // short bullet points (results, collabs, milestones)
  tiktok?: string;         // full TikTok profile URL
  from: string;            // placeholder gradient colours
  to: string;
};

export const creators: Creator[] = [
  {
    slug: "shuga", name: "Shuga", handle: "@justcallmeshuga8", niche: "Fashion & Lifestyle",
    image: "/creators/shuga.jpg",
    tagline: "Fashion and lifestyle creator and streamer, based in Malta.",
    bio: [
      "Shuga is a Malta-based fashion and lifestyle creator who lives the content she shares. From her hair brand, HairbyShuga, to her kitchen, Shuga's Kitchen, her businesses are an extension of her style and her story.",
    ],
    highlights: ["Founder of HairbyShuga", "Creator of Shuga's Kitchen", "Fashion, lifestyle and live streaming"],
    tiktok: "https://www.tiktok.com/@justcallmeshuga8",
    from: "#FF4B6E", to: "#FFD43B",
  },
  {
    slug: "pam", name: "Pam", handle: "@pamsworld20", niche: "Entertainment Host",
    image: "/creators/pam.jpg",
    tagline: "TikTok LIVE entertainer and streamer, host of Pam's World.",
    bio: [
      "Pam is a dynamic TikTok LIVE entertainer who turns ordinary nights into interactive community hangouts. Blending high-energy trivia quizzes, multiplayer games, and curated music nights, she creates a welcoming, upbeat space where viewers become part of the show.",
      "Known for her infectious energy, loyal supporter shout-outs, and fun giveaways, Pam's World is the go-to destination for anyone looking for laughs, great tunes, and genuine connection.",
    ],
    highlights: ["High-energy trivia quizzes and multiplayer games", "Curated music nights", "Supporter shout-outs and giveaways"],
    tiktok: "https://www.tiktok.com/@pamsworld20",
    from: "#3355FF", to: "#7AE0FF",
  },
  {
    slug: "preciious", name: "Preciious", handle: "@preciious___", niche: "Travel & Expat Lifestyle",
    image: "/creators/preciious.jpg",
    tagline: "Adventurous travel creator and daily TikTok LIVE streamer exploring Europe one country at a time.",
    bio: [
      "Preciious is an adventurous travel creator and daily TikTok LIVE streamer exploring Europe one country at a time. Having visited nine countries, she gives her 62K+ followers an authentic, unfiltered look at starting over abroad, from unfurnished apartment tours to navigating new cultures and snowy winters.",
      "Blending relatable humor, real-time travel stories, and interactive daily streams, she brings her community along for every step of the journey.",
    ],
    highlights: ["62K+ followers", "Nine European countries visited", "Daily TikTok LIVE streamer"],
    tiktok: "https://www.tiktok.com/@preciious___",
    from: "#16133D", to: "#3355FF",
  },
  {
    slug: "chichilove", name: "ChiChiLove", handle: "@chinyeretari", niche: "AI Storytelling & Emotional Healing",
    image: "/creators/chichilove.jpg",
    tagline: "Live streamer bridging human empathy with custom AI technology.",
    bio: [
      "ChiChiLove is an innovative creator and live streamer bridging human empathy with custom AI technology. By building and leveraging her own AI tools to craft and deliver her message, she shares poetic spoken-word reflections, daily affirmations, and compassionate mental health encouragement at scale.",
      "Grounded in faith and proud of her Nigerian heritage, she demonstrates how creators can pair technical AI prowess with genuine warmth to create a calm, uplifting refuge for anyone navigating anxiety, loneliness, or quiet seasons of growth.",
    ],
    highlights: ["Builds her own custom AI tools", "Spoken-word reflections and daily affirmations", "Compassionate mental health encouragement"],
    tiktok: "https://www.tiktok.com/@chinyeretari",
    from: "#FFD43B", to: "#FF4B6E",
  },
  {
    slug: "sweet-tea", name: "Sweet Tea", handle: "@sweetgyal.mo", niche: "LIVE Co-Hosting",
    image: "/creators/sweet-tea.jpg",
    tagline: "TikTok LIVE co-hosting and interactive entertainment.",
    bio: [
      "SweetGyal.Mo is a natural conversationalist and sought-after LIVE co-host who elevates every stream she joins. Specializing in interactive chat sessions, she brings effortless charm, quick humor, and a warm, welcoming presence to the screen.",
      "Rather than relying on solo uploads, Mo thrives in real-time, unscripted moments, keeping audiences hooked, matching any room's energy, and turning casual viewers into regulars.",
    ],
    highlights: ["Sought-after TikTok LIVE co-host", "Interactive chat sessions", "Thrives in real-time, unscripted moments"],
    tiktok: "https://www.tiktok.com/@sweetgyal.mo",
    from: "#FF4B6E", to: "#3355FF",
  },
];

export type Faq = { q: string; a: string; list?: string[]; note?: string };

export const faqs: Faq[] = [
  { q: "Who can join Koricene?", a: "Any creator who goes LIVE on TikTok, whether you're just starting out or already have a loyal community, and wants structured support to level up. If you show up for your audience, we'll show up for you." },
  { q: "What does it cost?", a: "Absolutely free! Zero. Nada. Not even a coin for the For You Page gods. 🙌 Keep your money for ring lights and snacks." },
  { q: "Do you guarantee growth?", a: "We can't promise a viral moment (the algorithm has a mind of its own 😅), but we do promise a plan. Growth depends on three things: showing up consistently, going LIVE often, and using the feedback we give you. We track progress together with simple check-ins on your followers, LIVE viewers, watch time and engagement. Put in the time and effort, and we'll help you turn it into steady growth." },
  { q: "Do I keep ownership of my account?", a: "YES! 🙌 Your account is 100% yours, and joining the Koricene network doesn't change that. We don't control your account. You stay in charge of your login, your content and every decision. We're the hype crew in your corner, not the ones holding your keys, so your account stays safe." },
  {
    q: "Which countries do you work in?",
    a: "Currently open to creators within:",
    list: [
      "United Kingdom (England, Wales, Scotland and Northern Ireland)",
      "Ireland",
      "Guernsey",
      "Malta",
      "Jersey",
      "Gibraltar",
      "Democratic Republic of the Congo",
      "Isle of Man",
      "Svalbard and Jan Mayen",
    ],
    note: "We're growing fast and plan to open up to more of Europe, the USA, Canada and beyond within the coming months. Watch this space! 👀",
  },
];
