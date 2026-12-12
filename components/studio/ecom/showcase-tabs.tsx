"use client";

import { useId, type ReactNode } from "react";

export function ShowcaseTabs<Id extends string>({
  label, options, active, onChange, children, className = "", vertical = false,
}: {
  label: string;
  options: readonly { id: Id; label: string; icon?: ReactNode; note?: string }[];
  active: Id;
  onChange: (id: Id) => void;
  children: ReactNode;
  className?: string;
  vertical?: boolean;
}) {
  const id = useId();
  return (
    <div className={`shop-tabset ${className}`}>
      <div className="shop-tablist" aria-label={label} role="tablist" aria-orientation={vertical ? "vertical" : "horizontal"}>
        {options.map((option, index) => (
          <button
            type="button"
            role="tab"
            key={option.id}
            id={`${id}-${option.id}`}
            aria-controls={`${id}-panel-${option.id}`}
            aria-selected={option.id === active}
            tabIndex={option.id === active ? 0 : -1}
            onClick={() => onChange(option.id)}
            onKeyDown={(event) => {
              const nextKey = vertical ? "ArrowDown" : "ArrowRight";
              const prevKey = vertical ? "ArrowUp" : "ArrowLeft";
              const last = options.length - 1;
              const next = event.key === nextKey ? (index + 1) % options.length
                : event.key === prevKey ? (index + last) % options.length
                  : event.key === "Home" ? 0 : event.key === "End" ? last : null;
              if (next === null) return;
              event.preventDefault();
              const target = options[next];
              onChange(target.id);
              document.getElementById(`${id}-${target.id}`)?.focus();
            }}
          >
            {option.icon}
            <span>{option.label}{option.note && <small>{option.note}</small>}</span>
          </button>
        ))}
      </div>
      {options.map((option) => (
        <div
          key={option.id}
          id={`${id}-panel-${option.id}`}
          role="tabpanel"
          className="shop-tabpanel"
          aria-labelledby={`${id}-${option.id}`}
          hidden={active !== option.id}
          tabIndex={active === option.id ? 0 : undefined}
        >
          {active === option.id && <div className="shop-panel-in">{children}</div>}
        </div>
      ))}
    </div>
  );
}
