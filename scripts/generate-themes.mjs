import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const themesDir = path.join(repoRoot, "themes");

const TRANSPARENT = "#00000000";

// Zed falls back to sand().dark_alpha[3] when document_highlight read/write are null.
const ZED_DOCUMENT_HIGHLIGHT_FALLBACK = "#FEFEF31B";

// Shared accent, text, status, terminal ANSI, and syntax tokens identical across all three Zed variants.
export const SHARED = {
  text: "#FCFCFC",
  textMuted: "#BCBCBC",
  textPlaceholder: "#A6A6A5",
  textDisabled: "#8B8B8B",
  textAccent: "#49CAE4",
  icon: "#FCFCFC",
  iconMuted: "#A6A6A5",
  iconDisabled: "#8B8B8B",
  iconPlaceholder: "#A6A6A5",
  iconAccent: "#FCFCFC",
  editorForeground: "#FCFCFC",
  editorLineNumber: "#A6A6A5",
  editorActiveLineNumber: "#FCFCFC",
  linkTextHover: "#49CAE4",
  cursor: "#FFBD3E",

  // Status & VCS colors
  conflict: "#FF7272",
  created: "#BCDF59",
  createdBackground: "#BCDF5933",
  createdLineBackground: "#BCDF591F",
  deleted: "#FF7272",
  deletedBackground: "#FF727233",
  deletedLineBackground: "#FF72721F",
  error: "#FF7272",
  hidden: "#4C4C4C",
  hint: "#89DEEF",
  hintBorder: "#51CDE7",
  ignored: "#807580",
  info: "#49CAE4",
  modified: "#49CAE4",
  predictive: "#8B8B8B",
  renamed: "#FFD271",
  success: "#C6E472",
  unreachable: "#4C4C4C",
  warning: "#FC9D6F",

  // Terminal ANSI palette (black/dimBlack come from each variant's editor background)
  terminalForeground: "#FCFCFC",
  terminalBrightForeground: "#FFFFFF",
  terminalDimForeground: "#FCFCFC",
  ansiBrightBlack: "#545452",
  ansiRed: "#FF7272",
  ansiBrightRed: "#FF8787",
  ansiGreen: "#BCDF59",
  ansiBrightGreen: "#C6E472",
  ansiYellow: "#FFCA58",
  ansiBrightYellow: "#FFD271",
  ansiBlue: "#49CAE4",
  ansiBrightBlue: "#64D2E8",
  ansiMagenta: "#A093E2",
  ansiBrightMagenta: "#AEA3E6",
  ansiCyan: "#AEE8F4",
  ansiBrightCyan: "#BAEBF6",
  ansiWhite: "#FCFCFC",
  ansiBrightWhite: "#FFFFFF",

  // Syntax tokens matching 0x96f-zed-theme/themes/0x96f-theme.json verbatim
  syntax: {
    attribute: "#FC9D6F",
    boolean: "#AEE8F4",
    comment: "#757075",
    commentDoc: "#757075",
    constant: "#FC9D6F",
    constructor: "#FF8787",
    emphasis: "#FC9D6F",
    emphasisStrong: "#FF8787",
    function: "#C6E472",
    keyword: "#FF8787",
    linkText: "#64D2E8",
    linkUri: "#64D2E8",
    number: "#AEA3E6",
    operator: "#AEE8F4",
    property: "#C6E472",
    punctuation: "#FCFCFC",
    punctuationBracket: "#FCFCFC",
    punctuationDelimiter: "#FCFCFC",
    punctuationListMarker: "#FFD271",
    punctuationSpecial: "#FFD271",
    string: "#FFD271",
    stringEscape: "#FFD271",
    stringRegex: "#FFD271",
    stringSpecial: "#FC9D6F",
    stringSpecialSymbol: "#FC9D6F",
    tag: "#64D2E8",
    textLiteral: "#C6E472",
    type: "#AEE8F4",
    variable: "#FCFCFC",
    variableSpecial: "#AEE8F4",
    embedded: "#FCFCFC",
    enum: "#AEE8F4",
    hint: "#89DEEF",
    label: "#C6E472",
    predictive: "#757075",
    preproc: "#FCFCFC",
    primary: "#FCFCFC",
    title: "#FFD271",
    variant: "#49CAE4",
  },
};

export const VARIANTS = [
  {
    name: "0x96f Theme",
    filename: "0x96f-theme.json",
    border: "#151015",
    paneBorder: "#101010",
    elevatedSurface: "#322E32",
    surface: "#1E1E1E",
    background: "#262427",
    chrome: "#1C1B1C",
    activeTab: "#252425",
    elementHover: "#454045",
    elementSelected: "#353035",
    dropTarget: "#383438DD",
    ghostBackground: "#252025",
    ghostHover: "#555055",
    ghostDisabled: "#757075",
    searchMatchBase: "#C0B5C0",
    panelFocusedBorder: "#909090",
    panelIndentGuide: "#373737",
    panelIndentGuideActive: "#707070",
    scrollbarThumbBase: "#686368",
    scrollbarBorder: "#555555",
    subheaderBackground: "#484447",
    activeLineBackground: "#333032",
    highlightedLineBackground: "#484447",
    invisible: "#858085",
    wrapGuide: "#505050",
    activeWrapGuide: "#707070",
    bracketMatchBackground: "#656565",
    indentGuide: "#404040",
    indentGuideActive: "#707070",
    playerBackground: "#2C2A2E",
    selectionBase: "#B5A5B5",
  },
  {
    name: "0x96f Theme Lighter",
    filename: "0x96f-lighter-theme.json",
    border: "#1D181D",
    paneBorder: "#181818",
    elevatedSurface: "#3A363A",
    surface: "#262626",
    background: "#2E2C2F",
    chrome: "#242324",
    activeTab: "#2D2C2D",
    elementHover: "#4D484D",
    elementSelected: "#3D383D",
    dropTarget: "#403C40DD",
    ghostBackground: "#2D282D",
    ghostHover: "#5D585D",
    ghostDisabled: "#7D787D",
    searchMatchBase: "#C8BDC8",
    panelFocusedBorder: "#989898",
    panelIndentGuide: "#3F3F3F",
    panelIndentGuideActive: "#787878",
    scrollbarThumbBase: "#706B70",
    scrollbarBorder: "#5D5D5D",
    subheaderBackground: "#504C4F",
    activeLineBackground: "#3B383A",
    highlightedLineBackground: "#504C4F",
    invisible: "#8D888D",
    wrapGuide: "#585858",
    activeWrapGuide: "#787878",
    bracketMatchBackground: "#6D6D6D",
    indentGuide: "#484848",
    indentGuideActive: "#787878",
    playerBackground: "#343236",
    selectionBase: "#BDADBD",
  },
  {
    name: "0x96f Theme Darker",
    filename: "0x96f-darker-theme.json",
    border: "#0D080D",
    paneBorder: "#080808",
    elevatedSurface: "#2A262A",
    surface: "#161616",
    background: "#1E1C1F",
    chrome: "#141314",
    activeTab: "#1D1C1D",
    elementHover: "#3D383D",
    elementSelected: "#2D282D",
    dropTarget: "#302C30DD",
    ghostBackground: "#1D181D",
    ghostHover: "#4D484D",
    ghostDisabled: "#6D686D",
    searchMatchBase: "#B8ADB8",
    panelFocusedBorder: "#888888",
    panelIndentGuide: "#2F2F2F",
    panelIndentGuideActive: "#686868",
    scrollbarThumbBase: "#605B60",
    scrollbarBorder: "#4D4D4D",
    subheaderBackground: "#403C3F",
    activeLineBackground: "#2B282A",
    highlightedLineBackground: "#403C3F",
    invisible: "#7D787D",
    wrapGuide: "#484848",
    activeWrapGuide: "#686868",
    bracketMatchBackground: "#5D5D5D",
    indentGuide: "#383838",
    indentGuideActive: "#686868",
    playerBackground: "#242226",
    selectionBase: "#AD9DAD",
  },
];

function sortObjectKeys(obj) {
  return Object.fromEntries(
    Object.keys(obj)
      .sort()
      .map((key) => [key, obj[key]]),
  );
}

/**
 * Maps a Zed variant palette into VS Code workbench and editor colors
 * following strict Zed 1:1 chrome styling.
 */
export function buildColors(v) {
  const s = SHARED;
  const selection40 = `${v.selectionBase}40`;
  const selection30 = `${v.selectionBase}30`;
  const selection20 = `${v.selectionBase}20`;
  const search40 = `${v.searchMatchBase}40`;
  const search20 = `${v.searchMatchBase}20`;
  const thumbIdle = `${v.scrollbarThumbBase}70`;
  const thumbHover = `${v.scrollbarThumbBase}90`;

  return sortObjectKeys({
    // Activity Bar
    "activityBar.activeBorder": TRANSPARENT,
    "activityBar.background": v.chrome,
    "activityBar.border": v.border,
    "activityBar.foreground": s.icon,
    "activityBar.inactiveForeground": s.iconMuted,
    "activityBarBadge.background": s.textAccent,
    "activityBarBadge.foreground": v.background,
    "activityBarTop.activeBorder": TRANSPARENT,
    "activityBarTop.foreground": s.icon,
    "activityBarTop.inactiveForeground": s.iconMuted,

    // Badges & Progress
    "badge.background": s.textAccent,
    "badge.foreground": v.background,
    "progressBar.background": s.textAccent,

    // Breadcrumbs (matches Zed toolbar.background so it fuses with the active tab)
    "breadcrumb.activeSelectionForeground": s.textAccent,
    "breadcrumb.background": v.activeTab,
    "breadcrumb.focusForeground": s.text,
    "breadcrumb.foreground": s.textMuted,
    "breadcrumbPicker.background": v.elevatedSurface,

    // Buttons (neutral dark Zed styling)
    "button.background": v.elevatedSurface,
    "button.border": v.border,
    "button.foreground": s.text,
    "button.hoverBackground": v.elementHover,
    "button.secondaryBackground": v.ghostBackground,
    "button.secondaryForeground": s.textMuted,
    "button.secondaryHoverBackground": v.elementSelected,

    // Inputs, Checkboxes & Dropdowns
    "checkbox.background": v.surface,
    "checkbox.border": v.border,
    "checkbox.foreground": s.text,
    "dropdown.background": v.elevatedSurface,
    "dropdown.border": v.border,
    "dropdown.foreground": s.text,
    "dropdown.listBackground": v.elevatedSurface,
    "input.background": v.surface,
    "input.border": v.border,
    "input.foreground": s.text,
    "input.placeholderForeground": s.textPlaceholder,
    "inputOption.activeBackground": v.elementSelected,
    "inputOption.activeBorder": v.border,
    "inputOption.activeForeground": s.textAccent,
    "inputOption.hoverBackground": v.elementHover,
    "inputValidation.errorBackground": s.deletedBackground,
    "inputValidation.errorBorder": s.error,
    "inputValidation.infoBackground": "#49CAE433",
    "inputValidation.infoBorder": s.info,
    "inputValidation.warningBackground": "#FC9D6F33",
    "inputValidation.warningBorder": s.warning,

    // Base text, focus & links
    descriptionForeground: s.textMuted,
    errorForeground: s.error,
    focusBorder: v.border,
    foreground: s.text,
    "icon.foreground": s.icon,
    "selection.background": selection40,
    "textLink.activeForeground": s.linkTextHover,
    "textLink.foreground": s.textAccent,
    "widget.shadow": "#00000050",

    // Diff Editor
    "diffEditor.border": v.border,
    "diffEditor.insertedLineBackground": s.createdLineBackground,
    "diffEditor.insertedTextBackground": s.createdBackground,
    "diffEditor.removedLineBackground": s.deletedLineBackground,
    "diffEditor.removedTextBackground": s.deletedBackground,

    // Editor Canvas & Highlights
    "editor.background": v.background,
    "editor.findMatchBackground": search40,
    "editor.findMatchHighlightBackground": search20,
    "editor.foreground": s.editorForeground,
    "editor.hoverHighlightBackground": v.highlightedLineBackground,
    "editor.inactiveSelectionBackground": selection20,
    "editor.lineHighlightBackground": v.activeLineBackground,
    "editor.lineHighlightBorder": TRANSPARENT,
    "editor.rangeHighlightBackground": v.highlightedLineBackground,
    "editor.selectionBackground": selection40,
    "editor.selectionHighlightBackground": selection30,
    "editor.wordHighlightBackground": ZED_DOCUMENT_HIGHLIGHT_FALLBACK,
    "editor.wordHighlightStrongBackground": ZED_DOCUMENT_HIGHLIGHT_FALLBACK,

    // Brackets (all 6 levels white to match Zed punctuation.bracket)
    "editorBracketHighlight.foreground1": s.syntax.punctuationBracket,
    "editorBracketHighlight.foreground2": s.syntax.punctuationBracket,
    "editorBracketHighlight.foreground3": s.syntax.punctuationBracket,
    "editorBracketHighlight.foreground4": s.syntax.punctuationBracket,
    "editorBracketHighlight.foreground5": s.syntax.punctuationBracket,
    "editorBracketHighlight.foreground6": s.syntax.punctuationBracket,
    "editorBracketHighlight.unexpectedBracket.foreground": s.error,
    "editorBracketMatch.background": v.bracketMatchBackground,
    "editorBracketMatch.border": TRANSPARENT,

    // Editor Cursor, Diagnostics, Gutter, Guides, Inlays & Overlays
    "editorCodeLens.foreground": s.textMuted,
    "editorCursor.foreground": s.cursor,
    "editorError.foreground": s.error,
    "editorGhostText.foreground": s.predictive,
    "editorGutter.addedBackground": s.created,
    "editorGutter.background": v.background,
    "editorGutter.deletedBackground": s.deleted,
    "editorGutter.modifiedBackground": s.modified,
    "editorHint.foreground": s.hint,
    "editorIndentGuide.activeBackground": v.indentGuideActive,
    "editorIndentGuide.activeBackground1": v.indentGuideActive,
    "editorIndentGuide.background": v.indentGuide,
    "editorIndentGuide.background1": v.indentGuide,
    "editorInfo.foreground": s.info,
    "editorInlayHint.background": TRANSPARENT,
    "editorInlayHint.foreground": s.syntax.hint,
    "editorInlayHint.parameterBackground": TRANSPARENT,
    "editorInlayHint.parameterForeground": s.syntax.hint,
    "editorInlayHint.typeBackground": TRANSPARENT,
    "editorInlayHint.typeForeground": s.syntax.hint,
    "editorLineNumber.activeForeground": s.editorActiveLineNumber,
    "editorLineNumber.foreground": s.editorLineNumber,
    "editorLink.activeForeground": s.linkTextHover,
    "editorRuler.foreground": v.wrapGuide,
    "editorStickyScroll.background": v.background,
    "editorStickyScroll.border": v.border,
    "editorStickyScrollHover.background": v.activeLineBackground,
    "editorWarning.foreground": s.warning,
    "editorWhitespace.foreground": v.invisible,

    // Editor Groups & Tabs
    "editorGroup.border": v.paneBorder,
    "editorGroup.dropBackground": v.dropTarget,
    "editorGroup.emptyBackground": v.background,
    "editorGroupHeader.noTabsBackground": v.activeTab,
    "editorGroupHeader.tabsBackground": v.chrome,
    "editorGroupHeader.tabsBorder": v.border,
    "tab.activeBackground": v.activeTab,
    // Painting activeBorder with activeTab covers tabsBorder beneath the active tab, matching Zed's borderless active tab bottom.
    "tab.activeBorder": v.activeTab,
    "tab.activeBorderTop": TRANSPARENT,
    "tab.activeForeground": s.text,
    "tab.activeModifiedBorder": s.modified,
    "tab.border": v.border,
    "tab.hoverBackground": v.elementHover,
    "tab.inactiveBackground": v.chrome,
    "tab.inactiveForeground": s.textMuted,
    "tab.inactiveModifiedBorder": s.modified,
    "tab.unfocusedActiveBackground": v.activeTab,
    "tab.unfocusedActiveBorder": v.activeTab,
    "tab.unfocusedActiveForeground": s.textMuted,
    "tab.unfocusedInactiveBackground": v.chrome,
    "tab.unfocusedInactiveForeground": s.textPlaceholder,

    // Editor Widgets, Hover, Suggest & Marker Navigation
    "debugToolBar.background": v.elevatedSurface,
    "editorHoverWidget.background": v.elevatedSurface,
    "editorHoverWidget.border": v.border,
    "editorMarkerNavigation.background": v.elevatedSurface,
    "editorSuggestWidget.background": v.elevatedSurface,
    "editorSuggestWidget.border": v.border,
    "editorSuggestWidget.foreground": s.text,
    "editorSuggestWidget.highlightForeground": s.textAccent,
    "editorSuggestWidget.selectedBackground": v.elementHover,
    "editorWidget.background": v.elevatedSurface,
    "editorWidget.border": v.border,

    // Overview Ruler & Minimap
    "editorOverviewRuler.addedForeground": s.created,
    "editorOverviewRuler.border": v.scrollbarBorder,
    "editorOverviewRuler.deletedForeground": s.deleted,
    "editorOverviewRuler.errorForeground": s.error,
    "editorOverviewRuler.findMatchForeground": search40,
    "editorOverviewRuler.infoForeground": s.info,
    "editorOverviewRuler.modifiedForeground": s.modified,
    "editorOverviewRuler.warningForeground": s.warning,
    "minimap.background": v.background,
    "minimapSlider.activeBackground": thumbHover,
    "minimapSlider.background": thumbIdle,
    "minimapSlider.hoverBackground": thumbHover,

    // Git Explorer Decorations (added & untracked both map to Zed Color::Created)
    "gitDecoration.addedResourceForeground": s.created,
    "gitDecoration.conflictingResourceForeground": s.conflict,
    "gitDecoration.deletedResourceForeground": s.deleted,
    "gitDecoration.ignoredResourceForeground": s.ignored,
    "gitDecoration.modifiedResourceForeground": s.modified,
    "gitDecoration.renamedResourceForeground": s.renamed,
    "gitDecoration.stageDeletedResourceForeground": s.deleted,
    "gitDecoration.stageModifiedResourceForeground": s.modified,
    "gitDecoration.submoduleResourceForeground": s.textAccent,
    "gitDecoration.untrackedResourceForeground": s.created,

    // Lists, Trees & Command Palette
    "keybindingLabel.background": v.chrome,
    "keybindingLabel.border": v.border,
    "keybindingLabel.bottomBorder": v.border,
    "keybindingLabel.foreground": s.textMuted,
    "list.activeSelectionBackground": v.elementSelected,
    "list.activeSelectionForeground": s.text,
    "list.deemphasizedForeground": s.textDisabled,
    "list.dropBackground": v.dropTarget,
    "list.errorForeground": s.error,
    "list.focusBackground": v.elementHover,
    "list.focusOutline": v.panelFocusedBorder,
    "list.highlightForeground": s.textAccent,
    "list.hoverBackground": v.elementHover,
    "list.inactiveSelectionBackground": v.elementSelected,
    "list.inactiveSelectionForeground": s.text,
    "list.warningForeground": s.warning,
    "listFilterWidget.background": v.elevatedSurface,
    "listFilterWidget.noMatchesOutline": s.error,
    "listFilterWidget.outline": v.panelFocusedBorder,
    "pickerGroup.border": v.border,
    "pickerGroup.foreground": s.textMuted,
    "quickInput.background": v.elevatedSurface,
    "quickInput.foreground": s.text,
    "quickInputList.focusBackground": v.elementHover,
    "quickInputList.focusForeground": s.text,
    "quickInputList.focusIconForeground": s.icon,
    "quickInputTitle.background": v.elevatedSurface,
    "tree.inactiveIndentGuidesStroke": v.panelIndentGuide,
    "tree.indentGuidesStroke": v.panelIndentGuide,

    // Menus & Notifications
    "menu.background": v.elevatedSurface,
    "menu.border": v.border,
    "menu.foreground": s.text,
    "menu.selectionBackground": v.elementHover,
    "menu.selectionForeground": s.text,
    "menu.separatorBackground": v.border,
    "menubar.selectionBackground": v.elementHover,
    "menubar.selectionForeground": s.text,
    "notificationCenterHeader.background": v.elevatedSurface,
    "notificationCenterHeader.foreground": s.text,
    "notifications.background": v.elevatedSurface,
    "notifications.border": v.border,
    "notifications.foreground": s.text,

    // Panels & Problems
    "panel.background": v.chrome,
    "panel.border": v.border,
    "panelSection.border": v.border,
    "panelSectionHeader.background": v.chrome,
    "panelTitle.activeBorder": TRANSPARENT,
    "panelTitle.activeForeground": s.text,
    "panelTitle.inactiveForeground": s.textMuted,
    "problemsErrorIcon.foreground": s.error,
    "problemsInfoIcon.foreground": s.info,
    "problemsWarningIcon.foreground": s.warning,

    // Peek View
    "peekView.border": v.border,
    "peekViewEditor.background": v.background,
    "peekViewEditor.matchHighlightBackground": search40,
    "peekViewResult.background": v.chrome,
    "peekViewResult.fileForeground": s.text,
    "peekViewResult.lineForeground": s.textMuted,
    "peekViewResult.matchHighlightBackground": search40,
    "peekViewResult.selectionBackground": v.elementHover,
    "peekViewResult.selectionForeground": s.text,
    "peekViewTitle.background": v.elevatedSurface,
    "peekViewTitleDescription.foreground": s.textMuted,
    "peekViewTitleLabel.foreground": s.text,

    // Scrollbars
    "scrollbar.shadow": "#00000050",
    "scrollbarSlider.activeBackground": thumbHover,
    "scrollbarSlider.background": thumbIdle,
    "scrollbarSlider.hoverBackground": thumbHover,

    // Settings
    "settings.headerForeground": s.text,
    "settings.modifiedItemIndicator": s.textAccent,

    // Sidebar (Zed project_panel uses panel.background and muted text for unselected entries)
    "sideBar.background": v.chrome,
    "sideBar.border": v.border,
    "sideBar.foreground": s.textMuted,
    "sideBarSectionHeader.background": v.chrome,
    "sideBarSectionHeader.border": v.border,
    "sideBarSectionHeader.foreground": s.text,
    "sideBarStickyScroll.background": v.chrome,
    "sideBarStickyScroll.border": v.border,
    "sideBarTitle.foreground": s.text,

    // Status Bar
    "statusBar.background": v.chrome,
    "statusBar.border": v.border,
    "statusBar.debuggingBackground": s.warning,
    "statusBar.debuggingForeground": v.background,
    "statusBar.foreground": s.text,
    "statusBar.noFolderBackground": v.chrome,
    "statusBarItem.activeBackground": v.elementHover,
    "statusBarItem.errorBackground": TRANSPARENT,
    "statusBarItem.errorForeground": s.error,
    "statusBarItem.hoverBackground": v.elementHover,
    "statusBarItem.remoteBackground": v.chrome,
    "statusBarItem.remoteForeground": s.text,
    "statusBarItem.warningBackground": TRANSPARENT,
    "statusBarItem.warningForeground": s.warning,

    // Terminal
    "terminal.ansiBlack": v.background,
    "terminal.ansiBlue": s.ansiBlue,
    "terminal.ansiBrightBlack": s.ansiBrightBlack,
    "terminal.ansiBrightBlue": s.ansiBrightBlue,
    "terminal.ansiBrightCyan": s.ansiBrightCyan,
    "terminal.ansiBrightGreen": s.ansiBrightGreen,
    "terminal.ansiBrightMagenta": s.ansiBrightMagenta,
    "terminal.ansiBrightRed": s.ansiBrightRed,
    "terminal.ansiBrightWhite": s.ansiBrightWhite,
    "terminal.ansiBrightYellow": s.ansiBrightYellow,
    "terminal.ansiCyan": s.ansiCyan,
    "terminal.ansiGreen": s.ansiGreen,
    "terminal.ansiMagenta": s.ansiMagenta,
    "terminal.ansiRed": s.ansiRed,
    "terminal.ansiWhite": s.ansiWhite,
    "terminal.ansiYellow": s.ansiYellow,
    "terminal.background": v.background,
    "terminal.border": v.border,
    "terminal.foreground": s.terminalForeground,
    "terminal.selectionBackground": selection40,
    "terminalCursor.background": v.background,
    "terminalCursor.foreground": s.cursor,

    // Title Bar
    "titleBar.activeBackground": v.chrome,
    "titleBar.activeForeground": s.text,
    "titleBar.border": v.border,
    "titleBar.inactiveBackground": v.chrome,
    "titleBar.inactiveForeground": s.textMuted,
  });
}

/**
 * Maps LSP semantic tokens using Zed's default_semantic_token_rules.json and
 * language-specific rules while keeping JS/TS `const` variables white.
 */
export function buildSemanticTokenColors(syn) {
  return {
    // Types & namespaces
    namespace: syn.type,
    type: syn.type,
    class: syn.type,
    enum: syn.enum,
    interface: syn.type,
    struct: syn.type,
    typeParameter: syn.type,
    event: syn.type,
    builtinType: syn.type,
    typeAlias: syn.type,
    union: syn.type,
    selfTypeKeyword: syn.type,

    // Enum members / variants
    enumMember: syn.variant,

    // Variables, parameters & constants
    variable: syn.variable,
    parameter: syn.variable,
    "variable.defaultLibrary": syn.variable,
    "variable.defaultLibrary.readonly": syn.constant,
    "variable.readonly:javascript": syn.variable,
    "variable.readonly:typescript": syn.variable,
    "variable.readonly:javascriptreact": syn.variable,
    "variable.readonly:typescriptreact": syn.variable,
    "variable.readonly:rust": syn.constant,
    "variable.readonly:go": syn.constant,
    "variable.readonly:python": syn.constant,
    "variable.readonly:c": syn.constant,
    "variable.readonly:cpp": syn.constant,
    const: syn.constant,
    constParameter: syn.constant,
    static: syn.constant,
    builtinConstant: syn.constant,
    lifetime: syn.primary,

    // Special variables (self/cls)
    selfKeyword: syn.variableSpecial,
    selfParameter: syn.variableSpecial,
    clsParameter: syn.variableSpecial,

    // Properties, functions, macros & decorators
    property: syn.property,
    "property.readonly": syn.property,
    function: syn.function,
    method: syn.function,
    macro: syn.function,
    procMacro: syn.function,
    macroBang: syn.function,
    decorator: syn.function,

    // Attributes (Rust/C++/etc.)
    attribute: syn.attribute,
    builtinAttribute: syn.attribute,
    derive: syn.attribute,
    deriveHelper: syn.attribute,
    toolModule: syn.attribute,

    // Labels (Rust maps label to lifetime -> primary)
    label: { foreground: syn.label, bold: true },
    "label:rust": syn.primary,

    // Core tokens
    comment: { foreground: syn.comment, italic: false },
    "comment.documentation": { foreground: syn.commentDoc, italic: false },
    string: syn.string,
    "string.documentation": syn.string,
    "string.format:go": syn.stringSpecial,
    regexp: syn.stringRegex,
    escapeSequence: syn.stringEscape,
    formatSpecifier: syn.stringSpecial,
    keyword: syn.keyword,
    modifier: syn.keyword,
    number: syn.number,
    boolean: syn.boolean,
    operator: syn.operator,
    arithmetic: syn.operator,
    bitwise: syn.operator,
    comparison: syn.operator,
    logical: syn.operator,
    punctuation: syn.punctuation,
    angle: syn.punctuationBracket,
    attributeBracket: syn.punctuationBracket,
    brace: syn.punctuationBracket,
    bracket: syn.punctuationBracket,
    parenthesis: syn.punctuationBracket,
    colon: syn.punctuationDelimiter,
    comma: syn.punctuationDelimiter,
    dot: syn.punctuationDelimiter,
    semicolon: syn.punctuationDelimiter,
  };
}

/**
 * Maps Zed tree-sitter syntax tokens to ordered TextMate scopes.
 * Rules are ordered from general to specific so specialized scopes win cleanly.
 */
export function buildTokenColors(syn) {
  return [
    {
      name: "Comments",
      scope: ["comment", "punctuation.definition.comment"],
      settings: {
        foreground: syn.comment,
        fontStyle: "",
      },
    },
    {
      name: "JSDoc Keywords",
      scope: [
        "storage.type.class.jsdoc",
        "punctuation.definition.block.tag.jsdoc",
      ],
      settings: {
        foreground: syn.keyword,
        fontStyle: "",
      },
    },
    {
      name: "JSDoc Types",
      scope: ["entity.name.type.instance.jsdoc"],
      settings: {
        foreground: syn.type,
        fontStyle: "",
      },
    },
    {
      name: "JSDoc Variables",
      scope: ["variable.other.jsdoc"],
      settings: {
        foreground: syn.variable,
        fontStyle: "",
      },
    },
    {
      name: "Invalid",
      scope: ["invalid", "invalid.illegal"],
      settings: {
        foreground: SHARED.error,
      },
    },
    {
      name: "Keywords & Storage",
      scope: [
        "keyword",
        "keyword.control",
        "keyword.other",
        "storage.type",
        "storage.modifier",
        "keyword.control.at-rule",
        "keyword.other.important",
        "keyword.other.flag.regexp",
      ],
      settings: {
        foreground: syn.keyword,
      },
    },
    {
      name: "Operators",
      scope: [
        "keyword.operator",
        "keyword.operator.assignment",
        "keyword.operator.arithmetic",
        "keyword.operator.comparison",
        "keyword.operator.logical",
        "keyword.operator.relational",
        "keyword.operator.bitwise",
        "keyword.operator.ternary",
        "keyword.operator.spread",
        "keyword.operator.rest",
        "keyword.operator.increment",
        "keyword.operator.decrement",
        "keyword.operator.channel",
        "keyword.operator.address",
        "keyword.operator.dereference",
        "storage.type.function.arrow",
      ],
      settings: {
        foreground: syn.operator,
      },
    },
    {
      name: "Word Operators (Zed @keyword / @keyword.operator)",
      scope: [
        "keyword.operator.expression",
        "keyword.operator.new",
        "keyword.operator.logical.python",
        "keyword.operator.wordlike",
        "keyword.operator.sizeof",
        "keyword.operator.alignof",
        "keyword.operator.typeid",
        "keyword.operator.typeof",
        "keyword.operator.instanceof",
        "keyword.operator.in",
        "keyword.operator.of",
        "keyword.operator.void",
        "keyword.operator.delete",
        "keyword.operator.as",
        "keyword.operator.is",
        "keyword.operator.satisfies",
      ],
      settings: {
        foreground: syn.keyword,
      },
    },
    {
      name: "Constructors",
      scope: [
        "entity.name.function.constructor",
        "variable.function.constructor",
        "storage.type.class.constructor",
        "meta.definition.method.ts storage.type",
        "meta.definition.method.js storage.type",
        "meta.method.declaration storage.type.ts",
        "meta.method.declaration storage.type.js",
      ],
      settings: {
        foreground: syn.constructor,
      },
    },
    {
      name: "Punctuation",
      scope: [
        "punctuation",
        "punctuation.bracket",
        "punctuation.separator",
        "punctuation.terminator",
        "punctuation.accessor",
        "punctuation.definition.tag",
        "punctuation.definition.tag.begin",
        "punctuation.definition.tag.end",
        "punctuation.definition.block",
        "punctuation.definition.parameters",
        "punctuation.definition.arguments",
        "punctuation.definition.array",
        "punctuation.definition.typeparameters",
        "punctuation.separator.key-value.html",
        "meta.brace",
        "meta.tag.attributes keyword.operator.assignment",
      ],
      settings: {
        foreground: syn.punctuation,
      },
    },
    {
      name: "Special Punctuation",
      scope: [
        "punctuation.definition.template-expression.begin",
        "punctuation.definition.template-expression.end",
        "punctuation.section.embedded.begin",
        "punctuation.section.embedded.end",
        "punctuation.definition.interpolation.begin",
        "punctuation.definition.interpolation.end",
        "punctuation.definition.decorator",
        "punctuation.definition.attribute.rust",
        "punctuation.definition.directive.yaml",
        "keyword.operator.type.annotation",
        "keyword.operator.type.ts",
        "keyword.operator.type.tsx",
        "keyword.operator.optional.ts",
        "keyword.operator.optional.tsx",
      ],
      settings: {
        foreground: syn.punctuationSpecial,
      },
    },
    {
      name: "Variables, Parameters & Embedded Expressions",
      scope: [
        "variable",
        "variable.other",
        "variable.parameter",
        "meta.parameter",
        "string meta.embedded",
        "string meta.template.expression",
      ],
      settings: {
        foreground: syn.variable,
      },
    },
    {
      name: "Special Variables (this, super, self, cls)",
      scope: [
        "variable.language",
        "variable.language.this",
        "variable.language.super",
        "variable.parameter.function.language.special.self.python",
        "variable.parameter.function.language.special.cls.python",
        "variable.language.special.self.rust",
        "variable.other.special.shell",
      ],
      settings: {
        foreground: syn.variableSpecial,
        fontStyle: "",
      },
    },
    {
      name: "Properties, Fields, Object/JSON/YAML/CSS Keys",
      scope: [
        "variable.other.property",
        "variable.other.object.property",
        "variable.object.property",
        "variable.member",
        "variable.other.member",
        "variable.other.field",
        "entity.name.variable.field",
        "meta.object-literal.key",
        "support.type.property-name",
        "punctuation.support.type.property-name.begin.json",
        "punctuation.support.type.property-name.end.json",
        "entity.name.tag.yaml",
      ],
      settings: {
        foreground: syn.property,
      },
    },
    {
      name: "CSS Custom Properties (--var)",
      scope: ["variable.css", "variable.argument.css"],
      settings: {
        foreground: syn.variable,
      },
    },
    {
      name: "Functions, Methods & Macros",
      scope: [
        "entity.name.function",
        "entity.name.method",
        "variable.function",
        "support.function",
        "meta.function-call.generic",
        "entity.name.macro",
        "support.macro",
        "keyword.other.special-method",
        "entity.name.function.decorator.python",
        "punctuation.definition.decorator.python",
      ],
      settings: {
        foreground: syn.function,
        fontStyle: "",
      },
    },
    {
      name: "Types, Classes, Interfaces, Built-in Types & CSS Units",
      scope: [
        "entity.name.type",
        "entity.name.class",
        "entity.name.struct",
        "entity.name.enum",
        "entity.name.interface",
        "entity.name.trait",
        "entity.name.namespace",
        "entity.other.inherited-class",
        "support.type",
        "support.class",
        "storage.type.primitive",
        "storage.type.built-in",
        "storage.type.numeric",
        "storage.type.rust",
        "keyword.type",
        "keyword.other.unit",
        "entity.name.type.anchor.yaml",
        "variable.other.alias.yaml",
      ],
      settings: {
        foreground: syn.type,
      },
    },
    {
      name: "Tags & JSX Components",
      scope: [
        "entity.name.tag",
        "support.class.component",
        "meta.tag.sgml",
      ],
      settings: {
        foreground: syn.tag,
      },
    },
    {
      name: "Attributes",
      scope: [
        "entity.other.attribute-name",
        "meta.attribute.rust",
        "entity.name.function.decorator.builtin.python",
      ],
      settings: {
        foreground: syn.attribute,
        fontStyle: "",
      },
    },
    {
      name: "CSS Selectors (.class, #id, :pseudo match Zed unmapped @selector.*)",
      scope: [
        "entity.other.attribute-name.class.css",
        "entity.other.attribute-name.id.css",
        "entity.other.attribute-name.pseudo-class.css",
        "entity.other.attribute-name.pseudo-element.css",
        "entity.other.attribute-name.class.scss",
        "entity.other.attribute-name.id.scss",
        "entity.other.attribute-name.pseudo-class.scss",
        "entity.other.attribute-name.pseudo-element.scss",
        "entity.other.attribute-name.class.sass",
        "entity.other.attribute-name.id.sass",
        "entity.other.attribute-name.pseudo-class.sass",
        "entity.other.attribute-name.pseudo-element.sass",
        "entity.other.attribute-name.class.less",
        "entity.other.attribute-name.id.less",
        "entity.other.attribute-name.pseudo-class.less",
        "entity.other.attribute-name.pseudo-element.less",
      ],
      settings: {
        foreground: syn.primary,
      },
    },
    {
      name: "Numbers",
      scope: ["constant.numeric"],
      settings: {
        foreground: syn.number,
      },
    },
    {
      name: "Constants & Special Strings",
      scope: [
        "constant",
        "constant.language",
        "support.constant",
        "constant.other.caps",
        "support.constant.property-value.css",
        "constant.other.option",
        "constant.character.entity",
        "constant.other.color",
        "support.constant.color",
        "constant.other.symbol",
        "constant.other.placeholder",
      ],
      settings: {
        foreground: syn.constant,
      },
    },
    {
      name: "Booleans",
      scope: ["constant.language.boolean"],
      settings: {
        foreground: syn.boolean,
      },
    },
    {
      name: "Strings, Escapes & Regular Expressions",
      scope: [
        "string",
        "punctuation.definition.string",
        "string.regexp",
        "constant.character.escape",
      ],
      settings: {
        foreground: syn.string,
      },
    },
    {
      name: "Labels",
      scope: ["entity.name.label", "variable.other.label"],
      settings: {
        foreground: syn.label,
        fontStyle: "bold",
      },
    },
    {
      name: "Preprocessor Directives (C/C++)",
      scope: [
        "keyword.control.directive",
        "punctuation.definition.directive",
      ],
      settings: {
        foreground: syn.preproc,
      },
    },
    {
      name: "Markdown Plain, Quotes & Tables",
      scope: [
        "text.html.markdown",
        "markup.table",
        "markup.quote",
        "punctuation.definition.quote.begin.markdown",
      ],
      settings: {
        foreground: syn.primary,
        fontStyle: "",
      },
    },
    {
      name: "Markdown Headings & Thematic Breaks",
      scope: [
        "markup.heading",
        "markup.heading entity.name",
        "punctuation.definition.heading.markdown",
        "meta.separator.markdown",
      ],
      settings: {
        foreground: syn.title,
        fontStyle: "bold italic",
      },
    },
    {
      name: "Markdown List Markers",
      scope: [
        "punctuation.definition.list.begin.markdown",
        "punctuation.definition.list_item.markdown",
      ],
      settings: {
        foreground: syn.punctuationListMarker,
      },
    },
    {
      name: "Markdown Italic",
      scope: ["markup.italic"],
      settings: {
        foreground: syn.emphasis,
        fontStyle: "italic",
      },
    },
    {
      name: "Markdown Bold",
      scope: ["markup.bold", "markup.bold string"],
      settings: {
        foreground: syn.emphasisStrong,
        fontStyle: "bold",
      },
    },
    {
      name: "Markdown Bold Italic",
      scope: [
        "markup.bold markup.italic",
        "markup.italic markup.bold",
        "markup.bold markup.italic string",
        "markup.italic markup.bold string",
      ],
      settings: {
        foreground: syn.emphasisStrong,
        fontStyle: "bold italic",
      },
    },
    {
      name: "Markdown Inline Code",
      scope: [
        "markup.inline.raw",
        "markup.inline.raw punctuation.definition.raw",
      ],
      settings: {
        foreground: syn.textLiteral,
      },
    },
    {
      name: "Markdown Fenced Code Delimiters & Language",
      scope: [
        "markup.fenced_code.block.markdown punctuation.definition.markdown",
        "fenced_code.block.language.markdown",
        "punctuation.definition.fenced.markdown",
        "variable.language.fenced.markdown",
      ],
      settings: {
        foreground: syn.punctuation,
      },
    },
    {
      name: "Markdown Links",
      scope: [
        "string.other.link.title.markdown",
        "string.other.link.description.markdown",
        "string.other.link.description.title.markdown",
        "markup.underline.link.markdown",
        "markup.underline.link.image.markdown",
        "constant.other.reference.link.markdown",
      ],
      settings: {
        foreground: syn.linkText,
        fontStyle: "",
      },
    },
    {
      name: "Diff Inserted",
      scope: ["markup.inserted"],
      settings: {
        foreground: SHARED.success,
      },
    },
    {
      name: "Diff Deleted",
      scope: ["markup.deleted"],
      settings: {
        foreground: SHARED.deleted,
      },
    },
    {
      name: "Diff Changed",
      scope: ["markup.changed"],
      settings: {
        foreground: SHARED.ansiBrightMagenta,
      },
    },
    {
      name: "Diff Header & Index",
      scope: ["meta.diff.header", "meta.diff.index"],
      settings: {
        foreground: syn.label,
        fontStyle: "bold",
      },
    },
    {
      name: "Diff Hunk Range",
      scope: ["meta.diff.range"],
      settings: {
        foreground: syn.attribute,
      },
    },
  ];
}

export function buildAllThemes() {
  const semanticTokenColors = buildSemanticTokenColors(SHARED.syntax);
  const tokenColors = buildTokenColors(SHARED.syntax);

  return VARIANTS.map((variant) => ({
    filename: variant.filename,
    content: {
      name: variant.name,
      type: "dark",
      semanticHighlighting: true,
      colors: buildColors(variant),
      semanticTokenColors,
      tokenColors,
    },
  }));
}

/**
 * Verifies every embedded variant and syntax token against a Zed 0x96f theme JSON file.
 */
export function verifyAgainstZedTheme(zedThemePath) {
  const zed = JSON.parse(fs.readFileSync(zedThemePath, "utf8"));
  const mismatches = [];

  const check = (label, actual, expected) => {
    if (actual !== expected) {
      mismatches.push(`${label}: local=${JSON.stringify(actual)} vs zed=${JSON.stringify(expected)}`);
    }
  };

  const zedByName = new Map(zed.themes.map((t) => [t.name, t.style]));

  for (const v of VARIANTS) {
    const z = zedByName.get(v.name);
    if (!z) {
      mismatches.push(`Missing variant in Zed theme: ${v.name}`);
      continue;
    }

    const prefix = v.name;
    check(`${prefix}.border`, v.border, z["border"]);
    check(`${prefix}.border.variant`, v.border, z["border.variant"]);
    check(`${prefix}.border.focused`, v.border, z["border.focused"]);
    check(`${prefix}.border.selected`, v.border, z["border.selected"]);
    check(`${prefix}.border.disabled`, v.paneBorder, z["border.disabled"]);
    check(`${prefix}.pane_group.border`, v.paneBorder, z["pane_group.border"]);
    check(`${prefix}.elevated_surface.background`, v.elevatedSurface, z["elevated_surface.background"]);
    check(`${prefix}.surface.background`, v.surface, z["surface.background"]);
    check(`${prefix}.background`, v.background, z["background"]);
    check(`${prefix}.editor.background`, v.background, z["editor.background"]);
    check(`${prefix}.editor.gutter.background`, v.background, z["editor.gutter.background"]);
    check(`${prefix}.terminal.background`, v.background, z["terminal.background"]);
    check(`${prefix}.terminal.ansi.black`, v.background, z["terminal.ansi.black"]);
    check(`${prefix}.panel.background`, v.chrome, z["panel.background"]);
    check(`${prefix}.tab_bar.background`, v.chrome, z["tab_bar.background"]);
    check(`${prefix}.tab.inactive_background`, v.chrome, z["tab.inactive_background"]);
    check(`${prefix}.title_bar.background`, v.chrome, z["title_bar.background"]);
    check(`${prefix}.status_bar.background`, v.chrome, z["status_bar.background"]);
    check(`${prefix}.element.background`, v.chrome, z["element.background"]);
    check(`${prefix}.tab.active_background`, v.activeTab, z["tab.active_background"]);
    check(`${prefix}.toolbar.background`, v.activeTab, z["toolbar.background"]);
    check(`${prefix}.element.hover`, v.elementHover, z["element.hover"]);
    check(`${prefix}.element.active`, v.elementHover, z["element.active"]);
    check(`${prefix}.element.selected`, v.elementSelected, z["element.selected"]);
    check(`${prefix}.drop_target.background`, v.dropTarget, z["drop_target.background"]);
    check(`${prefix}.ghost_element.background`, v.ghostBackground, z["ghost_element.background"]);
    check(`${prefix}.ghost_element.hover`, v.ghostHover, z["ghost_element.hover"]);
    check(`${prefix}.ghost_element.disabled`, v.ghostDisabled, z["ghost_element.disabled"]);
    check(`${prefix}.search.match_background`, `${v.searchMatchBase}40`, z["search.match_background"]);
    check(`${prefix}.panel.focused_border`, v.panelFocusedBorder, z["panel.focused_border"]);
    check(`${prefix}.panel.indent_guide`, v.panelIndentGuide, z["panel.indent_guide"]);
    check(`${prefix}.panel.indent_guide_active`, v.panelIndentGuideActive, z["panel.indent_guide_active"]);
    check(`${prefix}.scrollbar.thumb.background`, `${v.scrollbarThumbBase}70`, z["scrollbar.thumb.background"]);
    check(`${prefix}.scrollbar.thumb.hover_background`, `${v.scrollbarThumbBase}90`, z["scrollbar.thumb.hover_background"]);
    check(`${prefix}.scrollbar.track.border`, v.scrollbarBorder, z["scrollbar.track.border"]);
    check(`${prefix}.editor.subheader.background`, v.subheaderBackground, z["editor.subheader.background"]);
    check(`${prefix}.editor.active_line.background`, v.activeLineBackground, z["editor.active_line.background"]);
    check(`${prefix}.editor.highlighted_line.background`, v.highlightedLineBackground, z["editor.highlighted_line.background"]);
    check(`${prefix}.editor.invisible`, v.invisible, z["editor.invisible"]);
    check(`${prefix}.editor.wrap_guide`, v.wrapGuide, z["editor.wrap_guide"]);
    check(`${prefix}.editor.active_wrap_guide`, v.activeWrapGuide, z["editor.active_wrap_guide"]);
    check(`${prefix}.editor.document_highlight.bracket_background`, v.bracketMatchBackground, z["editor.document_highlight.bracket_background"]);
    check(`${prefix}.editor.document_highlight.read_background`, null, z["editor.document_highlight.read_background"]);
    check(`${prefix}.editor.document_highlight.write_background`, null, z["editor.document_highlight.write_background"]);
    check(`${prefix}.editor.indent_guide`, v.indentGuide, z["editor.indent_guide"]);
    check(`${prefix}.editor.indent_guide_active`, v.indentGuideActive, z["editor.indent_guide_active"]);
    check(`${prefix}.players[0].cursor`, SHARED.cursor, z.players[0].cursor);
    check(`${prefix}.players[0].background`, v.playerBackground, z.players[0].background);
    check(`${prefix}.players[0].selection`, `${v.selectionBase}40`, z.players[0].selection);

    // Shared UI, status, ANSI, and syntax checks
    check(`${prefix}.text`, SHARED.text, z["text"]);
    check(`${prefix}.text.muted`, SHARED.textMuted, z["text.muted"]);
    check(`${prefix}.text.placeholder`, SHARED.textPlaceholder, z["text.placeholder"]);
    check(`${prefix}.text.disabled`, SHARED.textDisabled, z["text.disabled"]);
    check(`${prefix}.text.accent`, SHARED.textAccent, z["text.accent"]);
    check(`${prefix}.created`, SHARED.created, z["created"]);
    check(`${prefix}.created.background`, SHARED.createdBackground, z["created.background"]);
    check(`${prefix}.deleted`, SHARED.deleted, z["deleted"]);
    check(`${prefix}.deleted.background`, SHARED.deletedBackground, z["deleted.background"]);
    check(`${prefix}.modified`, SHARED.modified, z["modified"]);
    check(`${prefix}.renamed`, SHARED.renamed, z["renamed"]);
    check(`${prefix}.conflict`, SHARED.conflict, z["conflict"]);
    check(`${prefix}.ignored`, SHARED.ignored, z["ignored"]);
    check(`${prefix}.error`, SHARED.error, z["error"]);
    check(`${prefix}.warning`, SHARED.warning, z["warning"]);
    check(`${prefix}.info`, SHARED.info, z["info"]);
    check(`${prefix}.hint`, SHARED.hint, z["hint"]);
    check(`${prefix}.predictive`, SHARED.predictive, z["predictive"]);
    check(`${prefix}.success`, SHARED.success, z["success"]);

    const syntaxKeyMap = [
      ["attribute", SHARED.syntax.attribute],
      ["boolean", SHARED.syntax.boolean],
      ["comment", SHARED.syntax.comment],
      ["comment.doc", SHARED.syntax.commentDoc],
      ["constant", SHARED.syntax.constant],
      ["constructor", SHARED.syntax.constructor],
      ["emphasis", SHARED.syntax.emphasis],
      ["emphasis.strong", SHARED.syntax.emphasisStrong],
      ["function", SHARED.syntax.function],
      ["keyword", SHARED.syntax.keyword],
      ["link_text", SHARED.syntax.linkText],
      ["link_uri", SHARED.syntax.linkUri],
      ["number", SHARED.syntax.number],
      ["operator", SHARED.syntax.operator],
      ["property", SHARED.syntax.property],
      ["punctuation", SHARED.syntax.punctuation],
      ["punctuation.bracket", SHARED.syntax.punctuationBracket],
      ["punctuation.delimiter", SHARED.syntax.punctuationDelimiter],
      ["punctuation.list_marker", SHARED.syntax.punctuationListMarker],
      ["punctuation.special", SHARED.syntax.punctuationSpecial],
      ["string", SHARED.syntax.string],
      ["string.escape", SHARED.syntax.stringEscape],
      ["string.regex", SHARED.syntax.stringRegex],
      ["string.special", SHARED.syntax.stringSpecial],
      ["string.special.symbol", SHARED.syntax.stringSpecialSymbol],
      ["tag", SHARED.syntax.tag],
      ["text.literal", SHARED.syntax.textLiteral],
      ["type", SHARED.syntax.type],
      ["variable", SHARED.syntax.variable],
      ["variable.special", SHARED.syntax.variableSpecial],
      ["embedded", SHARED.syntax.embedded],
      ["enum", SHARED.syntax.enum],
      ["hint", SHARED.syntax.hint],
      ["label", SHARED.syntax.label],
      ["predictive", SHARED.syntax.predictive],
      ["preproc", SHARED.syntax.preproc],
      ["primary", SHARED.syntax.primary],
      ["title", SHARED.syntax.title],
      ["variant", SHARED.syntax.variant],
    ];

    for (const [zedKey, localColor] of syntaxKeyMap) {
      check(`${prefix}.syntax.${zedKey}`, localColor, z.syntax?.[zedKey]?.color);
    }
  }

  return mismatches;
}

function main(argv) {
  const checkMode = argv.includes("--check");
  const verifyIdx = argv.indexOf("--verify-zed");
  const verifyZedPath = verifyIdx !== -1 ? argv[verifyIdx + 1] : null;

  if (verifyIdx !== -1 && !verifyZedPath) {
    console.error("Usage: --verify-zed <path-to-zed-theme.json>");
    process.exit(1);
  }

  if (verifyZedPath) {
    const mismatches = verifyAgainstZedTheme(verifyZedPath);
    if (mismatches.length > 0) {
      console.error("Zed theme palette mismatches:\n" + mismatches.join("\n"));
      process.exit(1);
    }
    console.log(`Verified 1:1 palette parity with ${verifyZedPath}`);
    if (!checkMode && argv.length === 2) {
      return;
    }
  }

  const generated = buildAllThemes();

  if (checkMode) {
    let failed = false;
    for (const { filename, content } of generated) {
      const target = path.join(themesDir, filename);
      const expected = `${JSON.stringify(content, null, 2)}\n`;
      const actual = fs.existsSync(target) ? fs.readFileSync(target, "utf8") : null;
      if (actual !== expected) {
        console.error(`Drift detected in themes/${filename}. Run: npm run build:themes`);
        failed = true;
      }
    }
    if (failed) process.exit(1);
    console.log("All generated theme files are up to date.");
    return;
  }

  fs.mkdirSync(themesDir, { recursive: true });
  for (const { filename, content } of generated) {
    const target = path.join(themesDir, filename);
    fs.writeFileSync(target, `${JSON.stringify(content, null, 2)}\n`, "utf8");
    console.log(`Wrote themes/${filename}`);
  }
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  main(process.argv.slice(2));
}
