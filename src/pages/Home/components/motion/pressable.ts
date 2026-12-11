// Keyboard focus: the site's pink outline, offset past the hard shadow.
export const focusOutline = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-pink";

// Pressable button: the hard shadow collapses as the button sinks.
export const pressable =
  `${focusOutline} clickable group inline-flex w-fit items-center gap-3 border-2 px-6 py-4 font-mono text-xs uppercase tracking-[0.22rem] transition-[transform,box-shadow] duration-100 active:translate-x-[4px] active:translate-y-[4px] active:shadow-none`;
