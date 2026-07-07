/* Soft rink lighting: two blurred color washes behind the content.
   Purely decorative, so it is hidden from screen readers. */
export function Backlights() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute -left-24 -top-24 h-[36rem] w-[36rem] rounded-full opacity-25 blur-[120px]"
        style={{ background: "var(--amber)" }}
      />
      <div
        className="absolute -bottom-32 right-[-6rem] h-[32rem] w-[32rem] rounded-full opacity-20 blur-[120px]"
        style={{ background: "var(--teal)" }}
      />
    </div>
  );
}
