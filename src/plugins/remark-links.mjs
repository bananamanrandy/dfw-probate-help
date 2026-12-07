import { visit } from "unist-util-visit";
import { siteBase } from "../../site.config.mjs";

/** Wraps markdown tables so wide tables scroll instead of stretching the page. */
export function rehypeTableScroll() {
  return (tree) => {
    visit(tree, "element", (node, index, parent) => {
      if (node.tagName !== "table" || !parent || index == null) return;
      parent.children[index] = {
        type: "element",
        tagName: "div",
        properties: { className: ["table-scroll"] },
        children: [node],
      };
    });
  };
}

/** Prefixes markdown root paths with the GitHub Pages base. No-op on a custom domain. */
export function remarkLinks() {
  const base = siteBase();
  return (tree) => {
    visit(tree, "link", (node) => {
      if (typeof node.url !== "string") return;
      if (node.url.startsWith("/") && !node.url.startsWith("//")) {
        node.url = `${base}${node.url}`;
      }
    });
  };
}
