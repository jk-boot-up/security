# YouTube sheet — Attack Trees and Abuse Cases in Threat Dragon

Prepared text for YouTube Studio. **Nothing is uploaded until the author has reviewed the video and asks for it.**

## Title

Attack Trees and Abuse Cases in OWASP Threat Dragon: A Model File, Validation and a Plan (OWASP A06)

## Description

The online bank's attack tree turned into an OWASP Threat Dragon 2.6 threat model by a Java program: one diagram with two trust boundaries, actors, processes, a store and flows, and one STRIDE threat for each of the eight abuse cases with a severity and a score from the tree; the real threat-dragon image's own schema and Ajv validating the file and refusing four broken variants; the plan of four defences taking the open threats from 8 to 2 in the file, in step with the abuse case tests; checks the schema does not make; and the editor's server running from the image on a loopback port.

Source code and notes: github.com/jk-boot-up/security/tree/main/java/intermediate/secure-design/attack-trees-and-abuse-cases-with-threat-dragon

Chapters:

```
00:00 Introduction
00:47 The Scenario
01:14 The Words
01:48 What the Letters Stand For
02:39 What the Letters Stand For (continued)
03:26 One abuse case becomes one threat
04:37 The bank's diagram, with the threats pinned on
05:44 Act One — The bank as a Threat Dragon diagram
06:00 Act One — The bank as a Threat Dragon diagram
06:12 Act One — The bank as a Threat Dragon diagram
06:27 Eight cases by cost and chance
07:27 Act Two — From the tree's numbers to a severity
07:59 Act Two — From the tree's numbers to a severity
08:11 Act Two — From the tree's numbers to a severity
08:25 Five files, one validator
09:23 Act Three — Checked by Threat Dragon's own validator
09:42 Act Three — Checked by Threat Dragon's own validator
09:59 Open threats, step by step
11:00 Act Four — The plan, step by step, in the file
11:19 Act Four — The plan, step by step, in the file
11:37 Valid for the schema, wrong for the rules
12:33 Act Five — Checks the schema cannot make
12:51 Act Five — Checks the schema cannot make
13:01 Act Five — Checks the schema cannot make
13:11 The editor answers, and what the file cannot hold
14:06 Act Six — The editor, and the bill
14:21 Act Six — The editor, and the bill
14:40 What It Costs
15:16 Where You Have Seen It
15:45 How To Use It
16:15 The Java Classes
16:29 Cases — costs add up, chances multiply
16:43 Cases — the severity rule
16:52 ModelBuilder — stable ids, so the file diffs cleanly
17:05 ModelBuilder — a threat's status comes from the defences in place
17:22 Dragon — the editor's own schema, in the image
17:35 ModelChecks — a mitigated threat names its defence
17:45 Thanks for Watching
```

## Tags

owasp threat dragon, threat modeling, attack trees, abuse cases, stride, threat model file, ajv, secure design, owasp top 10, a06, java, Jayasekhar Konduru, github.com/jk-boot-up/security/

## Files

| What | File |
| --- | --- |
| Video | `video/attack-trees-and-abuse-cases-with-threat-dragon-explained.mp4` |
| Captions | `video/attack-trees-and-abuse-cases-with-threat-dragon-explained.srt` |
| Thumbnail | `docs/thumbnail-security-photo-cyan-theme.png` (1280×720) |

## Settings

Uploaded Unlisted and made Public once the quality check passes (`tools/ytupload/ytquality.sh`); not made for kids; no paid promotion; altered content: No; category Science & Technology; language English; playlist: Security Concepts in Java - Full Course, Beginner to Advanced, at its place in learning-path order. Never announce a next video.

## Checks before saving

- [ ] description has no `http://`, `https://`, `<` or `>` — ok
- [ ] title is at most 100 characters — ok (100)
- [ ] tags are at most 500 characters in total — ok (176)
- [ ] description is at most 5,000 characters — ok (591)
- [ ] chapters start at 00:00 and there are at least three
