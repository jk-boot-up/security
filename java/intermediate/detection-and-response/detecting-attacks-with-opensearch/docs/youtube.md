# YouTube sheet — Detecting Attacks with OpenSearch

Prepared text for YouTube Studio. **Nothing is uploaded until the author has reviewed the video and asks for it.**

## Title

Detecting Attacks with OpenSearch: Queries, Monitors, Tuning and What a Query Cannot Say (OWASP A09)

## Description

A real OpenSearch 3.9 with its alerting plugin in Docker, loaded with the 772 events of one synthetic Monday that hide four attacks: brute force, spraying, impossible travel and a privilege change. The detections written as queries (a filter, a terms aggregation, a date histogram and a threshold), tuned one threshold at a time and scored against the truth, then saved as bucket-level and query-level monitors and run once with dryrun; impossible travel done in code from the events read back; a mapping mistake that stops a rule, and an attack that falls between two fixed time buckets.

Source code and notes: github.com/jk-boot-up/security/tree/main/java/intermediate/detection-and-response/detecting-attacks-with-opensearch

Chapters:

```
00:00 Introduction
00:51 The Scenario
01:23 The Words
02:00 What the Letters Stand For
02:51 One rule as a query
03:46 An event becomes a document under a mapping
04:48 Act One — One Monday of logs, in OpenSearch
05:03 Act One — One Monday of logs, in OpenSearch
05:26 29 alerts from four queries: true in green, false in amber
06:30 Act Two — A first version of each rule, as a query
07:01 Act Two — A first version of each rule, as a query
07:11 Act Two — A first version of each rule, as a query
07:25 The safe range between normal and attack
08:18 Act Three — Tuning one threshold
08:42 Act Three — Tuning one threshold
08:58 Ten alerts on the day's clock, from monitors and code
09:53 Act Four — The tuned set as monitors of the alerting plugin
10:17 Act Four — The tuned set as monitors of the alerting plugin
10:30 Act Four — The tuned set as monitors of the alerting plugin
10:45 Thirty failures, two buckets, and a sliding window
11:41 Act Five — The bill
12:03 Act Five — The bill
12:32 What It Costs
13:05 Where You Have Seen It
13:37 How To Use It
14:12 The Java Classes
14:26 Detections — brute force: filter, group, bucket, threshold
14:46 QueryParts — what OpenSearch receives, in words
14:59 Monitors — a schedule, a query and a trigger
15:20 OpenSearch — the mapping, before the first event
15:34 Buckets — a time rounded down to the interval
15:52 ImpossibleTravelRule — the same person's previous login
16:08 Thanks for Watching
```

## Tags

opensearch, detection, alerting, siem, brute force, password spraying, impossible travel, threat detection, owasp top 10, a09, java, Jayasekhar Konduru, github.com/jk-boot-up/security/

## Files

| What | File |
| --- | --- |
| Video | `video/detecting-attacks-with-opensearch-explained.mp4` |
| Captions | `video/detecting-attacks-with-opensearch-explained.srt` |
| Thumbnail | `docs/thumbnail-security-photo-cyan-theme.png` (1280×720) |

## Settings

Uploaded Unlisted and made Public once the quality check passes (`tools/ytupload/ytquality.sh`); not made for kids; no paid promotion; altered content: No; category Science & Technology; language English; playlist: Security Concepts in Java - Full Course, Beginner to Advanced, at its place in learning-path order. Never announce a next video.

## Checks before saving

- [ ] description has no `http://`, `https://`, `<` or `>` — ok
- [ ] title is at most 100 characters — ok (100)
- [ ] tags are at most 500 characters in total — ok (172)
- [ ] description is at most 5,000 characters — ok (588)
- [ ] chapters start at 00:00 and there are at least three
