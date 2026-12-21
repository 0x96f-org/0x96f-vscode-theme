import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

const HEX_COLOR_RE = /^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$/;

const EXPECTED_THEMES = [
  {
    label: "0x96f",
    name: "0x96f Theme",
    path: "./themes/0x96f-theme.json",
    editorBg: "#262427",
    chromeBg: "#1C1B1C",
    activeTabBg: "#252425",
    surfaceBg: "#1E1E1E",
    elevatedBg: "#322E32",
    border: "#151015",
    paneBorder: "#101010",
    activeLineBg: "#333032",
    bracketMatchBg: "#656565",
    selectionBg: "#B5A5B540",
    searchMatchBg: "#C0B5C040",
    indentGuide: "#404040",
    indentGuideActive: "#707070",
  },
  {
    label: "0x96f Lighter",
    name: "0x96f Theme Lighter",
    path: "./themes/0x96f-lighter-theme.json",
    editorBg: "#2E2C2F",
    chromeBg: "#242324",
    activeTabBg: "#2D2C2D",
    surfaceBg: "#262626",
    elevatedBg: "#3A363A",
    border: "#1D181D",
    paneBorder: "#181818",
    activeLineBg: "#3B383A",
    bracketMatchBg: "#6D6D6D",
    selectionBg: "#BDADBD40",
    searchMatchBg: "#C8BDC840",
    indentGuide: "#484848",
    indentGuideActive: "#787878",
  },
  {
    label: "0x96f Darker",
    name: "0x96f Theme Darker",
    path: "./themes/0x96f-darker-theme.json",
    editorBg: "#1E1C1F",
    chromeBg: "#141314",
    activeTabBg: "#1D1C1D",
    surfaceBg: "#161616",
    elevatedBg: "#2A262A",
    border: "#0D080D",
    paneBorder: "#080808",
    activeLineBg: "#2B282A",
    bracketMatchBg: "#5D5D5D",
    selectionBg: "#AD9DAD40",
    searchMatchBg: "#B8ADB840",
    indentGuide: "#383838",
    indentGuideActive: "#686868",
  },
];

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(repoRoot, relPath), "utf8"));
}

/**
 * Matches a single TextMate scope atom against a scope stack entry on dot
 * boundaries, returning the matched segment count (specificity) or 0.
 */
function matchScopeAtom(selectorAtom, scopeName) {
  if (scopeName === selectorAtom) {
    return selectorAtom.split(".").length;
  }
  if (scopeName.startsWith(`${selectorAtom}.`)) {
    return selectorAtom.split(".").length;
  }
  return 0;
}

/**
 * Matches a TextMate selector (optionally space-separated ancestor chain)
 * against a scope stack ordered outermost -> innermost.
 * Returns a tuple [leafIndex, leafSpecificity, ancestorCount, totalSpecificity]
 * or null if it does not match.
 */
function matchSelector(selector, scopeStack) {
  const parts = selector.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return null;

  const targetAtom = parts[parts.length - 1];
  let best = null;

  for (let leafIdx = scopeStack.length - 1; leafIdx >= 0; leafIdx--) {
    const leafSpec = matchScopeAtom(targetAtom, scopeStack[leafIdx]);
    if (leafSpec === 0) continue;

    let totalSpec = leafSpec;
    let stackCursor = leafIdx - 1;
    let partIdx = parts.length - 2;

    while (partIdx >= 0 && stackCursor >= 0) {
      const spec = matchScopeAtom(parts[partIdx], scopeStack[stackCursor]);
      if (spec > 0) {
        totalSpec += spec;
        partIdx--;
      }
      stackCursor--;
    }

    if (partIdx < 0) {
      const candidate = [leafIdx, leafSpec, parts.length - 1, totalSpec];
      if (!best || compareRank(candidate, best) > 0) {
        best = candidate;
      }
    }
  }

  return best;
}

function compareRank(a, b) {
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return a[i] - b[i];
  }
  return 0;
}

/**
 * Resolves effective foreground and fontStyle for a TextMate scope stack
 * following VS Code's specificity and declaration-order tie-breaking.
 */
function resolveTokenStyle(theme, scopeStack) {
  let fg = theme.colors["editor.foreground"];
  let fgRank = [-1, -1, -1, -1, -1];
  let fontStyle = "";
  let fsRank = [-1, -1, -1, -1, -1];

  theme.tokenColors.forEach((rule, ruleIdx) => {
    if (!rule.scope || !rule.settings) return;
    const rawScopes = Array.isArray(rule.scope) ? rule.scope : [rule.scope];
    const selectors = rawScopes.flatMap((s) => s.split(","));

    let bestForRule = null;
    for (const sel of selectors) {
      const m = matchSelector(sel, scopeStack);
      if (m && (!bestForRule || compareRank(m, bestForRule) > 0)) {
        bestForRule = m;
      }
    }
    if (!bestForRule) return;

    const fullRank = [...bestForRule, ruleIdx];
    if (rule.settings.foreground !== undefined && compareRank(fullRank, fgRank) > 0) {
      fg = rule.settings.foreground;
      fgRank = fullRank;
    }
    if (rule.settings.fontStyle !== undefined && compareRank(fullRank, fsRank) > 0) {
      fontStyle = rule.settings.fontStyle;
      fsRank = fullRank;
    }
  });

  return { foreground: fg, fontStyle };
}

test("package.json contributes all three 0x96f theme variants", () => {
  const pkg = readJson("package.json");
  const contributed = pkg.contributes?.themes ?? [];
  assert.equal(contributed.length, EXPECTED_THEMES.length);

  for (const expected of EXPECTED_THEMES) {
    const entry = contributed.find((t) => t.label === expected.label);
    assert.ok(entry, `Missing theme contribution for "${expected.label}"`);
    assert.equal(entry.uiTheme, "vs-dark");
    assert.equal(entry.path, expected.path);
    assert.ok(
      fs.existsSync(path.join(repoRoot, expected.path)),
      `Theme file missing: ${expected.path}`,
    );
  }
});

test("all theme files have valid structure, hex colors, and semanticHighlighting enabled", () => {
  for (const expected of EXPECTED_THEMES) {
    const theme = readJson(expected.path);
    assert.equal(theme.name, expected.name);
    assert.equal(theme.type, "dark");
    assert.equal(theme.semanticHighlighting, true);
    assert.ok(theme.semanticTokenColors && typeof theme.semanticTokenColors === "object");

    for (const [key, value] of Object.entries(theme.colors)) {
      assert.match(value, HEX_COLOR_RE, `${expected.path} colors["${key}"] invalid hex: ${value}`);
    }

    for (const rule of theme.tokenColors) {
      if (rule.settings?.foreground) {
        assert.match(
          rule.settings.foreground,
          HEX_COLOR_RE,
          `${expected.path} tokenColor "${rule.name}" invalid hex: ${rule.settings.foreground}`,
        );
      }
    }

    for (const [key, value] of Object.entries(theme.semanticTokenColors)) {
      const hex = typeof value === "string" ? value : value.foreground;
      if (hex !== undefined) {
        assert.match(
          hex,
          HEX_COLOR_RE,
          `${expected.path} semanticTokenColors["${key}"] invalid hex: ${hex}`,
        );
      }
    }
  }
});

test("all three variants match Zed strict 1:1 UI chrome and variant surface palette", () => {
  for (const expected of EXPECTED_THEMES) {
    const { colors } = readJson(expected.path);

    // Core variant surfaces
    assert.equal(colors["editor.background"], expected.editorBg);
    assert.equal(colors["editorGutter.background"], expected.editorBg);
    assert.equal(colors["terminal.background"], expected.editorBg);
    assert.equal(colors["terminal.ansiBlack"], expected.editorBg);

    // Flat Zed chrome (sidebar uses panel.background, muted foreground, flat section headers)
    assert.equal(colors["sideBar.background"], expected.chromeBg);
    assert.equal(colors["sideBar.foreground"], "#BCBCBC");
    assert.equal(colors["sideBarSectionHeader.background"], expected.chromeBg);
    assert.equal(colors["sideBarSectionHeader.border"], expected.border);
    assert.equal(colors["activityBar.background"], expected.chromeBg);
    assert.equal(colors["activityBar.activeBorder"], "#00000000");
    assert.equal(colors["panel.background"], expected.chromeBg);
    assert.equal(colors["panel.border"], expected.border);
    assert.equal(colors["panelTitle.activeBorder"], "#00000000");
    assert.equal(colors["statusBar.background"], expected.chromeBg);
    assert.equal(colors["statusBar.border"], expected.border);
    assert.equal(colors["statusBarItem.remoteBackground"], expected.chromeBg);
    assert.equal(colors["titleBar.activeBackground"], expected.chromeBg);
    assert.equal(colors["titleBar.border"], expected.border);

    // Tabs & breadcrumbs seamlessly fused with no cyan underline
    assert.equal(colors["editorGroupHeader.tabsBackground"], expected.chromeBg);
    assert.equal(colors["editorGroupHeader.tabsBorder"], expected.border);
    assert.equal(colors["tab.activeBackground"], expected.activeTabBg);
    assert.equal(colors["tab.activeBorder"], expected.activeTabBg);
    assert.equal(colors["tab.activeBorderTop"], "#00000000");
    assert.equal(colors["tab.inactiveBackground"], expected.chromeBg);
    assert.equal(colors["tab.inactiveForeground"], "#BCBCBC");
    assert.equal(colors["breadcrumb.background"], expected.activeTabBg);

    // Borders, focus, neutral buttons, Command Palette
    assert.equal(colors["focusBorder"], expected.border);
    assert.equal(colors["editorGroup.border"], expected.paneBorder);
    assert.equal(colors["input.background"], expected.surfaceBg);
    assert.equal(colors["input.border"], expected.border);
    assert.equal(colors["menu.border"], expected.border);
    assert.equal(colors["editorWidget.border"], expected.border);
    assert.equal(colors["button.background"], expected.elevatedBg);
    assert.equal(colors["button.foreground"], "#FCFCFC");
    assert.equal(colors["quickInput.background"], expected.elevatedBg);

    // Editor highlights, brackets, guides, inlays, ghost text, git decorations
    assert.equal(colors["editor.lineHighlightBackground"], expected.activeLineBg);
    assert.equal(colors["editor.selectionBackground"], expected.selectionBg);
    assert.equal(colors["editor.findMatchBackground"], expected.searchMatchBg);
    assert.equal(colors["editorBracketMatch.background"], expected.bracketMatchBg);
    assert.equal(colors["editorBracketMatch.border"], "#00000000");
    assert.equal(colors["editor.wordHighlightBackground"], "#FEFEF31B");
    assert.equal(colors["editor.wordHighlightStrongBackground"], "#FEFEF31B");
    assert.equal(colors["editorIndentGuide.background1"], expected.indentGuide);
    assert.equal(colors["editorIndentGuide.activeBackground1"], expected.indentGuideActive);
    for (let i = 1; i <= 6; i++) {
      assert.equal(colors[`editorBracketHighlight.foreground${i}`], "#FCFCFC");
    }
    assert.equal(colors["editorInlayHint.foreground"], "#89DEEF");
    assert.equal(colors["editorGhostText.foreground"], "#8B8B8B");
    assert.equal(colors["editorCodeLens.foreground"], "#BCBCBC");
    assert.equal(colors["editorHint.foreground"], "#89DEEF");
    assert.equal(colors["gitDecoration.addedResourceForeground"], "#BCDF59");
    assert.equal(colors["gitDecoration.untrackedResourceForeground"], "#BCDF59");
    assert.equal(colors["gitDecoration.renamedResourceForeground"], "#FFD271");
  }
});

test("TextMate tokenColors match Zed syntax highlighting 1:1", () => {
  const theme = readJson("./themes/0x96f-theme.json");

  const cases = [
    // Comments (no italic) & JSDoc
    [["source.ts", "comment.line.double-slash.ts"], "#757075", ""],
    [["source.ts", "comment.block.documentation.ts"], "#757075", ""],
    [["source.ts", "comment.block.documentation.ts", "storage.type.class.jsdoc"], "#FF8787", ""],
    [
      ["source.ts", "comment.block.documentation.ts", "entity.name.type.instance.jsdoc"],
      "#AEE8F4",
      "",
    ],
    [["source.ts", "comment.block.documentation.ts", "variable.other.jsdoc"], "#FCFCFC", ""],

    // Keywords, control keywords, word operators, constructors
    [["source.ts", "keyword.control.import.ts"], "#FF8787", ""],
    [["source.ts", "keyword.control.flow.ts"], "#FF8787", ""],
    [["source.ts", "storage.type.const.ts"], "#FF8787", ""],
    [["source.ts", "keyword.operator.expression.typeof.ts"], "#FF8787", ""],
    [["source.ts", "keyword.operator.new.ts"], "#FF8787", ""],
    [["source.python", "keyword.operator.logical.python"], "#FF8787", ""],
    [["source.ts", "meta.definition.method.ts", "storage.type.ts"], "#FF8787", ""],
    [["source.js", "variable.function.constructor"], "#FF8787", ""],

    // Operators (including arrow =>)
    [["source.ts", "keyword.operator.assignment.ts"], "#AEE8F4", ""],
    [["source.ts", "keyword.operator.comparison.ts"], "#AEE8F4", ""],
    [["source.ts", "keyword.operator.ternary.ts"], "#AEE8F4", ""],
    [["source.ts", "storage.type.function.arrow.ts"], "#AEE8F4", ""],
    [["source.tsx", "keyword.operator.assignment.tsx"], "#AEE8F4", ""],

    // Punctuation vs special punctuation vs string quotes
    [["source.ts", "punctuation.terminator.statement.ts"], "#FCFCFC", ""],
    [["source.ts", "punctuation.separator.comma.ts"], "#FCFCFC", ""],
    [["source.ts", "punctuation.accessor.ts"], "#FCFCFC", ""],
    [["source.ts", "punctuation.definition.block.ts"], "#FCFCFC", ""],
    [
      ["source.tsx", "meta.tag.attributes.tsx", "keyword.operator.assignment.tsx"],
      "#FCFCFC",
      "",
    ],
    [
      ["source.ts", "string.quoted.single.ts", "punctuation.definition.string.begin.ts"],
      "#FFD271",
      "",
    ],
    [
      [
        "source.ts",
        "string.template.ts",
        "meta.template.expression.ts",
        "punctuation.definition.template-expression.begin.ts",
      ],
      "#FFD271",
      "",
    ],
    [
      [
        "source.ts",
        "string.template.ts",
        "meta.template.expression.ts",
        "variable.other.readwrite.ts",
      ],
      "#FCFCFC",
      "",
    ],
    [["source.ts", "keyword.operator.type.annotation.ts"], "#FFD271", ""],
    [["source.ts", "keyword.operator.type.ts"], "#FFD271", ""],

    // Variables, parameters, const, special vars
    [["source.ts", "variable.other.readwrite.ts"], "#FCFCFC", ""],
    [["source.ts", "variable.parameter.ts"], "#FCFCFC", ""],
    [["source.ts", "variable.other.constant.ts"], "#FCFCFC", ""],
    [["source.ts", "variable.language.this.ts"], "#AEE8F4", ""],
    [["source.python", "variable.parameter.function.language.special.self.python"], "#AEE8F4", ""],

    // Properties, functions, methods (no italic)
    [["source.ts", "variable.other.property.ts"], "#C6E472", ""],
    [["source.ts", "meta.object-literal.key.ts"], "#C6E472", ""],
    [["source.ts", "entity.name.function.ts"], "#C6E472", ""],
    [["source.js", "entity.name.method.js"], "#C6E472", ""],

    // Types, inherited classes, JSX tags & components, attributes (no italic)
    [["source.ts", "entity.name.type.ts"], "#AEE8F4", ""],
    [["source.ts", "entity.other.inherited-class.ts"], "#AEE8F4", ""],
    [["source.tsx", "meta.tag.tsx", "entity.name.tag.tsx"], "#64D2E8", ""],
    [["source.tsx", "meta.tag.tsx", "support.class.component.tsx"], "#64D2E8", ""],
    [["text.html.basic", "entity.other.attribute-name.html"], "#FC9D6F", ""],
    [["source.tsx", "entity.other.attribute-name.tsx"], "#FC9D6F", ""],

    // Booleans, constants, numbers, strings
    [["source.ts", "constant.language.boolean.true.ts"], "#AEE8F4", ""],
    [["source.ts", "constant.language.null.ts"], "#FC9D6F", ""],
    [["source.ts", "constant.language.undefined.ts"], "#FC9D6F", ""],
    [["source.ts", "constant.numeric.decimal.ts"], "#AEA3E6", ""],
    [["source.ts", "string.quoted.single.ts"], "#FFD271", ""],
    [["source.ts", "constant.character.escape.ts"], "#FFD271", ""],
    [["source.ts", "string.regexp.ts"], "#FFD271", ""],

    // CSS (selectors white, properties green, plain values orange, units cyan, hex colors orange)
    [["source.css", "meta.selector.css", "entity.other.attribute-name.class.css"], "#FCFCFC", ""],
    [["source.css", "meta.selector.css", "entity.other.attribute-name.id.css"], "#FCFCFC", ""],
    [
      ["source.css", "meta.selector.css", "entity.other.attribute-name.pseudo-class.css"],
      "#FCFCFC",
      "",
    ],
    [["source.css", "support.type.property-name.css"], "#C6E472", ""],
    [["source.css", "support.constant.property-value.css"], "#FC9D6F", ""],
    [["source.css", "keyword.other.unit.px.css"], "#AEE8F4", ""],
    [["source.css", "constant.other.color.rgb-value.hex.css"], "#FC9D6F", ""],

    // JSON (uniform green at all nesting depths) & YAML keys
    [
      [
        "source.json",
        "meta.structure.dictionary.json",
        "meta.structure.dictionary.value.json",
        "meta.structure.dictionary.json",
        "support.type.property-name.json",
      ],
      "#C6E472",
      "",
    ],
    [["source.json", "punctuation.support.type.property-name.begin.json"], "#C6E472", ""],
    [["source.yaml", "entity.name.tag.yaml"], "#C6E472", ""],

    // Labels & C/C++ preprocessor
    [["source.go", "entity.name.label.go"], "#C6E472", "bold"],
    [
      ["source.c", "meta.preprocessor.include.c", "keyword.control.directive.include.c"],
      "#FCFCFC",
      "",
    ],

    // Markdown
    [
      ["text.html.markdown", "markup.heading.markdown", "entity.name.section.markdown"],
      "#FFD271",
      "bold italic",
    ],
    [["text.html.markdown", "markup.bold.markdown"], "#FF8787", "bold"],
    [["text.html.markdown", "markup.italic.markdown"], "#FC9D6F", "italic"],
    [["text.html.markdown", "markup.inline.raw.string.markdown"], "#C6E472", ""],
    [
      [
        "text.html.markdown",
        "markup.fenced_code.block.markdown",
        "punctuation.definition.markdown",
      ],
      "#FCFCFC",
      "",
    ],
    [["text.html.markdown", "string.other.link.title.markdown"], "#64D2E8", ""],
    [["text.html.markdown", "markup.underline.link.markdown"], "#64D2E8", ""],
    [["text.html.markdown", "punctuation.definition.list.begin.markdown"], "#FFD271", ""],

    // Diff files (conventional green/red/purple)
    [["source.diff", "markup.inserted.diff"], "#C6E472", ""],
    [["source.diff", "markup.deleted.diff"], "#FF7272", ""],
    [["source.diff", "markup.changed.diff"], "#AEA3E6", ""],
  ];

  for (const [scopeStack, expectedFg, expectedStyle] of cases) {
    const resolved = resolveTokenStyle(theme, scopeStack);
    assert.equal(
      resolved.foreground,
      expectedFg,
      `Foreground mismatch for [${scopeStack.join(" > ")}]`,
    );
    assert.equal(
      resolved.fontStyle,
      expectedStyle,
      `fontStyle mismatch for [${scopeStack.join(" > ")}]`,
    );
  }
});

test("semanticTokenColors align with Zed semantic_token_rules and JS/TS const preference", () => {
  const { semanticTokenColors: s } = readJson("./themes/0x96f-theme.json");

  assert.equal(s["variable"], "#FCFCFC");
  assert.equal(s["parameter"], "#FCFCFC");
  assert.equal(s["variable.readonly:javascript"], "#FCFCFC");
  assert.equal(s["variable.readonly:typescript"], "#FCFCFC");
  assert.equal(s["variable.readonly:javascriptreact"], "#FCFCFC");
  assert.equal(s["variable.readonly:typescriptreact"], "#FCFCFC");
  assert.equal(s["variable.readonly:rust"], "#FC9D6F");
  assert.equal(s["variable.readonly:go"], "#FC9D6F");
  assert.equal(s["variable.readonly:python"], "#FC9D6F");
  assert.equal(s["variable.readonly:cpp"], "#FC9D6F");
  assert.equal(s["variable.defaultLibrary.readonly"], "#FC9D6F");
  assert.equal(s["property"], "#C6E472");
  assert.equal(s["function"], "#C6E472");
  assert.equal(s["method"], "#C6E472");
  assert.equal(s["type"], "#AEE8F4");
  assert.equal(s["enumMember"], "#49CAE4");
  assert.equal(s["selfKeyword"], "#AEE8F4");
  assert.equal(s["selfParameter"], "#AEE8F4");
  assert.equal(s["operator"], "#AEE8F4");
  assert.equal(s["keyword"], "#FF8787");
  assert.equal(s["number"], "#AEA3E6");
  assert.equal(s["boolean"], "#AEE8F4");
  assert.deepEqual(s["comment"], { foreground: "#757075", italic: false });
  assert.deepEqual(s["label"], { foreground: "#C6E472", bold: true });
});

test("generated theme files have zero drift from scripts/generate-themes.mjs", async () => {
  const { buildAllThemes } = await import("../scripts/generate-themes.mjs");
  const generated = buildAllThemes();

  for (const { filename, content } of generated) {
    const actual = fs.readFileSync(path.join(repoRoot, "themes", filename), "utf8");
    const expected = `${JSON.stringify(content, null, 2)}\n`;
    assert.equal(actual, expected, `themes/${filename} is out of sync with generator`);
  }
});

test("optional 1:1 palette parity check against Zed theme JSON when ZED_THEME_PATH is set", async (t) => {
  const zedThemePath = process.env.ZED_THEME_PATH;
  if (!zedThemePath) {
    t.skip("Set ZED_THEME_PATH to verify embedded palettes against 0x96f-zed-theme");
    return;
  }

  const { verifyAgainstZedTheme } = await import("../scripts/generate-themes.mjs");
  const mismatches = verifyAgainstZedTheme(zedThemePath);
  assert.deepEqual(mismatches, []);
});
