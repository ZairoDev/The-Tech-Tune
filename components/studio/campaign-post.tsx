import Image from "next/image";
import { useId } from "react";
import { ArrowUpRight, Bookmark, CalendarDays, Clapperboard, Heart, MessageCircle, Music2, Play, Repeat2 } from "lucide-react";
import type { Post } from "./content-creation-content";

export function PlatformLogo({ id }: { id: Post["id"] }) {
  return <Image className="cc-logo" src={`/images/cc/logos/${id}.svg`} width={24} height={24} alt="" unoptimized />;
}

export function CampaignPost({ post, featured = false, onOpen }: { post: Post; featured?: boolean; onOpen: () => void }) {
  const descriptionId = useId();
  const sizes = featured ? "(max-width: 760px) 82vw, 55vw" : "(max-width: 490px) 85vw, (max-width: 760px) 44vw, 28vw";
  const { id, account, caption } = post;
  const photo = (
    <span className="cc-post-photo">
      <Image src={`/images/cc/${post.asset}-4k.webp`} fill alt={post.alt} sizes={sizes} />
      {id === "youtube" && <span className="cc-post-play"><Play fill="currentColor" size={22} /></span>}
      {(id === "instagram" || id === "tiktok") && (
        <>
          <span className="cc-video-mode">{id === "instagram" ? <Clapperboard size={16} /> : <Music2 size={16} />}{id === "instagram" ? "Reel" : "Short video"}</span>
          <span className="cc-video-copy"><small>{account}</small><strong>{caption}</strong></span>
          <span className="cc-video-length">{post.duration}</span>
        </>
      )}
    </span>
  );

  return (
    <button type="button" className={`cc-preview cc-post cc-post-${id}${featured ? " cc-post-featured" : ""}`} onClick={onOpen}
      aria-label={`View the ${post.platform} creative brief for ${post.title}`} aria-describedby={descriptionId}>
      <span id={descriptionId} className="studio-sr">{post.alt}</span>
      <span className="cc-post-content" aria-hidden="true">
        {(id === "x" || id === "facebook" || id === "linkedin") && (
          <span className="cc-post-header">
            <PlatformLogo id={id} />
            <span><strong>{account}</strong><small>{id === "x" ? post.handle : id === "facebook" ? "Community event" : "Document post"}</small></span>
          </span>
        )}
        {(id === "x" || id === "facebook") && <span className="cc-post-caption">{caption}</span>}
        {photo}
        {id === "x" && <span className="cc-post-meta"><MessageCircle size={16} /> Reply <Repeat2 size={16} /> Repost <Bookmark size={16} /></span>}
        {id === "facebook" && <span className="cc-post-meta"><CalendarDays size={17} /> {post.title}</span>}
        {id === "linkedin" && <span className="cc-post-meta"><span>{caption}</span><small>1 / {post.slideCount}</small></span>}
        {id === "pinterest" && <span className="cc-post-meta"><span>{caption}</span><Bookmark size={17} /></span>}
        {id === "instagram" && <span className="cc-post-meta"><Heart size={16} /><MessageCircle size={16} /><Bookmark size={16} /></span>}
      </span>
      <span className="cc-preview-action" aria-hidden="true">View concept <ArrowUpRight size={16} /></span>
    </button>
  );
}
