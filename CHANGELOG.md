# demo-dark-v7 · Brand Guidelines round

Built on demo-dark-v6. Layout, font sizes, spacing and every word of copy are unchanged from v6. Only the branding below is added.

## Typography
- Primary face: Inter (stand-in for PP Mori), self-hosted in assets/fonts. It replaces Aeonik.
- Secondary face: PP Eiko Thin, upright. No italics anywhere.
- In headlines, Eiko is set with open letter spacing and slightly larger (1.06em), so the thin hairline reads clearly, as in the brand example "to human."

## Colour (slide 102)
- One base for every section: Ink #000000. News, contact and the footer no longer sit on a different dark.
- Cards, form fields and panels: Graphite #141112.
- Text: Cloud White #FFFEFA. Accent: Sky Blue #86AAC3. Secondary blues: Steel and Navy.
- Warm accents: Raw Amber #D68649.

## Graphic highlight elements (slide 119)
- The guideline's own drawings, traced one-to-one from the PDF (underlines and loops), scaled only to the word they mark:
  - Home: clock, at work, Full control, insights, for you and on shift.
  - Security line: "never clocks out" underlined.
  - About:
    - "real world": a flat Sage underline sitting close under the words, with no full stop.
    - Vision and Mission labels: a small Sage underline each.
    - "answered": marked.
- Each mark draws on when it comes into view. It draws again when the pointer comes close, when the word is tapped, or when it scrolls back into view.
- Underlines run the width of the phrase they mark. Loops wrap the whole word.

## Headline full stops
- The full stop after each Eiko headline phrase is Sky Blue, as in the brand headline example ("More time to human."). This applies to clock, at work, on shift, real world and answered.

## Body copy (slide 110, web typeface)
- Body copy in Inter Light at a comfortable reading size on desktop:
  - Main paragraphs: 19–20px.
  - Descriptions: 17–18px.
  - Form fields: 17px.
  - Small labels: 12–15px.
- Phones: 16–17px.

## Headlines
- Every section headline now uses the mixed style: Inter, with one phrase in PP Eiko Thin. New Eiko phrases: Full control, insights, us (Follow us), for you.
- No full stop at the end of any headline. Multi-sentence headlines keep the stops between their sentences.

## Autonomy at work
- The intro text sits on two lines. Banner titles and banner lines each sit on one line on desktop.
- The numbers are removed from the banners (01 to 04) and from the side index.
- Each banner line has a flat Sage underline on its key words:
  - Security: clocks out.
  - Facility management: themselves.
  - Critical infrastructure: sleeps.
  - Logistics: slowing down.

## Menu
- The active item is marked with the guideline underline. It shows only on the item you click, or on the page you arrived on.

## Menu box
- The frosted box behind the menu shows only over photos and films. On the plain black background it is removed.

## Contact form
- Head office sits at the top of the right column with a rule beneath it. Name and Company email follow, then Send enquiry.
- Reduced to two fields: Name and Company email.
- Personal and free mail addresses (Gmail, Yahoo, Outlook, Hotmail, iCloud and similar) are refused with "Please use your company email address."
- Phone, company, job title, reason, industry, message and the consent checkbox are removed.

## Loader (slides 143 and 144)
- Logo construction and reveal:
  1. A blinking dot grows into a line.
  2. The emblem's outer and inner edges draw in and meet.
  3. The emblem fills.
  4. AD appears.
  5. "robotics" is typed and the cursor settles as the full stop.
- The edges are traced from the official logo artwork, so the drawn shape matches the logo exactly (no doubled curve).
- Transition: right after the wordmark is typed, the loader lifts away upwards in one smooth move, with a Sky Blue band on its lower edge that breaks into thin stripes; the site shows below, plain. It runs on the GPU (Web Animations), so it stays smooth while the page loads, and the logo no longer flashes at full size before the loader is ready.
  - Two Sky Blue hand-drawn lines from slide 119 mark its leading edge only as it sets off, then fade.
  - The rest of the move is plain.

## Other
- Lenis is vendored in assets/vendor, so the demo runs offline.

---

# demo-dark-v6 · client feedback round 3 (ADR Website Feedback V3)

Local only. Built on the client's index.html / about.html with the v3 styles and scripts. Nothing deployed.
Run: `adr-demo-dark-v6` in .claude/launch.json → http://localhost:4390

## Site-wide
- Removed the small labels above headings (Solutions, Products, News, Social, Our story, Our engineers).
- Removed the arrow boxes next to every button.
- Every contact button now reads "Contact us". "Talk to our team" and "Discuss your site" are gone.

## Home
- **Hero:** kept "Full video" without its play icon. The scroll pin is gone, and the hands slide in from their own sides once the loader clears.
- **Solutions:** rebuilt as the V2 overlay-on-scroll. There are four full-screen banners (01 Security, 02 Facility Management, 03 Critical Infrastructure, 04 Logistics), each with one line of copy. Each banner opens on its still, then fades into a looping film of about 8–10 s cut from the filmed footage. The next banner slides over the current one, which eases back and darkens. A small 01–04 index sits on the right. The heading is "Autonomy at work."
- **Products:**
  - The order is now Intelligent Robots, then Real-time Command & Control, then One Brain.
  - The grid with hover-expand is kept.
  - Pointing at a robot card plays its film; on a phone, tap the card.
- **News:** removed the dates, categories and the "Stay informed" line. "All articles" now sits to the right of the heading.
- **Social:** removed the paragraph beside the heading.
- **Contact form:**
  - The phone field has a country dial-code picker that is pre-filled from the visitor's location (+971 in the UAE).
  - The message box starts with "I'd like to know more about". The form won't send if only that line is there.
  - The Reason and Industry options are now readable (light text on dark).
- **Footer:** product links follow the new order, and the two cards share the row.

## About
- **Top:** short intro text on the left. On the right, a rolling reel of engineer soundbites with story-style progress bars, a pause button, and auto-pause off screen or with reduced motion.
- **Below:** Vision and Mission, then an FAQ in the AI71 style using the client's draft Q&As. Two wording fixes: em dashes became commas, and "Where is AD Robotics based?" was tidied.
- **Removed:** Our Story, the separate engineers section and everything else.

## Stand-ins until the client sends assets
- The Logistics banner and the Dbot hover film use the existing Dbot clip.
- The engineer reel uses team photos with sample quotes. Swap in the soundbite videos when they arrive.

## Copy (Website Copy V1, 26/11/2026)
- Hero, option 1. Headline: "Intelligence in Human Hands" (one sentence, no full stop), with "Human Hands" in PP Eiko Thin and the Raw Amber underline. Subheading: "AD Robotics provides robotic services for work that asks too much of the people who do it." Buttons: "See our solutions" and "Watch video". The page title matches the headline.
- Hero layout: the subheading sits on two lines (balanced) at every desktop width and on mobile; the two buttons share one width and height (side by side on desktop, stacked on mobile) and line up with the text.
- Solutions intro ("Four industries, one platform…") now sits in the same column and at the same size as the hero subheading.
- Solutions banners: the tagline (option 1) is now the large headline, set on two lines, in place of the industry name, which stays in the list at the side and is kept for screen readers; the highlighted words are in PP Eiko with the Sage underline. Under it, the description and a named button:
  - Security: "Greater reach. Live alerts." · Talk to us about security
  - Facility Management: "Spot issues early. Act sooner." · Talk to us about facility management
  - Critical Infrastructure: "Hazardous inspections. Taken on." · Talk to us about critical infrastructure
  - Logistics: "From the lobby to the doorstep" · Talk to us about logistics
  Each button opens the contact form with that industry noted. Multi-sentence taglines take a full stop after each sentence (p81), so "Act sooner" gains its final stop.
- Products: heading "Three robots. One intelligence layer." ("intelligence layer" in PP Eiko with the Sage underline) and the intro "Each robot is suited to a different task. All of them run on the same intelligence layer."
- Body copy across the site (both pages) now matches the hero subheading: 20px on wide screens, easing to 17px on smaller laptops, 16px on mobile, line height 1.5. Covers the Solutions intro and descriptions, Products intro and tab text, News, social cards, Contact intro, About lede and FAQ answers. Headlines, labels, buttons and the control-panel cards keep their sizes.
- Products (copy V1, section 3): "Intelligence layer" replaces "One Brain".
  - Tabs in the copy's order and wording: Intelligence layer (opens first, with the diagram), Robots, Command and control. Each tab has its description from the copy.
  - Button: "Tell us the challenge".
  - Diagram labels: centre "Intelligence layer"; Delivery Bot · Delivery; Robodog · Patrol and Inspection; Humanoid · In Development. The Humanoid no longer switches to "Responding".
  - Robot cards: Humanoid, Robodog, Delivery Bot, each with its line from the copy, shown as the card opens (always shown on touch screens and mobile).
  - Command and control: Robodog and Delivery Bot names in the feeds, plus the sample interface text word for word from the copy: "Anomaly detected. Unscheduled person at the perimeter. Sent to the security team for review." / "Possible leak in a plant room. Flagged for the facilities team." / "Delivery bot on its way to the doorstep."
  - Footer links on both pages follow the new tabs. Old #one-brain links still open the Intelligence layer.
  - The heading underline is flatter so it clears the intro, and on mobile the diagram panel now has a height (it was collapsed).

## Copy (Website Copy V1, section 4: News, Social, Contact, closing and footer)
- News: intro "Stay up to date with announcements, updates, and stories from our team." beside the "All articles" button. The demo articles stay, so the empty-state line is not shown.
- Social: intro "See the robots at work and meet the engineers behind them.", balanced over two lines. The separate LinkedIn, Instagram, YouTube and X links were removed at review; each post already links to its network.
- Contact: heading "Get in touch" ("touch" in PP Eiko with the Sky Blue underline), subheading "Let’s put robots to work for you", the new body, and Head office "Abu Dhabi".
  - The form keeps the two fields agreed at review (name and company email; personal addresses are refused); the copy's full field list is held back for now.
  - The Solutions buttons now open the form with Reason "Solutions enquiry" and their industry selected.
- Closing line (was "Put a robot on shift"): option 1, "Intelligence in human hands", with the Raw Amber underline, on both pages. Following the headline rule (p81), there is no full stop on a one-sentence line.
- Footer on both pages: Facility management and Critical infrastructure in sentence case; Company: About Us, News, Contact us; Follow: LinkedIn, Instagram, X, YouTube.
- One body size across the site: every intro, subheading and description (including the Contact subheading, Social and News intros, robot card text) at the hero subheading size. Short intros are balanced over two lines. Headlines, card titles, labels and buttons keep their own sizes.
- Social intro sits on the right, in the same column as the Solutions intro and the hero subheading.
- News intro and the "All articles" button sit on the right, in the same column as the Solutions intro.
- "Follow us": the mark on "us" is now the hand-drawn circle in Raw Amber instead of the underline.
- Products heading: the mark under "intelligence layer" is now the filled underline (the same drawing as "Get in touch") in Raw Amber, replacing the thin Sage lines.

## Copy (Website Copy V1, section 5: About Us)
- Intro: "An Abu Dhabi robotics company", set like the home hero: two lines at the hero size, with "robotics company" in PP Eiko and the Raw Amber underline. The two buttons have equal widths. Beside it, in the home page's right-hand column: "Some work asks too much of the people who do it. AD Robotics provides robotic services that take it on." with the buttons "See our solutions" and "Talk to our team". The page description matches.
- New sections, each with the heading on the left and the copy on the right: "What we do" (two paragraphs), "Services, not hardware" and "From Abu Dhabi".
- Vision and Mission stay where the copy places them, as placeholders until the statement is approved.
- "The people behind the robots": the copy's intro and both buttons, with the engineer photo reel beside it (moved from the top of the page). Captions show the role only, and the invented quotes are removed, until names, roles and the short videos are approved.
- The FAQ is kept as it was (it is not part of copy V1).
- About: the Vision and Mission labels are now circled (Sage) instead of underlined; the intro headline is a little smaller than the home hero so "robotics company" fits beside the intro column.
- About: "What we do" has the filled underline (as on "Get in touch") in Sage on "do"; the copy in the text sections fills the right-hand column to the page margin, level with the heading.
- About intro: the buttons are removed (they stay in "The people behind the robots").
- About, "What we do": the copy now sits under the heading, with the Vision and Mission cards stacked on the right (they were a separate row).
- About, "The people behind the robots": "robots" has the filled underline in Sky Blue (as on "Get in touch") instead of the circle.
- Job board (https://job-boards.eu.greenhouse.io/adrobotics), opening in a new tab, as a Careers card on both pages: label "Careers", headline "Build robots with us", one line "See our open roles in Abu Dhabi." and the button "Our job board". On About it sits after "The people behind the robots"; on Contact it sits under the form. The headline and line are placeholders until the client supplies careers copy.
- Careers card: the line "See our open roles in Abu Dhabi." and the button sit on the right, in the same column as the News intro and button.
