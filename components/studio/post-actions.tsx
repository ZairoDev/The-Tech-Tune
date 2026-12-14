import { useRef, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import type { Post } from "./content-creation-content";

type Platform = Post["id"];
type Action = "like" | "comment" | "share" | "save" | "repost";

const heart = "M12 21S2 15 2 8.4C2 2.8 9 1.1 12 6c3-4.9 10-3.2 10 2.4C22 15 12 21 12 21Z";
const thumb = "M7 10H3v11h4zm0 0 4-5V2c2.6 0 3.7 1.5 3.3 4.1L14 9h5.2c1.9 0 2.8 1.3 2.3 3.2l-1.8 6.6c-.4 1.4-1.3 2.2-2.8 2.2H11l-4-1.5Z";
const forward = "M13 3 23 12 13 21v-5.2C7.8 15.8 4 17 1.5 21 2 13.4 6.1 9.5 13 8Z";

const shapes: Record<Action, Partial<Record<Platform, string>> & { default: string }> = {
  like: {
    default: heart,
    x: "M12 21.5C9 19.9 1.8 15.3 1.8 8.6 1.8 2.2 9 1 12 6c3-5 10.2-3.8 10.2 2.6 0 6.7-7.2 11.3-10.2 12.9Z",
    tiktok: "M12 22C8 19.5.6 14.3.6 8.5.6 2.3 8 .2 12 5.4c4-5.2 11.4-3.1 11.4 3.1C23.4 14.3 16 19.5 12 22Z",
    facebook: thumb, linkedin: thumb, youtube: thumb,
  },
  comment: {
    default: "M21.8 12a9.8 9.8 0 1 0-5.9 9l6 1-1.7-4.6a9.7 9.7 0 0 0 1.6-5.4Z",
    x: "M10 3h4a8 8 0 0 1 4.4 14.7L11 22v-4h-1a7.5 7.5 0 0 1 0-15Z",
    facebook: "M22 11a10 9 0 1 0-15.6 7.5L6 22l5-2a10 9 0 0 0 11-9Z",
    linkedin: "M3 3h18v14h-6l-5 5v-5H3ZM7 8h10M7 12h7",
    tiktok: "M12 1.5c-6.3 0-11 4-11 9.1 0 4.8 4.1 8.4 9.7 8.9v3.2c0 .6.6.9 1.1.6C18.6 19 23 15.9 23 10.6c0-5.1-4.7-9.1-11-9.1ZM5.6 11a1.3 1.3 0 1 1 2.6 0 1.3 1.3 0 1 1-2.6 0Zm5.1 0a1.3 1.3 0 1 1 2.6 0 1.3 1.3 0 1 1-2.6 0Zm5.1 0a1.3 1.3 0 1 1 2.6 0 1.3 1.3 0 1 1-2.6 0Z",
  },
  share: {
    default: "M12 16V2m-5 5 5-5 5 5M3 14v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6",
    instagram: "M1.5 3.5h21L14 22 9.5 12Z M9.5 12l13-8.5",
    linkedin: "M1 2.5 23 12 1 21.5l2-8 12-1.5-12-1.5Z",
    facebook: forward, youtube: forward,
    tiktok: "M13.3 2.5c0-1 1.1-1.4 1.8-.7l8 8.4c.5.5.5 1.1 0 1.6l-8 8.2c-.7.7-1.8.3-1.8-.7v-4.1C8 15 4.1 17 1.6 21.1c-.3.5-1 .3-1-.3C.6 12.4 5 7.2 13.3 6.5Z",
  },
  save: { default: "M5 2.5h14v19L12 17l-7 4.5Z", youtube: "M2 5h14M2 10h14M2 15h8m7-3v10m-5-5h10" },
  repost: { default: "m1 8 4-4 4 4M5 4v12a3 3 0 0 0 3 3h4m11-3-4 4-4-4m4 4V8a3 3 0 0 0-3-3h-4" },
};

export function ActionIcon({ platform, action, active = false }: { platform: Platform; action: Action; active?: boolean }) {
  const solid = (platform === "tiktok" || (platform === "linkedin" && action === "share") ||
    (active && (action === "like" || action === "save") && !(platform === "youtube" && action === "save")));
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill={solid ? "currentColor" : "none"}
    fillRule="evenodd" stroke={solid ? "none" : "currentColor"} strokeLinecap="round" strokeLinejoin="round">
    <path d={shapes[action][platform] ?? shapes[action].default} />
  </svg>;
}

export function SharePost({ post, featured }: { post: Post; featured: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState("");
  function open() {
    if (!input.current) return;
    const url = new URL(window.location.pathname, window.location.origin);
    url.hash = featured ? 'cc-tab-' + post.id : 'cc-idea-' + post.id;
    input.current.value = url.href;
    setStatus("");
    dialog.current?.showModal();
  }
  async function copy() {
    if (!input.current) return;
    try {
      await navigator.clipboard.writeText(input.current.value);
      setStatus("Copied");
    } catch {
      input.current.select();
      setStatus("Select and copy the link");
    }
  }
  return <>
    <button type="button" className="cc-share" aria-label={`Share ${post.account} preview`} onClick={open}>
      <ActionIcon platform={post.id} action="share" />
      {post.id === "linkedin" ? "Send" : post.id === "facebook" ? "Share" : post.id === "tiktok" ? featured ? "427" : "1,368" : post.id === "instagram" ? "386" : null}
    </button>
    <dialog ref={dialog} className="cc-share-dialog" aria-label={`Share ${post.account} preview`}>
      <div><strong>Share this preview</strong><button type="button" aria-label="Close" onClick={() => dialog.current?.close()}><X /></button></div>
      <div><input ref={input} aria-label="Preview link" readOnly onFocus={event => event.target.select()} />
        <button type="button" aria-label="Copy link" onClick={copy}>{status === "Copied" ? <Check /> : <Copy />}</button>
      </div>
      <span role="status">{status}</span>
    </dialog>
  </>;
}
