/** Keeps heart emoji red inside gradient-filled headings. */
export default function Hearted({ text }) {
  return text.split(/(❤️)/).map((part, i) =>
    part === "❤️" ? (
      <span key={i} style={{ color: "#ff3b6b" }}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}
