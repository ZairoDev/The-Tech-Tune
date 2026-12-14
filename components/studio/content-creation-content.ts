export const concepts = [
  {
    id: "youtube", platform: "YouTube", title: "A field test worth watching.",
    description: "An 8-minute jacket test in real mountain weather.",
    goal: "Build trust and demand", format: "Long-form video (8:00)", idea: "Real-world performance test",
    alt: "Inside the Rain Lab video thumbnail with a hiker in an orange jacket among rain-soaked mountains",
    beats: ["Open in the middle of the storm with one question. Will the jacket keep the hiker dry?", "Show how it handles the climb, the wind and the rain.", "End with what worked, what didn’t and who the jacket is for."],
  },
  {
    id: "instagram", platform: "Instagram", title: "GRWM: the five-minute routine.",
    description: "A fast, relatable skincare routine that drives saves and trial.",
    goal: "Earn saves and product trials", format: "Reel (0:58)", idea: "Get ready with me",
    alt: "Reel cover showing a person applying moisturizer against a coral tiled wall",
    beats: ["Start with bare skin and a five-minute timer.", "Show the texture and feel of each product as it goes on.", "Close with the full routine on screen so people can save it."],
  },
  {
    id: "linkedin", platform: "LinkedIn", title: "How we cut onboarding time.",
    description: "A five-slide breakdown of the process, results and key takeaways for a B2B audience.",
    goal: "Start sales conversations", format: "Five-slide document post", idea: "Onboarding case study",
    alt: "A stack of slides for an example onboarding case study with a lavender bar chart",
    beats: ["Lead with the result and define how it was measured.", "Show the bottleneck and the change that removed it.", "Give readers one improvement they can try with their own team."],
  },
  {
    id: "x", platform: "X", title: "Live launch thread.",
    description: "A real-time product launch thread with highlights, specs and early reactions.",
    goal: "Build launch momentum", format: "Six-post thread", idea: "New product reveal",
    alt: "An olive hiking backpack on a rock in front of misty alpine ridges",
    beats: ["Reveal the daypack in the first post, with one clear reason it exists.", "Follow with materials, field tests and answers to common questions.", "Add reactions as they come in and finish with the launch link."],
  },
  {
    id: "tiktok", platform: "TikTok", title: "Does it survive the drop?",
    description: "A simple, high-energy product challenge built for shares and reach.",
    goal: "Drive shares and discovery", format: "Vertical video (0:27)", idea: "A product drop test",
    alt: "A hand dropping a portable speaker onto wet steps",
    beats: ["Show the drop in the opening seconds.", "Replay the impact from a second angle, then test whether the speaker still plays.", "Ask viewers which everyday test should come next."],
  },
  {
    id: "facebook", platform: "Facebook", title: "Meet the makers.",
    description: "A behind-the-scenes look at the people and craft behind the product, with an event invite.",
    goal: "Bring people to an event", format: "Event post with a video", idea: "Workshop open house",
    alt: "A maker working at a sewing machine in a warmly lit workshop",
    beats: ["Introduce one maker through a detail of their craft.", "Show what visitors can watch or try at the open house.", "Put the date, location and RSVP link in the post."],
  },
  {
    id: "pinterest", platform: "Pinterest", title: "Small balcony moodboard.",
    description: "A shoppable set of styling ideas that turns a small space into a cozy outdoor retreat.",
    goal: "Turn inspiration into shopping", format: "Linked image Pins", idea: "A small-space styling guide",
    alt: "Two balcony styling photos with a woven chair, potted plants and a warm lantern",
    beats: ["Lead with the finished balcony and include its dimensions.", "Break the look into seating, plants and lighting.", "Link each Pin to the items and the complete styling guide."],
  },
] as const;

export type Concept = (typeof concepts)[number];

export const explorerPosts = [
  {
    ...concepts[0], asset: "youtube", account: "Rain Lab", caption: "Inside the Rain Lab",
  },
  {
    ...concepts[1], asset: "explorer-instagram-collage", title: "The first lap is yours.",
    description: "A morning run Reel that makes starting feel like the win.",
    goal: "Earn saves and shares", format: "Reel (0:21)", idea: "A first-lap ritual",
    alt: "Three overlapping social story frames featuring creators, with a heart and emoji reactions",
    account: "First Lap Run Club", caption: "Before the city wakes.", duration: "0:21",
    beats: ["Start with the sound of a shoe landing on the track.", "Cut between laces, breath and the first corner in real time.", "Close with a low-pressure invitation to run one lap tomorrow."],
  },
  {
    ...concepts[2], asset: "explorer-linkedin", title: "The case for a quieter shift.",
    description: "A document post about moving factory maintenance from emergency calls to planned work.",
    goal: "Start conversations with operations teams", format: "Four-slide document post", idea: "A maintenance playbook",
    alt: "Aerial view of factory equipment and an engineer in orange",
    account: "Shiftworks", caption: "From downtime to a plan", slideCount: 4,
    beats: ["Open with the problem a shift leader sees every week.", "Show how the team made problems visible on the floor.", "End with a simple handover checklist readers can take to their next shift."],
  },
  {
    ...concepts[3], asset: "explorer-x", title: "The roast is out.",
    description: "A launch tweet that introduces a coffee subscription with one clear reason to try it.",
    goal: "Get first orders", format: "Launch tweet", idea: "A monthly rotating roast",
    alt: "A yellow bag of coffee beside an espresso cup on a yellow tabletop",
    account: "Daily Grind", handle: "@dailygrind", caption: "The Sunday Roast is live. One small-batch coffee, picked fresh each month. First up: chocolate and orange peel.",
    beats: ["Lead with what’s available now.", "Describe the first roast in two familiar flavours.", "Use replies to answer questions about grind size and delivery."],
  },
  {
    ...concepts[4], asset: "explorer-tiktok", title: "Make the loudest soda.",
    description: "A short sound-led recipe built around the crunch, splash and fizz of a citrus soda.",
    goal: "Prompt remakes and shares", format: "Vertical video (0:18)", idea: "An audio-first recipe",
    alt: "Hands pouring a sparkling citrus drink over crushed ice",
    account: "Fizz Kitchen", caption: "Wait for the fizz.", duration: "0:18",
    beats: ["Open on the soda hitting the ice.", "Cut the squeeze, crush and pour on their own sounds.", "Finish with the ingredients so viewers can make it themselves."],
  },
  {
    ...concepts[5], asset: "explorer-facebook", title: "Bring a seed. Take a seed.",
    description: "A local event post for a neighbourhood seed swap, with the details people need to join.",
    goal: "Bring neighbours to the seed swap", format: "Community event post", idea: "A spring seed exchange",
    alt: "Neighbours exchanging seed packets at a community garden table",
    account: "Common Ground Garden", caption: "Bring seeds to share or come pick up something to grow. First-time gardeners are welcome.",
    beats: ["Show the exchange in a photo featuring two neighbours.", "Put the time, location and what to bring above the photo.", "Use the comments to collect requests for specific plants."],
  },
  {
    ...concepts[6], asset: "explorer-pinterest", title: "A pantry you can see into.",
    description: "A saveable pantry layout that makes the staples easy to find and restock.",
    goal: "Drive saves and guide visits", format: "How-to Pin", idea: "A shelf-by-shelf reset",
    alt: "Sunlit wooden pantry shelves organised with glass jars and woven baskets",
    account: "Shelf & Home", caption: "The one-shelf pantry reset",
    beats: ["Lead with one finished shelf people can picture in their home.", "Arrange the guide by staples, snacks and overflow.", "Link to the checklist and dimensions for each storage piece."],
  },
] as const;

const [, instagram, linkedin, x, tiktok, facebook, pinterest] = concepts;

export const galleryPosts = [
  { ...instagram, asset: "instagram", account: "Daylight Skin", caption: "Five minutes. Three steps.", duration: "0:58" },
  { ...linkedin, asset: "linkedin", account: "Northline Studio", caption: "How we cut onboarding time", slideCount: 5 },
  { ...x, asset: "x", account: "TerraForm", handle: "@TerraFormTech", caption: "Meet TerraPack. A daypack for the trail and the trip there. Here’s what’s inside. (1/6)" },
  { ...tiktok, asset: "tiktok", account: "Field Audio", caption: "The stair test.", duration: "0:27" },
  { ...facebook, asset: "facebook", account: "Threadline Workshop", caption: "Come see how we make our bags. Drop in for a tour and meet the people behind the work." },
  { ...pinterest, asset: "pinterest", account: "Room to Grow", caption: "Small balcony moodboard" },
] as const;

export type Post = (typeof explorerPosts)[number] | (typeof galleryPosts)[number];
