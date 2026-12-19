type MarkProps = {
  width?: number | string;
  height?: number | string;
  className?: string;
};

function Mark({ src, width = 24, height = 24, className }: MarkProps & { src: string }) {
  return (
    // Brand marks are official shapes in their real colors. Plain img keeps those fills intact.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className ? `brand-logo ${className}` : "brand-logo"}
      src={src}
      alt=""
      width={width}
      height={height}
      draggable={false}
    />
  );
}

export function OpenAILogo(props: MarkProps) {
  return <Mark {...props} src="/images/web/brands/openai.svg" />;
}

export function ClaudeLogo(props: MarkProps) {
  return <Mark {...props} src="/images/web/brands/claude.svg" />;
}

export function GeminiLogo(props: MarkProps) {
  return <Mark {...props} src="/images/web/brands/gemini.svg" />;
}

export function VercelLogo(props: MarkProps) {
  return <Mark {...props} src="/images/web/brands/vercel.svg" />;
}

export function NextjsLogo(props: MarkProps) {
  return <Mark {...props} src="/images/web/brands/next.svg" />;
}

export function ReactLogo(props: MarkProps) {
  return <Mark {...props} src="/images/web/brands/react.svg" />;
}

export function TypeScriptLogo(props: MarkProps) {
  return <Mark {...props} src="/images/web/brands/typescript.svg" />;
}

export function TailwindLogo(props: MarkProps) {
  return <Mark {...props} src="/images/web/brands/tailwind.svg" />;
}

export function MotionLogo(props: MarkProps) {
  return <Mark {...props} src="/images/web/brands/motion.svg" />;
}

export function SupabaseLogo(props: MarkProps) {
  return <Mark {...props} src="/images/web/brands/supabase.svg" />;
}

export function PostgresLogo(props: MarkProps) {
  return <Mark {...props} src="/images/web/brands/postgres.svg" />;
}

export function SanityLogo(props: MarkProps) {
  return <Mark {...props} src="/images/web/brands/sanity.svg" />;
}

export function NodeLogo(props: MarkProps) {
  return <Mark {...props} src="/images/web/brands/node.svg" />;
}

export function RagSearchLogo(props: MarkProps) {
  return <Mark {...props} src="/images/web/brands/milvus.svg" />;
}

export function LangChainLogo(props: MarkProps) {
  return <Mark {...props} src="/images/web/brands/langchain.svg" />;
}
