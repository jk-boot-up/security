#!/usr/bin/env python3
"""Builds the website's front page, index.html, from java/index.md and the projects' own READMEs.

    python3 tools/sitekit/site.py            write index.html
    python3 tools/sitekit/site.py check      only say whether index.html is up to date, and whether something is missing
"""
import html
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
GITHUB = "https://github.com/jk-boot-up/security"
ROW = re.compile(r"^\| *\d+ *\| *\[[^\]]+\]\(([a-z0-9/-]+)\) *\| *([^|]+?) *\| *([^|]+?) *\|(.*)$", re.M)
VIDEO = re.compile(r"\((https://youtu\.be/[\w-]+)\)")
SHORT = {"api": "API", "tls": "TLS", "pki": "PKI", "devsecops": "DevSecOps"}
LONG = 330
e = html.escape


def plain(text):
    return re.sub(r"\*\*|`", "", re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", " ".join(text.split()))).strip()


def anchor(title):
    return re.sub(r"[^a-z]+", "-", title.lower()).strip("-")


def readable(name):
    """'2. secure-coding' becomes 'Secure coding'."""
    name = re.sub(r"^\d+\. ", "", name.strip())
    first, colon, rest = name.partition(":")
    slug, space, more = first.partition(" ")
    if "-" in slug and slug == slug.lower():
        words = slug.split("-")
        slug = " ".join([SHORT.get(words[0], words[0].capitalize())] + [SHORT.get(w, w) for w in words[1:]])
    return slug + space + more + colon + rest


def catalogue():
    """The levels of java/index.md, each with its modules and projects."""
    text = (ROOT / "java/index.md").read_text(encoding="utf-8")
    levels = []
    for part in re.split(r"^## ", text, flags=re.M)[1:]:
        modules = []
        for module in re.split(r"^### ", part, flags=re.M)[1:]:
            rows = ROW.findall(module)
            if rows:
                modules.append((readable(module.partition("\n")[0]), rows))
        if modules:
            levels.append((part.partition("\n")[0].strip(), modules))
    intro = plain(text.split("\n\n")[1])
    legend = plain(next(p for p in text.split("\n\n") if p.startswith("Legend:")).partition("\n")[0].replace("Legend: ", ""))
    return intro, legend, levels


def card(row):
    path, kind, learn, rest = row
    path = "java/" + path
    text = (ROOT / path / "README.md").read_text(encoding="utf-8")
    title = text.splitlines()[0].lstrip("# ").strip()
    idea = re.search(r"^\*\*([^*]+)\*\*$", re.sub(r"```.*?```", "", text, flags=re.S), re.M)
    idea, learn = plain(idea.group(1)) if idea else "", plain(learn)
    learn = learn[0].upper() + learn[1:]
    if not idea or len(idea) > LONG:                    # too much for a card: what you learn says it in one line
        idea, learn = learn, ""
    explained = "%s/docs/%s-explained.html" % (path, path.rpartition("/")[2])
    video = VIDEO.search(rest)
    links = []
    if (ROOT / path / "docs/animation.html").exists():
        links.append('<a class="go" href="%s/docs/animation.html" aria-label="Watch the animation of %s">▶ Watch</a>' % (path, e(title)))
    if (ROOT / explained).exists():
        links.append('<a href="%s" aria-label="%s, explained">Explained</a>' % (explained, e(title)))
    if video:
        links.append('<a href="%s" aria-label="Video of %s">Video</a>' % (video.group(1), e(title)))
    links.append('<a href="%s/tree/main/%s" aria-label="Code of %s">Code</a>' % (GITHUB, path, e(title)))
    return '<article class="card"><h4>%s</h4><p>%s</p>%s<p class="kind">%s</p><div class="links">%s</div></article>' % (
        e(title), e(idea), '<p class="scene">%s</p>' % e(learn) if learn else "", e(plain(kind)), "".join(links))


def build():
    intro, legend, levels = catalogue()
    cards, chips, begin, paths = [], [], [], []
    for title, modules in levels:
        count = sum(len(rows) for _, rows in modules)
        name = title.partition(":")[0]
        chips.append('<a href="#%s">%s</a>' % (anchor(name), e(name)))
        begin.append('<li><a href="#%s">%s</a> (%d projects)</li>' % (anchor(name), e(title), count))
        cards.append('<section class="cat" id="%s"><h2>%s</h2>' % (anchor(name), e(title)))
        for module, rows in modules:
            cards.append('<div class="group"><h3>%s</h3><div class="cards">%s</div></div>' % (e(module), "\n".join(card(r) for r in rows)))
            paths += ["java/" + r[0] for r in rows]
        cards.append("</section>")
    learn = '<p>%s</p><ul>%s</ul><p>%s</p><p><a href="java/index.html">The whole learning path in one list</a></p>' % (e(intro), "".join(begin), e(legend))
    page = (pathlib.Path(__file__).parent / "template.html").read_text(encoding="utf-8")
    for key, value in {"__COUNT__": str(len(paths)), "__GITHUB__": GITHUB, "__CHIPS__": "".join(chips), "__LEARN__": learn,
                       "__CARDS__": "\n".join(cards)}.items():
        page = page.replace(key, value)
    return page, paths


def main():
    page, paths = build()
    there = {p.parent.relative_to(ROOT).as_posix() for p in ROOT.glob("java/*/*/*/concept.toml")}
    problems = ["not in java/index.md: " + p for p in sorted(there - set(paths))]
    problems += ["listed twice: " + p for p in sorted(set(p for p in paths if paths.count(p) > 1))]
    problems += ["no animation: " + p for p in paths if not (ROOT / p / "docs/animation.html").exists()]
    problems += ["a link of the front page leads nowhere: " + h for h in sorted(set(re.findall(r'href="([^"#:]+)"', page))) if not (ROOT / h).exists()]
    out = ROOT / "index.html"
    if sys.argv[1:] == ["check"]:
        if not out.exists() or out.read_text(encoding="utf-8") != page:
            problems.append("index.html is old: run python3 tools/sitekit/site.py")
    else:
        out.write_text(page, encoding="utf-8")
    print("\n".join(problems) or "%d projects, all listed" % len(paths))
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
