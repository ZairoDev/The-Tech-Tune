type Topic = {
  question: string;
  answer: string;
  keywords: string[];
};

export const topics: Record<string, Topic> = {
  gift: {
    question: "What can I get for under ₹1,500?",
    answer: "Dew Water Gel is ₹1,200 for 50 ml. For a smaller gift, the 15 ml travel jar is ₹450. Both are in stock.",
    keywords: ["gift", "under", "budget", "1500", "price", "cost", "cheap"],
  },
  stock: {
    question: "Is the travel size in stock?",
    answer: "Yes, the 15 ml Water Gel is available for ₹450. It’s the smallest jar in the range.",
    keywords: ["stock", "travel", "mini", "jar", "gel"],
  },
  compare: {
    question: "Which size is better value?",
    answer: "The 50 ml jar costs ₹24 per ml. The 15 ml jar costs ₹30 per ml. The larger jar saves you 20% per ml.",
    keywords: ["compare", "value", "size", "difference", "better", "sizes"],
  },
  returns: {
    question: "Can I return an unopened jar?",
    answer: "Dew accepts sealed, unused products within 14 days of delivery. Open your order and choose ‘Request a return’ to arrange a pickup.",
    keywords: ["return", "returns", "refund", "unopened", "opened"],
  },
  shipping: {
    question: "How long does delivery take?",
    answer: "Standard delivery takes 3–5 working days after dispatch. Dew emails a tracking link when the parcel leaves the studio.",
    keywords: ["delivery", "deliver", "shipping", "tracking", "order", "ship"],
  },
  exchange: {
    question: "My order arrived damaged. What now?",
    answer: "Keep the packaging and take a photo of the damage. Send it with your order number to the support team within 48 hours for a replacement.",
    keywords: ["damage", "damaged", "broken", "exchange", "replacement"],
  },
  slots: {
    question: "What’s free on Friday?",
    answer: "The studio has three 30-minute appointments on Friday at 10 am, 12:30 pm and 3 pm. Would you like the afternoon slot?",
    keywords: ["friday", "available", "availability", "free", "slots", "appointments", "when"],
  },
  reserve: {
    question: "Can I book Friday at 3 pm?",
    answer: "Here’s your booking preview for Friday, 3–3:30 pm. A ₹500 deposit would confirm the visit. This demo won’t reserve a slot or take payment.",
    keywords: ["book", "booking", "reserve", "3 pm", "afternoon", "appointment"],
  },
  move: {
    question: "Can I change my appointment?",
    answer: "You can move your visit up to 24 hours beforehand. Use the reschedule link in your confirmation email to choose another open slot.",
    keywords: ["change", "reschedule", "move", "cancel"],
  },
};

export const generalReplies = [
  "I don’t have a prepared answer for that yet. Try one of the questions below or ask the studio directly.",
  "That one needs a little more context. The studio can help if you share what you’d like to achieve.",
  "I can cover common customer questions here. Choose a suggestion to explore a related topic.",
  "For a specific answer, use “Add AI to my site” below. Include an example if you have one.",
  "That’s outside my quick answers. I can help with products, orders and appointments.",
  "I’d leave that one to the team. You can reach them through the link below or pick another question.",
];

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

const entries = Object.entries(topics).map(([id, topic]) => ({
  id, question: normalize(topic.question), keywords: topic.keywords,
}));

// Complete words select an answer. Partial words only influence suggestions.
export function matches(value: string, partial = false) {
  const query = normalize(value);
  if (!query) return [];
  const last = query.split(" ").at(-1)!;
  return entries.map(({ id, question, keywords }) => {
    let score = question === query ? 100 : 0;
    if (partial && question.startsWith(query)) score += 2;
    if (partial && last.length >= 3 && question.split(" ").some(word => word.startsWith(last))) score += 1;
    for (const word of keywords) {
      if ((" " + query + " ").includes(" " + word + " ")) score += word.includes(" ") ? 5 : 3;
      else if (partial && last.length >= 2 && word.startsWith(last)) score += 1;
    }
    return { id, score };
  }).filter(item => item.score > 0).sort((a, b) => b.score - a.score).map(item => item.id);
}
