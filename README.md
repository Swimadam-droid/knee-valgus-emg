# Knee Valgus · EMG + OpenCap — project website

All the words on the site live in the **`content`** folder, one file per page. You never need to touch `index.html` or anything in `assets`.

| File | What it is |
| --- | --- |
| `content/site.md` | Site name, hero title, authors, footer, and the list of pages in the nav |
| `content/home.md` | Home page sections |
| `content/background.md`, `methods.md`, … | One file per page |
| `images/` | Every figure and photo |

---

## 1. Put the site online (one time, ~5 min)

1. Create a new **public** repo on GitHub (e.g. `knee-valgus-site`). Don't add a README.
2. On the empty repo page, click **uploading an existing file**. Drag in **everything inside** this folder (`index.html`, `.nojekyll`, `README.md`, and the `assets`, `content`, `images` folders). Click **Commit changes**.
   - If `.nojekyll` doesn't show up after the drag (Macs hide dot-files), create it with **Add file → Create new file**, name it `.nojekyll`, leave it empty, then commit.
3. Go to **Settings → Pages**. Under *Build and deployment*, set Source to **Deploy from a branch**, Branch to **main** and **/(root)**, then click **Save**.
4. After about a minute your site is live at `https://YOUR-USERNAME.github.io/REPO-NAME/` (the link shows at the top of the Pages settings).
5. Turn on the **Edit this page** buttons: open `content/site.md`, click the ✏️ pencil, fill in `repo: YOUR-USERNAME/REPO-NAME`, and commit.

**Add your teammates:** Settings → Collaborators → Add people. Once they accept, they can edit too.

---

## 2. Edit text

Click **✎ Edit this page** at the bottom of any page (or open the file in `content/` on GitHub and click the ✏️ pencil). Change the text, then click **Commit changes**. The site updates in about a minute. Refresh to see it.

The format is Markdown:

```
## Section heading          ← big heading; also appears in "On this page"
### Subheading
A normal paragraph is just text.

- A bullet
  - A sub-bullet (two spaces before the dash)

> A highlighted callout box

**bold**, *italic*, [link text](https://example.com)
```

Page title and subtitle are at the top of each page file, between the `---` lines:

```
---
title: Methods
subtitle: A MyoWare EMG sensor and two iPhones, synced by an LED blink.
---
```

The home page's big title, authors and summary are in `content/site.md`.

---

## 3. Add a figure

1. Open the `images` folder on GitHub → **Add file → Upload files** → drag in your image (PNG or JPG; a short name with no spaces is easiest, e.g. `emg-env-output.png`) → **Commit changes**.
2. Open the page you want it on, click ✏️, and add this line where it should appear:

```
![Caption shown under the figure](images/emg-env-output.png)
```

The text in the brackets becomes the caption.

**Side-by-side images:** put the image lines directly under each other with no blank line between them, and they'll show as a row:

```
![Jump 1, without band](images/jump-1.jpg)
![Band 1, with band](images/band-1.jpg)
```

**Remove a figure:** delete its line.

---

## 4. Add a page (e.g. Future Work)

1. In the `content` folder: **Add file → Create new file**, name it `future-work.md`, and start it like this:

```
---
title: Future Work
subtitle: Where we'd take this next.
---

## First section

Write here.
```

2. Commit, then open `content/site.md` and add a line under `pages:` where you want it in the nav:

```
Future Work = future-work
```

Reorder the lines under `pages:` to reorder the nav. Delete a line to hide a page.

---

## 5. Tables and the LESS chart

Tables are written like this (the `---:` right-aligns numbers):

```
| Trial | LESS score |
| --- | ---: |
| Jump 1 | 9 |
```

On the Results page, the line `[[less-chart]]` draws the two averages and the bar chart from the table in the same section. Rows with "Band" in the name count as banded. Edit the table and the chart and averages update by themselves.

---

## Working on it together

- Two people editing **different files** at once is fine.
- If two people edit the **same file** at the same moment, GitHub will ask the second person to resolve the conflict. Easiest fix: copy your text, reload the file, and paste your change in again.
- Opening `index.html` by double-clicking it on your computer won't work (browsers block it). Always use the github.io link.
