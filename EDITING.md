# Editing your portfolio — the plain-English guide

You do not need to be a programmer to change what is on this site. Almost
everything lives in **two files**. This guide tells you exactly where to go for
each kind of change, with examples.

- **All the words** (your name, bio, jobs, projects, skills, links) live in
  `src/content.ts`
- **All the colors and fonts** live in `src/index.css`

Open those files in any text editor (VS Code is free and great). When you save,
the site updates on its own if you have it running (see below).

---

## First: how to run it and see your changes

You only install once:

```bash
npm install
```

Then, any time you want to work on it:

```bash
npm run dev
```

That prints a link like `http://localhost:5173/`. Open it in your browser.
Leave this running while you edit. Every time you save a file, the page
refreshes automatically so you can see the change right away.

To stop it, click the terminal and press **Ctrl + C**.

> Golden rule: when you edit text, keep the quote marks `"` `"` around it, and
> keep the commas `,` between items in a list. If something breaks, it is
> almost always a missing quote or comma. Undo (Ctrl + Z) and try again.

---

## I want to change the words

Open **`src/content.ts`**. It is organized into labeled blocks. Here is what
each one controls.

### `profile` — the top-of-page basics

| You want to change | Edit this line |
| --- | --- |
| The big sentence under your name | `tagline:` |
| Your degree/role line | `role:` |
| Your school | `school:` |
| Email address | `email:` |
| Phone number | `phone:` |
| City | `location:` |
| Your GitHub / LinkedIn links | `links: { github: ..., linkedin: ... }` |

Example — to change the headline sentence, find:

```ts
tagline:
  "I build software that brings people together. ...",
```

and type your own sentence between the quotes.

### `about` — the "Line Up" section

- `body:` is your bio. It is a list of paragraphs. Each paragraph is text in
  quotes, separated by a comma. Add or remove paragraphs freely.
- `stats:` are the four boxes. Each has a big `value` and a small `label`.

### `experience` — your jobs

Each job is a block that looks like this:

```ts
{
  company: "Givelify",
  role: "Backend & LLM Engineering Intern",
  location: "Remote",
  period: "May 2026 – Present",
  current: true,          // true puts the glowing "Now" tag on it
  bullets: [
    "First thing you did.",
    "Second thing you did.",
  ],
},
```

**To add a job:** copy one whole block (from `{` to `},`), paste it above or
below the others, and edit the details. **To remove one:** delete its block.
Set `current: true` on your present role only (delete that line for past jobs).

### `projects` — your projects

Same idea. The one with `featured: true` becomes the big highlighted card
(currently ROLLOUT). Keep `featured: true` on **only one** project. The
featured one also shows a `problem:` and `solution:` line; the others do not
need those.

```ts
{
  name: "Project Name",
  tag: "A short line under the title",
  period: "Month Year – Month Year",   // optional, delete if not needed
  bullets: ["What it does / what you did."],
  stack: ["Tool", "Tool", "Tool"],     // the little chips
},
```

### `skills` — the Toolkit

A list of groups. Each group has a `category` title and an `items` list. Add a
skill by adding `"Its Name"` to the right `items` list. Add a whole new group by
copying one `{ category: ..., items: [...] }` block.

### `leadership` — Off the Clock

A list of `{ org, role, period }` blocks. Copy, paste, edit, or delete.

### `copy` — the small connecting text

The one-line intros above some sections, the closing "That is the lap"
heading, and the footer line all live here.

### `waypoints` — the section names on the line and in the menu

This controls the labels on the moving line and the top navigation
(`Drop In`, `The Line Up`, etc.). You can rename a label here. Do **not** change
the `id` values unless you also update `src/App.tsx`, because the `id` is what
the menu links point to.

---

## I want to change the colors

Open **`src/index.css`**. At the very top is a block called `:root`. Every color
is a name followed by a hex code. Change the hex code to recolor the whole site
in one place.

```css
--asphalt: #14161b;   /* base background (dark) */
--concrete: #1f232b;  /* card / panel background */
--rail: #4a5160;      /* borders + very muted labels */
--amber: #ff9142;     /* PRIMARY accent (buttons, highlights, the line) */
--teal: #2fd9c4;      /* SECONDARY accent */
--chalk: #f2f0ea;     /* main text (near-white) */
--chalk-dim: #a7adb8; /* secondary / paragraph text */
```

- Changing `--amber` recolors the buttons, the active nav item, and most of the
  glowing line. It is the fastest way to change the site's personality.
- To pick a hex code, search "color picker" in Google and copy the `#xxxxxx`
  value.
- **Warning:** keep dark colors dark and light colors light. If you make the
  background light and the text stays light, the text will vanish. Test that
  your text is still readable after any color change.

---

## I want to change the fonts

This is two steps.

1. Go to [fonts.google.com](https://fonts.google.com), pick your fonts, and copy
   the `<link ...>` code they give you. In **`index.html`**, replace the existing
   Google Fonts `<link>` line with yours.
2. In **`src/index.css`** (the `:root` block), update these to match the new font
   names exactly:

   ```css
   --font-display: "Anton", system-ui, sans-serif;      /* big headings + labels */
   --font-body: "Inter", system-ui, sans-serif;          /* paragraphs */
   --font-mono: "JetBrains Mono", ui-monospace, monospace; /* tags + stats */
   ```

---

## I want to tweak the moving line (the signature)

In **`src/index.css`**, in the `:root` block:

- `--track-width` — how thick the line is (try `2px` to `5px`).
- `--track-weave` — how much the line curves side to side. Keep it modest
  (about `8px` to `40px`) so it stays in the left margin and never touches your
  text.

The line's colors come from `--amber` and `--teal`. The glowing dot that rides
the line ("the puck") turns itself off automatically for visitors who have
"reduce motion" turned on in their device settings.

---

## I want to replace the resume

Put your real resume PDF in the **`public`** folder and name it exactly
`resume.pdf`. It will replace the placeholder, and both "Download resume" and
"Resume" buttons will serve it. No code change needed.

(If you want a different filename, change `resumeUrl:` inside the `profile`
block in `src/content.ts` to `/your-file-name.pdf`.)

---

## I want to add a social preview image

When someone shares your link on iMessage, LinkedIn, etc., a preview image can
show. Add an image named `og-image.png` (about 1200×630 pixels) to the
`public` folder. The site already points at it.

---

## I want to reorder or remove a whole section

1. Open **`src/App.tsx`**. In the `<main>` block you will see the sections in
   order (`<DropIn />`, `<LineUp />`, and so on). Move a line up or down to
   reorder, or delete a line to remove that section.
2. Open **`src/content.ts`** and reorder (or remove) the matching entry in the
   `waypoints` list so the menu and the line markers stay in sync.

---

## I want to put it on the internet (deploy)

The fastest path is Vercel:

1. Put this project on GitHub (create a repo, push the code).
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, and click
   "Add New Project."
3. Pick this repository. Vercel detects Vite automatically. Click **Deploy**.
4. You get a live link. After that, every time you push a change to GitHub,
   Vercel updates the site on its own.

To make a production copy on your own computer instead, run `npm run build`.
The finished files land in the `dist` folder.

---

## If something breaks

- The screen is blank or shows an error: you probably deleted a quote, comma, or
  a `}`. Press **Ctrl + Z** to undo until it works again.
- Colors or fonts did not change: make sure you saved the file, and that the
  `npm run dev` terminal is still running.
- Still stuck: the original design brief is saved as `CLAUDE.md` in this folder,
  and the code has comments throughout explaining what each piece does.
