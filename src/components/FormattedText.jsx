import { IS_DEV } from "../utils/helpers.js";

// Turns plain policy text into paragraphs, headings and lists:
//   empty line -> new paragraph,  "## " -> heading,  "- " -> bullet point
// While you run `npm run dev`, gaps like [Add your text] are highlighted.
function withGaps(text) {
  if (!IS_DEV) return text;
  return text.split(/(\[[^\]]+\])/).map((part, i) => (/^\[.+\]$/.test(part) ? <mark key={i}>{part}</mark> : part));
}

export default function FormattedText({ text }) {
  const blocks = [];
  let paragraph = [];
  let list = [];

  const flushParagraph = () => {
    if (paragraph.length) blocks.push(<p key={blocks.length}>{withGaps(paragraph.join(" "))}</p>);
    paragraph = [];
  };
  const flushList = () => {
    if (list.length) {
      blocks.push(
        <ul key={blocks.length}>
          {list.map((item, i) => (
            <li key={i}>{withGaps(item)}</li>
          ))}
        </ul>,
      );
    }
    list = [];
  };

  for (const rawLine of String(text ?? "").split("\n")) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
    } else if (line.startsWith("## ")) {
      flushParagraph();
      flushList();
      blocks.push(<h2 key={blocks.length}>{line.slice(3)}</h2>);
    } else if (line.startsWith("- ")) {
      flushParagraph();
      list.push(line.slice(2));
    } else {
      flushList();
      paragraph.push(line);
    }
  }
  flushParagraph();
  flushList();

  return <div className="formatted-text">{blocks}</div>;
}
