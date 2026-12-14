import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { BadgeCheck, Camera, ChartNoAxesColumn, Check, ChevronLeft, ChevronRight, Ellipsis, Globe2, Music2, Search } from "lucide-react";
import { PostComments } from "./post-comments";
import { ActionIcon, SharePost } from "./post-actions";
import type { Post } from "./content-creation-content";

export function PlatformLogo({ id }: { id: Post["id"] }) {
  return <Image className="cc-logo" data-platform={id} src={`/images/cc/logos/${id}.svg`} width={24} height={24} alt="" unoptimized />;
}

const documents = {
  linkedin: [
    ["", ""],
    ["Where time went", "Every new customer answered the same questions twice."],
    ["One shared brief", "Sales passed the original answers straight to the onboarding team."],
    ["A faster kickoff", "The first call became a working session. Setup time fell by 42%."],
    ["Try it this week", "Compare your intake form with your kickoff agenda. Cross out every repeat."],
  ],
  "explorer-linkedin": [
    ["", ""],
    ["Listen to the floor", "Ask each shift lead which breakdown keeps coming back."],
    ["Book the repair", "Give the next maintenance window a named owner and a parts list."],
    ["Close the loop", "Leave the next shift three notes. What changed, what’s open and who owns it."],
  ],
};

const portraits = {
  youtube: "ashutosh.jpeg", instagram: "ankita.png", linkedin: "mariyam.jpeg", x: "nityam.jpeg",
  tiktok: "shantanu.png", facebook: "udai.jpeg", pinterest: "prerna.jpeg",
  "explorer-linkedin": "mongal.jpeg", "explorer-x": "yagya.png", "explorer-tiktok": "kiki.jpeg",
  "explorer-facebook": "dimitra.jpeg", "explorer-pinterest": "palak.png",
};

function Avatar({ post }: { post: Post }) {
  if (post.asset === "explorer-instagram-collage") return null;
  return <Image className="cc-avatar" src={`/${portraits[post.asset]}`} width={96} height={96} alt="" />;
}

function Author({ post, action }: { post: Post; action?: React.ReactNode }) {
  return <div className="cc-author">
    <Avatar post={post} />
    <div>
      <strong>{post.account}</strong>
      {post.id === "linkedin" && <small>{post.slideCount === 4 ? "8,216" : "12,482"} followers</small>}
      {post.id === "x"
        ? <small>{post.handle} · 3h</small>
        : <small>2h · <Globe2 size={12} /></small>}
    </div>
    {action ?? <Ellipsis size={19} aria-hidden="true" />}
  </div>;
}

export function CampaignPost({ post, featured = false, onOpen }: { post: Post; featured?: boolean; onOpen: () => void }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const discussion = useRef<HTMLDialogElement>(null);
  const photo = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [reading, setReading] = useState(false);
  const [added, setAdded] = useState(0);
  const [reposted, setReposted] = useState(false);
  const [following, setFollowing] = useState(false);
  const [interested, setInterested] = useState(false);
  const [page, setPage] = useState(0);
  const { id, account, caption } = post;
  const slides = id === "linkedin" ? documents[post.asset] : null;
  const sizes = featured ? "(max-width: 760px) 90vw, 55vw" : "(max-width: 490px) 85vw, (max-width: 900px) 44vw, 28vw";
  const frame = `cc-post cc-post-${id}${featured ? " cc-post-featured" : ""}`;
  useLayoutEffect(() => {
    const panel = discussion.current;
    const image = photo.current;
    if (!reading || !panel || !image) return;
    const post = panel.parentElement!;
    function positionPhoto() {
      if (!panel || !image) return;
      const visible = post.clientHeight - panel.offsetHeight;
      // Offset the original photo within the clipped card, including X's nested layout.
      let top = 0;
      let left = 0;
      let node: HTMLElement | null = image;
      while (node && node !== post) {
        top += node.offsetTop;
        left += node.offsetLeft;
        node = node.offsetParent as HTMLElement | null;
      }
      const extraWidth = post.clientWidth - image.offsetWidth;
      image.style.setProperty("--cc-photo-x", `${extraWidth / 2 - left}px`);
      image.style.setProperty("--cc-photo-scale", String(post.clientWidth / image.offsetWidth));
      const crop = (image.offsetHeight - visible) * (id === "instagram" ? .28 : .5);
      image.style.setProperty("--cc-photo-y", `${-top - crop}px`);
    }
    panel.querySelector("button")?.focus({ preventScroll: true });
    positionPhoto();
    const observer = new ResizeObserver(positionPhoto);
    observer.observe(post);
    observer.observe(panel);
    observer.observe(image);
    return () => observer.disconnect();
  }, [reading, id]);

  const media = (
    <button type="button" ref={photo} className="cc-preview cc-post-photo" onClick={onOpen}
      aria-label={`View the ${post.platform} creative brief for ${post.title}`}>
      {slides && page > 0 ? (
        <span className="cc-doc-page" key={page}>
          <small>{account} / 0{page + 1}</small>
          <strong>{slides[page][0]}</strong><span>{slides[page][1]}</span>
        </span>
      ) : <Image src={`/images/cc/${post.asset}-4k.webp`} fill alt={post.alt} sizes={sizes} />}
    </button>
  );

  if (id === "instagram" && featured) return <div className={frame}>{media}</div>;

  const feed = id === "linkedin" || id === "facebook";
  const video = id === "instagram" || id === "tiktok";
  const share = <SharePost post={post} featured={featured} />;
  const count = (id === "x" ? featured ? 318 : 527 : featured ? 184 : 296) + Number(liked);
  const like = <button className="cc-like-action" type="button" aria-label={`Like ${account} preview`} aria-pressed={liked} onClick={() => setLiked(!liked)}>
    <ActionIcon platform={id} action="like" active={liked} />
    {feed ? "Like" : video ? id === "instagram" ? "12.8K" : featured ? "34.6K" : "86.2K" : id === "x" ? count : null}
  </button>;
  const commentCount = (feed ? featured ? 18 : 36 : video ? featured ? 623 : 248 : id === "youtube" ? 412 : 32) + added;
  function closeComments() {
    setReading(false);
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
  }
  const comments = post.asset !== "explorer-instagram-collage" && <PostComments post={post} portrait={portraits[post.asset]}
    count={commentCount} dialog={discussion} open={reading} onClose={closeComments} onAdd={() => setAdded(value => value + 1)} />;
  const reply = <button type="button" ref={trigger} className="cc-comment-action" aria-expanded={reading} aria-haspopup="dialog" aria-label={`Open comments for ${account}`} onClick={() => setReading(true)}>
    <ActionIcon platform={id} action="comment" />
    {feed ? "Comment" : commentCount}
  </button>;
  const repost = <button className="cc-repost-action" type="button" aria-label={`Repost ${account} preview`} aria-pressed={reposted} onClick={() => setReposted(!reposted)}>
    <ActionIcon platform={id} action="repost" active={reposted} />{feed ? "Repost" : 64 + Number(reposted)}
  </button>;
  const save = <button className="cc-save-action" type="button" aria-label={`Save ${account} preview`} aria-pressed={saved} onClick={() => setSaved(!saved)}>
    {id === "pinterest" ? saved ? "Saved" : "Save" : <ActionIcon platform={id} action="save" active={saved} />}
    {id === "tiktok" && "3,412"}
  </button>;
  function preview(content: React.ReactNode) {
    return <div className={frame} data-reading={reading}>
      <div className="cc-post-content" inert={reading}>{content}</div>
      {reading && <button className="cc-dismiss" type="button" tabIndex={-1} aria-label="Back to post" onClick={closeComments} />}
      {comments}
    </div>;
  }

  if (video) return preview(<>
    {media}
    <div className="cc-video-mode" aria-hidden="true">
      {id === "instagram" ? <><strong>Reels</strong><Camera /></> : <><span>Following</span><strong>For You</strong><Search /></>}
    </div>
    <div className="cc-video-copy">
      <div className="cc-creator">
        {id === "instagram" && <Avatar post={post} />}
        <strong>{id === "instagram" ? "daylightskin" : account}</strong>
        <button type="button" aria-pressed={following} onClick={() => setFollowing(!following)}>{following ? "Following" : "Follow"}</button>
      </div>
      <p>{caption} {id === "instagram" ? "#GRWM" : featured ? "#sodatok" : "#droptest"}</p>
      <small><Music2 size={14} /> Original sound · {account}</small>
    </div>
    <div className="cc-social-actions">
      {id === "tiktok" && <Avatar post={post} />}
      {like}{reply}{id === "instagram" && repost}{id === "tiktok" && save}{share}{id === "instagram" && save}
      <small>{post.duration}</small>
    </div>
  </>);

  if (id === "youtube" || id === "pinterest") return preview(<>
    {media}
    <div className="cc-media-info">
      <Avatar post={post} />
      <div><strong>{id === "youtube" ? "Inside the Rain Lab | 8 minutes in a mountain storm" : caption}</strong>
        <small>{account} {id === "youtube" && <><BadgeCheck size={14} /> · 142K views · 5 days ago</>}</small>
      </div>
      <div className="cc-social-actions">{like}{reply}{share}{save}</div>
    </div>
  </>);

  if (id === "x") return preview(<>
    <div className="cc-tweet">
      <Author post={post} />
      <p>{caption}</p>
      {media}
      <div className="cc-social-actions">{reply}{repost}{like}<span><ChartNoAxesColumn size={17} />18K</span>{save}{share}</div>
    </div>
    <div className="cc-tweet">
      <Author post={post} />
      <p>{featured ? "Whole bean or ground? Pick your grind when you order." : "The roll-top opens wide enough to pack a jacket, lunch and a camera. (2/6)"}</p>
    </div>
  </>);

  return preview(<>
    <Author post={post} action={save} />
    <p className="cc-social-copy">{slides ? featured
      ? "How do you get ahead of the next breakdown? Start with the shift handover."
      : "We cut onboarding time by 42%. Here’s the handoff that made the difference." : caption}</p>
    {slides && <div className="cc-doc-nav">
      <button type="button" aria-label="Previous document page" disabled={!page} onClick={() => setPage(page - 1)}><ChevronLeft size={18} /></button>
      <strong>{caption}</strong>
      <span aria-live="polite">{page + 1} / {slides.length}</span>
      <button type="button" aria-label="Next document page" disabled={page === slides.length - 1} onClick={() => setPage(page + 1)}><ChevronRight size={18} /></button>
    </div>}
    {media}
    {id === "facebook" && <div className="cc-event">
      <div><small>{featured ? "Sat · 9 AM" : "Sun · 11 AM"}</small>
      <strong>{featured ? "Community seed swap" : "Workshop open house"}</strong></div>
      <button type="button" aria-pressed={interested} onClick={() => setInterested(!interested)}>{interested && <Check size={14} />} Interested</button>
    </div>}
    <div className="cc-reactions">
      <span className="cc-reaction-marks" aria-hidden="true">
        <i><ActionIcon action="like" platform={id} active /></i>
        <i><ActionIcon action="like" platform="instagram" active /></i>
        <i>{slides ? "👏" : "😮"}</i>
      </span>{count}
      <span>{commentCount} comments · {slides ? "9 reposts" : "12 shares"}</span>
    </div>
    <div className="cc-social-actions">{like}{reply}{slides && repost}{share}</div>
  </>);
}
