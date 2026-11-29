// Dependency-free checks for the portfolio. Run with: node --test
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "portfolio-charlie.html"), "utf8");
const tags = (name) => html.match(new RegExp(`<${name}\\b[^>]*>`, "gi")) || [];
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i"));
  return m ? m[1] : null;
};

test("page has one h1 and every main section", () => {
  assert.equal(tags("h1").length, 1, "exactly one <h1>");
  for (const id of ["main", "about", "projects", "skills", "experience", "education", "contact"]) {
    assert.ok(html.includes(`id="${id}"`), `missing section #${id}`);
  }
});

test("every image has alt text and dimensions", () => {
  for (const img of tags("img")) {
    assert.notEqual(attr(img, "alt"), null, `image without alt: ${img}`);
    assert.ok(attr(img, "width") && attr(img, "height"), `image without width/height: ${img}`);
  }
});

test("links that open a new tab use rel=noopener", () => {
  for (const a of tags("a").filter((t) => attr(t, "target") === "_blank")) {
    assert.match(attr(a, "rel") || "", /noopener/, `missing rel=noopener: ${a}`);
  }
});

test("in-page anchors point to existing ids", () => {
  for (const a of tags("a")) {
    const href = attr(a, "href") || "";
    if (href.startsWith("#") && href.length > 1) {
      assert.ok(html.includes(`id="${href.slice(1)}"`), `broken anchor ${href}`);
    }
  }
});

test("local files referenced by the page exist", () => {
  const refs = [...tags("img"), ...tags("link"), ...tags("script"), ...tags("a")]
    .map((t) => attr(t, "src") || attr(t, "href"))
    .filter((u) => u && !/^(https?:|mailto:|#|data:)/.test(u));
  assert.ok(refs.length > 0);
  for (const ref of refs) {
    assert.ok(fs.existsSync(path.join(root, ref)), `missing file: ${ref}`);
  }
});

test("no placeholder text is left in the page", () => {
  const text = html.replace(/<script[\s\S]*?<\/script>/gi, "");
  assert.doesNotMatch(text, /\[(add|paste|your)[^\]]*\]|lorem ipsum|TODO/i);
});

test("index.html sends visitors to the portfolio page", () => {
  const index = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.match(index, /portfolio-charlie\.html/);
});
