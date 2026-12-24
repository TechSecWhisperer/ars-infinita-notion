---
name: recruit
description: Logs new people the player met (usually at an event) into Hunter Network, researches each from public sources, and drafts personalised follow-ups on a schedule. Use when the player says "at [event] I met...", "I connected with these people", "add these contacts", or "/recruit [names + notes]".
---

Read the shared boot card `${CLAUDE_SKILL_DIR}/../../references/boot-card.md` first for IDs and hard rules.

## What /recruit does
Creates Hunter Network entries → light public-source research on each → drafts personalised follow-ups → schedules the follow-up ladder. **+25 XP per new contact, +75 XP if tied to a logged event** (check the event XP hasn't already been awarded if multiple people are recruited from the same event across separate messages — idempotency, boot card rule 2).

## Steps

1. **For each person the player describes, check for an existing entry first** — query Hunter Network (data source `KERNEL:Hunter Network`) matching on `Name` + `Company` before creating anything. If found, update it (add these new `Conversation Notes`, bump `Warmth` if it's grown) instead of creating a duplicate row, and don't re-award the +25 for that person. Only for genuinely new people: create a Hunter Network entry with `Name`, `Role / Title`, `Company`, `Met At` = relation to the Raids & Gatherings event if there is one, `Type` (best guess from context — Recruiter/Hiring Manager/Interviewer/Referral/Network/Other), `Warmth: Warm` (they just met in person — warmer than a cold scout stub), `Conversation Notes` = whatever the player actually told you they talked about or mentioned personally — this is the fuel for a genuinely personalized follow-up, don't lose it to a generic summary.

2. **Light public-source research** on each (same public-only rule as /scout) to round out `Role / Title`/`Company` if the player's notes were partial, and set `Research Brief` accordingly (`Researched — see page` or `Not Findable Online`).

**Live pages: invoke `/browse` with the URL and what you need extracted** (public profile, company page). It probes, routes and reports; do not open pages here. On `no browser` or `unreachable`, accept pasted profile/company text if supplied, label it player-provided, and continue the Notion record. Without either source, set `Research Brief: Not Findable Online` and say which route was unavailable — never report research you did not perform.

3. **Draft a personalised follow-up** per person, grounded in the actual conversation notes — a generic "great meeting you" message defeats the point of banking what they talked about. Draft only; never send.

4. **Set the follow-up ladder**: `Follow-up Ladder: T+2d Thank You` to start, with `date:Next Follow-up:start` set accordingly. Stop there — `Next Follow-up` lives on Hunter Network and nowhere else, surfaced dated through that database's own calendar/"🔔 Follow-ups Due" views. Never copy it into 📅 System Calendar: a mirrored row goes stale the moment the player moves the date at source.

5. **Log XP**: +25 per new contact (`Category: Networking`). If this batch is tied to a `/gather`-logged event and the event-level +75 hasn't been logged yet, add that too (once per event, not once per person).

6. **Report back**: contacts logged, a one-line summary of each research find with its source, the outcome label, and the drafted follow-ups for the player's review before anything goes out.

## Outreach drafts
When the player asks for outreach to someone, pick one mode: **Introduction** (cold note to a recruiter or hiring manager), **Referral** (ask a contact to refer the player), or **Learning** (the player wants advice or a conversation, not a job).

- **Shared research step**: all three modes run the same research first, with the live-pages rule in step 2. Cite each public post or page used, or label pasted text player-provided. If research is unavailable, say which route failed and write `Research unavailable`. Never invent a post, role or fact about the recipient.
- **Comparison**: compare the recipient's needs to the player only with facts in the player's record. Name any gap rather than filling it.
- **Length and style**: Introduction and Referral drafts are at most 120 words, plain and specific, with one clear ask, no flattery and no emoji. Learning drafts are at most 90 words.
- **Learning mode**: ask which skills the player wants to learn about. Create no application and no application record.
- **Approval**: show the exact text and the recipient. Approval covers only that text and that recipient, and is void if either changes. Ask again after any edit.
- **Never send**: no path sends a message. The player sends it.
