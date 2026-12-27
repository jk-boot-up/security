# YouTube sheet — A Local Certificate Authority with step-ca

Prepared text for YouTube Studio. **Nothing is uploaded until the author has reviewed the video and asks for it.**

## Title

A Local Certificate Authority with step-ca: Tokens, ACME, Renewal and Revocation (OWASP A04)

## Description

A real step-ca 0.3x with the step command: a root and an issuing authority, a client that must be given the root, one-time provisioner tokens that work once and only for their name, a name policy and a lifetime limit, the ACME provisioner answering challenges on port 80, renewal with the old key and with a new key, a key that cannot renew for another certificate, revocation that stops renewal and appears in a signed list, a client that never checks, a client that fails closed without a list, and what the CA's machine and password mean.

Source code and notes: github.com/jk-boot-up/security/tree/main/java/intermediate/tls-in-practice/local-certificate-authority-with-step-ca

Chapters:

```
00:00 Introduction
00:57 The Scenario
01:28 The Words
02:05 What the Letters Stand For
03:07 What the Letters Stand For (continued)
03:48 Inside a one-time token
04:54 The root, the issuing CA and the policy
05:51 Act One — A certificate authority that runs
06:07 Act One — A certificate authority that runs
06:25 One token, one certificate, four refusals
07:23 Act Two — A certificate with a token
07:44 Act Two — A certificate with a token
08:03 ACME: a challenge instead of a token
08:54 Act Three — A certificate with ACME
09:18 Before and after a renewal
10:08 Act Four — Renewing before it ends
10:30 A signed list, and four clients
11:23 Act Five — Revocation, and the bill
11:39 Act Five — Revocation, and the bill
12:00 What It Costs
12:33 Where You Have Seen It
13:05 How To Use It
13:35 The Java Classes
13:51 StepCa — the policy, written into ca.json
14:11 StepCa — renew with the certificate and its key
14:23 Token — header.payload.signature
14:42 Pki — no current list means no
14:58 Thanks for Watching
```

## Tags

step-ca, smallstep, acme, certificate authority, tls, revocation, crl, owasp top 10, a04, java, Jayasekhar Konduru, github.com/jk-boot-up/security/

## Files

| What | File |
| --- | --- |
| Video | `video/local-certificate-authority-with-step-ca-explained.mp4` |
| Captions | `video/local-certificate-authority-with-step-ca-explained.srt` |
| Thumbnail | `docs/thumbnail-security-photo-cyan-theme.png` (1280×720) |

## Settings

Uploaded Unlisted and made Public once the quality check passes (`tools/ytupload/ytquality.sh`); not made for kids; no paid promotion; altered content: No; category Science & Technology; language English; playlist: Security Concepts in Java - Full Course, Beginner to Advanced, at its place in learning-path order. Never announce a next video.

## Checks before saving

- [ ] description has no `http://`, `https://`, `<` or `>` — ok
- [ ] title is at most 100 characters — ok (92)
- [ ] tags are at most 500 characters in total — ok (136)
- [ ] description is at most 5,000 characters — ok (541)
- [ ] chapters start at 00:00 and there are at least three
