import { parseHTML } from "linkedom";

const sentences = new Intl.Segmenter("en-IN", { granularity: "sentence" });
const linkLabels = new Map([
  ["https://en.wikipedia.org/wiki/X-ray_fluorescence", "X-ray fluorescence (XRF)"],
  ["https://en.wikipedia.org/wiki/Karatmeter", "How a karatmeter measures gold purity"],
]);

function splitParagraph(paragraph) {
  const text = paragraph.textContent;
  if (text.trim().split(/\s+/).length <= 75) return false;

  const nodes = [...paragraph.childNodes];
  const boundaries = [...sentences.segment(text)].slice(1).map(sentence => sentence.index);
  let cursor = 0;

  for (const node of nodes) {
    const end = cursor + node.textContent.length;
    if (node.nodeType === 3) {
      for (const index of boundaries) {
        if (index < cursor || index >= end) continue;
        const preceding = text.slice(0, index).trim().split(/\s+/).length;
        const remaining = text.slice(index).trim().split(/\s+/).length;
        if (preceding < 42 || remaining < 18) continue;

        const next = paragraph.ownerDocument.createElement("p");
        const tail = paragraph.ownerDocument.createTextNode(node.textContent.slice(index - cursor));
        node.textContent = node.textContent.slice(0, index - cursor);
        paragraph.after(next);
        next.append(tail);
        while (node.nextSibling) next.append(node.nextSibling);
        splitParagraph(next);
        return true;
      }
    }
    cursor = end;
  }
  return false;
}

export function formatBlogArticle(html) {
  const { document } = parseHTML(`<html><body>${html}</body></html>`);
  const body = document.body;
  let changed = false;
  for (const anchor of body.querySelectorAll("a[href]")) {
    const href = anchor.getAttribute("href");
    const label = linkLabels.get(href);
    if (label && [href, ""].includes(anchor.textContent.trim())) {
      anchor.textContent = label;
      changed = true;
    }
  }
  for (const table of body.querySelectorAll("table")) {
    const headers = [...table.querySelectorAll("tr:first-child th, tr:first-child td")]
      .map(cell => cell.textContent.replace(/\s+/g, " ").trim());
    const currentRate = headers.some(label =>
      /\b(?:today|today’s|today's|live|current)\b/i.test(label) && /\b(?:rate|price|value)\b/i.test(label)
    );
    if (currentRate && /₹\s*\d/.test(table.textContent)) {
      const note = document.createElement("p");
      const link = document.createElement("a");
      link.setAttribute("href", "/gold-rate");
      link.textContent = "See Aryan Gold Buyers’ published rates for India";
      note.append("Check an up-to-date rate for the market discussed on this page. ", link, " and check when they were last updated.");
      table.replaceWith(note);
      changed = true;
    }
  }
  for (const paragraph of body.querySelectorAll("p")) {
    changed = splitParagraph(paragraph) || changed;
  }
  return changed ? body.innerHTML : html;
}
