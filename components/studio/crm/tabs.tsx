"use client";

import { useId, type ReactNode } from "react";

type Option<Id extends string> = { id: Id; label: string; tone?: string };

export function CrmTabs<Id extends string>({
  label,
  options,
  active,
  onChange,
  children,
  className,
  tabListClass,
  tabClass,
  panelClass,
  orientation = "horizontal",
}: {
  label: string;
  options: readonly Option<Id>[];
  active: Id;
  onChange: (id: Id) => void;
  children: ReactNode;
  className?: string;
  tabListClass?: string;
  tabClass?: string;
  panelClass?: string;
  orientation?: "horizontal" | "vertical";
}) {
  const base = useId();

  return (
    <div className={className}>
      <div className={tabListClass} role="tablist" aria-label={label} aria-orientation={orientation}>
        {options.map((option, index) => {
          const selected = option.id === active;
          return (
            <button
              key={option.id}
              type="button"
              role="tab"
              id={`${base}-${option.id}`}
              className={tabClass}
              data-tone={option.tone}
              data-tab={option.id}
              aria-selected={selected}
              aria-controls={`${base}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(option.id)}
              onKeyDown={(event) => {
                const last = options.length - 1;
                const next = event.key === "ArrowRight" || event.key === "ArrowDown" ? (index + 1) % options.length
                  : event.key === "ArrowLeft" || event.key === "ArrowUp" ? (index + last) % options.length
                    : event.key === "Home" ? 0
                      : event.key === "End" ? last
                        : null;
                if (next === null) return;
                event.preventDefault();
                const target = options[next];
                onChange(target.id);
                document.getElementById(`${base}-${target.id}`)?.focus();
              }}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-${active}`} tabIndex={0} className={panelClass}>
        {children}
      </div>
    </div>
  );
}
