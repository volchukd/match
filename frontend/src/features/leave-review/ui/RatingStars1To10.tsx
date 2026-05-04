"use client";

import { useId, type KeyboardEvent } from "react";

export const RATING_MIN = 1;
export const RATING_MAX = 10;

/** HSL hue from red (~0deg) toward yellow (~55deg) for star index 1..10. */
function starHue(starIndex: number): number {
  const t = (starIndex - RATING_MIN) / (RATING_MAX - RATING_MIN);
  return 0 + t * 55;
}

function starColor(starIndex: number): string {
  return `hsl(${starHue(starIndex).toFixed(1)} 88% 48%)`;
}

function starMutedColor(starIndex: number): string {
  return `hsl(${starHue(starIndex).toFixed(1)} 45% 70% / 0.45)`;
}

function StarSvg({ filled }: { filled: boolean }) {
  return (
    <svg
      className="pointer-events-none size-6 shrink-0 sm:size-7"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={filled ? 0 : 1.5}
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 2.5l2.9 6.4 7.1.7-5.3 4.6 1.6 6.9L12 17.9l-6.3 3.2 1.6-6.9L2 9.6l7.1-.7L12 2.5z" />
    </svg>
  );
}

type SingleStarProps = {
  n: number;
  groupName: string;
  value: number;
  disabled: boolean;
  onChange: (v: number) => void;
};

function SingleStar({ n, groupName, value, disabled, onChange }: SingleStarProps) {
  const selected = n === value;
  const inRange = n <= value;
  const color = inRange ? starColor(n) : starMutedColor(n);

  function focusStar(starIndex: number) {
    if (typeof document === "undefined") return;
    document.getElementById(`${groupName}-star-${starIndex}`)?.focus();
  }

  function onStarKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    if (disabled) return;
    const k = e.key;
    if (k === "ArrowRight" || k === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(RATING_MAX, n + 1);
      onChange(next);
      queueMicrotask(() => {
        focusStar(next);
      });
    } else if (k === "ArrowLeft" || k === "ArrowDown") {
      e.preventDefault();
      const prev = Math.max(RATING_MIN, n - 1);
      onChange(prev);
      queueMicrotask(() => {
        focusStar(prev);
      });
    } else if (k === "Home") {
      e.preventDefault();
      onChange(RATING_MIN);
      queueMicrotask(() => focusStar(RATING_MIN));
    } else if (k === "End") {
      e.preventDefault();
      onChange(RATING_MAX);
      queueMicrotask(() => focusStar(RATING_MAX));
    }
  }

  return (
    <button
      id={`${groupName}-star-${n}`}
      type="button"
      role="radio"
      name={groupName}
      aria-checked={selected}
      tabIndex={selected ? 0 : -1}
      disabled={disabled}
      className="shrink-0 rounded-md p-px transition-[opacity,transform] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base enabled:cursor-pointer enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 sm:p-0.5"
      style={{ color }}
      onClick={() => {
        if (!disabled) onChange(n);
      }}
      onKeyDown={onStarKeyDown}
    >
      <StarSvg filled={inRange} />
    </button>
  );
}

type RatingStars1To10Props = {
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
  labelledBy?: string;
};

export default function RatingStars1To10({
  value,
  onChange,
  disabled = false,
  labelledBy,
}: RatingStars1To10Props) {
  const baseId = useId();
  const groupName = `${baseId}-rating`;

  return (
    <div
      role="radiogroup"
      aria-labelledby={labelledBy}
      className="flex flex-nowrap items-center gap-px sm:gap-0.5"
    >
      {Array.from({ length: RATING_MAX }, (_, i) => {
        const n = i + 1;
        return (
          <SingleStar
            key={n}
            n={n}
            groupName={groupName}
            value={value}
            disabled={disabled}
            onChange={onChange}
          />
        );
      })}
    </div>
  );
}
