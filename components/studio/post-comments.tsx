import Image from "next/image";
import { useRef, useState, type PointerEvent, type RefObject } from "react";
import { ArrowUp, ArrowUpDown, ChevronDown, Send, X } from "lucide-react";
import { ActionIcon } from "./post-actions";
import type { Post } from "./content-creation-content";

const conversations = {
  instagram: ["Do you put this on before SPF?", "Yes! Moisturiser first, then sunscreen ☀️", "The way that melted into your skin 😍", "Finally a routine I could actually finish before work.", "Can we get a night version too?"],
  tiktok: ["Does it still sound the same?", "Yep. Same song before and after the drop 🔊", "That bounce on the last step 😭", "I flinched and it’s not even mine", "Try it on gravel next!"],
  "explorer-tiktok": ["Would this work with grapefruit?", "Yes! Try pink grapefruit and a little honey.", "The sound of that ice 🤌", "Made this with lime and mint. Gone in two minutes.", "Saving this for the weekend 🍊"],
  linkedin: ["Did you have to change your CRM for this?", "We kept the same CRM and shared the original intake form.", "We ask for billing details twice. Fixing that tomorrow.", "I’d love to see the kickoff agenda you landed on.", "Sending this to our customer success team."],
  "explorer-linkedin": ["How long do you leave for the handover?", "Ten minutes. We flag anything urgent before the next team arrives.", "We’ve had good results adding a photo of the fault.", "The named owner made all the difference for us.", "Trying this with the night shift next week."],
  x: ["Does it fit a 15-inch laptop?", "It does. There’s a padded sleeve against the back panel.", "That olive colour is so good.", "How much does the empty pack weigh?", "Finally a bag I can take straight from work to the trail."],
  "explorer-x": ["Can I get this ground for a French press?", "Absolutely. Choose coarse grind at checkout ☕", "Chocolate and orange? I’m in.", "Just ordered my first bag!", "Will you be doing a decaf roast too?"],
  facebook: ["Can we bring a bag in for repairs?", "Of course! Ask for us by the cutting table.", "My daughter just started sewing. She’s going to love this!", "I still use my first tote from you every day.", "See you on Sunday 😊"],
  "explorer-facebook": ["Are seedlings welcome too?", "Yes! Please label the pots so we know what’s growing.", "I’ll bring extra basil seeds 🌱", "Anyone looking for cherry tomatoes?", "We’ll be there at nine!"],
  youtube: ["How did the jacket hold up around the zip?", "Dry inside, even after the ridge. Look at the close-up at 6:42.", "The sound of the rain at 2:15 is unreal.", "Would love to see the same route in winter.", "Appreciate that you showed the inside of the jacket too."],
  pinterest: ["How wide is this balcony?", "Just 1.2 metres! The chair is 65 cm across.", "That lantern makes it feel so cosy.", "Saving this for our new flat 🌿", "Where did you find that striped cushion?"],
  "explorer-pinterest": ["How deep are those shelves?", "30 cm. Two small jars fit front to back.", "The baskets hide all the odd packets so well.", "Starting with my baking shelf today!", "Love that you can see what needs refilling."],
};

const profiles = [
  ["Ayushi Rao", "ayushi.png", "Product designer"],
  ["Puneet Singh", "puneet.jpeg", "Operations lead"],
  ["Ankita Shah", "ankita.jpeg", "Customer success manager"],
  ["Zaid Ali", "zaid.jpeg", "Founder"],
] as const;

type Entry = {
  id: number; name: string; photo: string; text: string; time: string;
  likes: number; parent?: number; role?: string;
};

function initialEntries(post: Post, portrait: string): Entry[] {
  if (post.asset === "explorer-instagram-collage") return [];
  const [question, answer, ...rest] = conversations[post.asset];
  const offset = Object.keys(conversations).indexOf(post.asset) % profiles.length;
  const entries: Entry[] = [question, ...rest].map((text, id) => {
    const [name, photo, role] = profiles[(id + offset) % profiles.length];
    return { id, name, photo, role, text, time: ["1h", "48m", "31m", "12m"][id], likes: [86, 42, 19, 6][id] + offset };
  });
  entries.push({ id: 4, name: post.account, photo: portrait, text: answer, time: "52m", likes: 24, parent: 0 });
  return entries;
}

type Props = {
  post: Post;
  portrait: string;
  count: number;
  open: boolean;
  dialog: RefObject<HTMLDialogElement | null>;
  onAdd: () => void;
  onClose: () => void;
};

export function PostComments({ post, portrait, count, dialog, open: reading, onAdd, onClose }: Props) {
  const [entries, setEntries] = useState(() => initialEntries(post, portrait));
  const [likes, setLikes] = useState<number[]>([]);
  const [expanded, setExpanded] = useState<number[]>([0]);
  const [target, setTarget] = useState<Entry | null>(null);
  const [draft, setDraft] = useState("");
  const [newest, setNewest] = useState(false);
  const drag = useRef<{ start: number; time: number } | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const { id, account } = post;
  const reel = id === "instagram" || id === "tiktok";
  const feed = id === "linkedin" || id === "facebook";
  const title = id === "x" ? "Replies" : "Comments";
  const toggle = (values: number[], key: number) => values.includes(key) ? values.filter(n => n !== key) : [...values, key];

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || (event.target as Element).closest("button")) return;
    drag.current = { start: event.clientY, time: event.timeStamp };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current || !event.isPrimary || !dialog.current) return;
    dialog.current.style.transition = "none";
    dialog.current.style.transform = `translateY(${Math.max(0, event.clientY - drag.current.start)}px)`;
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current || !event.isPrimary || !dialog.current) return;
    const distance = event.clientY - drag.current.start;
    const speed = distance / Math.max(1, event.timeStamp - drag.current.time);
    drag.current = null;
    dialog.current.style.removeProperty("transition");
    dialog.current.style.removeProperty("transform");
    if (event.type === "pointerup" && (distance > dialog.current.offsetHeight * .22 || (distance > 40 && speed > .6))) {
      onClose();
    }
  }

  function submit() {
    if (!draft.trim()) return;
    const parent = target?.parent ?? target?.id;
    const mention = target?.parent !== undefined && target.photo ? "@" + target.name.toLowerCase().replaceAll(" ", "") + " " : "";
    const entry = { id: entries.length, name: "You", photo: "", time: "now", text: mention + draft.trim(), likes: 0, parent };
    setEntries([entry, ...entries]);
    if (parent !== undefined && !expanded.includes(parent)) setExpanded([...expanded, parent]);
    setTarget(null);
    setDraft("");
    onAdd();
    requestAnimationFrame(() => {
      const scroller = list.current;
      const row = scroller?.querySelector<HTMLElement>(`[data-entry="${entry.id}"]`);
      if (!row || !scroller) return;
      const top = row.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
      scroller.scrollBy({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    });
  }

  function renderEntry(entry: Entry) {
    const liked = likes.includes(entry.id);
    const handle = entry.name.toLowerCase().replaceAll(" ", "");
    const label = reel && entry.photo ? handle : entry.name;
    const author = entry.name === account;
    const replies = entries.filter(item => item.parent === entry.id);
    const open = expanded.includes(entry.id);
    const like = <button type="button" className="cc-thread-like" aria-label={`Like comment by ${label}`} aria-pressed={liked} onClick={() => setLikes(toggle(likes, entry.id))}>
      <ActionIcon platform={id} action="like" active={liked} />
      {feed && "Like "}{entry.likes + Number(liked)}
    </button>;
    return <div className="cc-entry" data-entry={entry.id} key={entry.id}>
      {entry.photo ? <Image className="cc-face" src={`/${entry.photo}`} width={80} height={80} alt="" /> : <span className="cc-face">Y</span>}
      <div className="cc-entry-body">
        <div className="cc-message">
          <div className="cc-entry-name">
            <strong>{label}</strong>
            {id === "x" && entry.photo && <span>@{handle}</span>}
            {author && <b>{reel || id === "youtube" ? "Creator" : "Author"}</b>}
            <span>{entry.time}</span>
          </div>
          {id === "linkedin" && entry.role && <small>{entry.role}</small>}
          <p>{entry.text}</p>
        </div>
        <div className="cc-entry-actions">
          {!reel && like}
          <button type="button" aria-label={`Reply to ${label}`} onClick={() => { setTarget(entry); input.current?.focus({ preventScroll: true }); }}>
            {id === "x" && <ActionIcon platform="x" action="comment" />}Reply
          </button>
          {replies.length > 0 && <button type="button" aria-expanded={open} onClick={() => setExpanded(toggle(expanded, entry.id))}>
            <ChevronDown />{open ? "Hide" : "View"} {replies.length} {replies.length === 1 ? "reply" : "replies"}
          </button>}
        </div>
        {replies.length > 0 && <div className="cc-replies" aria-hidden={!open} inert={!open}><div>{replies.map(renderEntry)}</div></div>}
      </div>
      {reel && like}
    </div>;
  }

  const roots = entries.filter(entry => entry.parent === undefined);
  if (newest) roots.sort((a, b) => b.id - a.id);
  return <dialog ref={dialog} className="cc-comments" data-platform={id} aria-label={`${title} on ${account}’s post`}
    open={reading} onKeyDown={event => {
      if (event.key === "Escape") onClose();
    }}>
    <div className="cc-discussion">
      <div className="cc-discussion-head" onPointerDown={startDrag} onPointerMove={moveDrag}
        onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag}>
        <button type="button" className="cc-order" title={newest ? "Show top comments" : "Show newest first"}
          aria-label="Newest comments first" aria-pressed={newest} onClick={() => {
            setNewest(!newest);
            list.current?.scrollTo({ top: 0 });
          }}><ArrowUpDown /></button>
        <strong>{newest ? "Newest first" : id === "tiktok" ? `${count} comments` : <>{title} <span>{count}</span></>}</strong>
        <button type="button" aria-label="Close comments" onClick={onClose}><X /></button>
      </div>
      <div className="cc-discussion-list" ref={list}>
        {roots.map(renderEntry)}
      </div>
      <form onSubmit={event => { event.preventDefault(); submit(); }}>
        {target && <div className="cc-reply-to">Replying to {target.name}<button type="button" aria-label="Cancel reply" onClick={() => { setTarget(null); input.current?.focus({ preventScroll: true }); }}><X /></button></div>}
        <div className="cc-compose">
          <span className="cc-face">Y</span>
          <input ref={input} value={draft} maxLength={500} aria-label={target ? "Write a reply" : "Write a comment"} placeholder={target || id === "x" ? "Post your reply" : "Add a comment…"} onChange={event => setDraft(event.target.value)} />
          <button type="submit" disabled={!draft.trim()} aria-label={target ? "Post reply" : "Post comment"}>{reel ? <ArrowUp /> : <Send />}</button>
        </div>
        <small role="status">Preview only · Visible to you</small>
      </form>
    </div>
  </dialog>;
}
