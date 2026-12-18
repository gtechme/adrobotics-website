# Website (CMS) · design v9.2 applied (11 Dec)

The editable website was brought up to the design build "demo-dark-v9.2" (its own notes are in the "Phone fixes" section further down). What changed on the website:

- **Copy:** the hero headline reads "Robotics for real-world work". The robots are written in lower case with "our" (our humanoid, our robodog, our delivery bot). The robot card titles keep a capital: "Humanoid", "Robodog", "Delivery bot". "Facility management" and "Critical infrastructure" are in sentence case. The first two paragraphs of "What we do" on About Us are the new ones.
- **Press release page:** the News card now opens the article "AD Robotics launches at a $1 billion valuation" on its own page (`/news/ad-robotics-launches`). Any news article can have such a page: it is written in the admin, under News, on the "Full article" tab. As in the design, the exact day, the General Catalyst quote, and the "About" notes for General Catalyst and Human Capital are left out until confirmed.
- **Privacy policy page:** the designer's text is on the site at `/privacy`, linked from the footer, and editable under Pages. It is for the client's legal review.
- **Terms and conditions:** the footer link is removed, because there is no such page yet.
- **Social links:** LinkedIn only for now. The "Follow us" section is no longer on the home page.
- **Products list:** each heading has a small arrow that flips when it is open. On phones, tapping an open heading closes it.
- **Fonts:** only the brand fonts (PP Mori and PP Eiko) are used on the site. Nothing is loaded from Google Fonts any more.
- **Tab icon:** the new AD emblem on a black circle.
- **Back to top:** the round arrow button now follows the page in the bottom right corner once you have scrolled down a screen, instead of sitting only in the footer. The copyright line ends the footer on the right.
- **One motion:** text comes in line by line and nothing else moves. Videos and photos are simply there, as on the home page (on About Us they used to "grow" into place), and buttons, the News card and lists fade in where they stand instead of sliding up.
- **Home page:** the Solutions intro and the News card now come in as you scroll to them, as on About Us. In the design build these entrances were switched off on the home page by mistake.
- **Videos start where their photo was taken:** the Solutions videos (Security, Facility management, Critical infrastructure) and the two About Us videos now begin at the moment their photo or cover image shows, instead of jumping to the beginning. A new setting, "Video starts at (seconds)", holds this for each video. On the Solutions banners the video also sits exactly on its photo (same position; the photo's slow zoom was removed) and stays still on that frame while it fades in, then starts to move, so the change from photo to video cannot be seen.
- **Motion tidied:** the site's animations now share one small set of timings (text coming in, things opening and closing, things fading in). Visible differences are small: the News card fades in more gently, a product tab's arrow turns in step with its panel, and the back to top button appears a touch quicker.
- **Reduced motion:** for visitors whose device is set to reduce motion, the whole site was checked and the last moving details now stay still: the phone menu's links no longer slide in, and the plus sign and tab arrow change at once. Everything else was already calm (no scroll animations, videos wait for Play).
- **Staging password (14 Dec):** Staging can ask for one shared password before showing the site, so reviewers do not need a Vercel account. It is switched on by a setting on Staging only and never applies to the public site.
- **Robot cards (14 Dec):** the text of the card you point at now rises line by line, like the rest of the site's text, and fades quickly when you leave.
- **Products section (14 Dec, client request):** the heading reads "Put robots to work" and the section has four tabs: Robots, One brain (was Intelligence layer, new text), Fleet orchestration (new) and Command and control (new text). Fleet orchestration and Command and control each show a video supplied by the client. Each video plays by itself while its tab is open, on desktop and phones. The footer's Products links follow: Robots, One brain, Fleet orchestration, Command and control. In the admin the section is now called "Products".
- **Products videos (14 Dec):** both replaced by the client's full-size files (1920 by 1080), so they are sharper on large screens. Fleet orchestration now starts from its opening shot, just as the robot comes out from behind the bush.
- **Humanoid card (15 Dec):** shows the client's new photo of the humanoid's head, face on with its two lit eyes, instead of the silhouette (a side view of the head was tried first and replaced the same day). The photo was given more background above the head and a fade to dark below the shoulders, so the head sits smaller in the tall card with room around it. The hero keeps the silhouette.
- **One brain diagram (15 Dec, client request):** the humanoid is now the client's silhouette image, a dark figure with a glow behind it, instead of the beige render.
- **Command and control text (15 Dec, client request):** the first sentence, "Your security team stays in command.", is removed.
- **Products section (17 Dec, client copy, layout by the design team):** the section is now one screen on a computer. The heading ("Put robots to work", which arrived with a full stop that was removed on 18 Dec to match every other section heading) and the "Tell us about your challenge" button share a row, the product names sit under them as a row of tabs, and choosing one slides that product in from the side with its full text beside its picture or video. On phones the row of names scrolls sideways and a sideways swipe also changes product. There are five products: "Robots" is now "Our robots", and "Robots as a service" is new, with the client's farm video. One brain and Fleet orchestration have new, longer text with short lists; the sentence about fitting into the workflows a business already runs on moved from Fleet orchestration to Robots as a service. The footer's Products column lists the five. In the admin, a product's text takes an empty line for a new paragraph, a dash for a list row and two stars around words to show them in white. The One brain diagram is unchanged.
- **Products section, refinements (17 Dec):** the picture or video is now the same size for all five products at every screen size, and the robot cards fill it edge to edge like the videos. The text is one size on every computer screen (17.5px, a little under the rest of the site's text) instead of shrinking to fit; on small laptop screens the section is a little taller than the screen and the picture stays in view while the longest text (One brain) scrolls. When a product is chosen its text comes in line by line, and the line above the product names slides to the chosen one. Choosing a product slides it in as the neighbour of the one on screen, without passing the products in between. The layout is also sent ready-made by the server, so it no longer rearranges itself after the page loads.
- **Product headlines (18 Dec):** each product opens with a short white headline in the pattern of "One brain, any robot." Client's answer to our four proposals: Our robots is "Designed for real-world work." (the client's wording); "Many robots, one fleet." and "Our robots, no hardware to own." approved as proposed; "Every mission, one control layer." refused; from the five options the client then sent, Command and control is "Live alerts, remote missions."
- **Products media aligned to the page margin (18 Dec, design team):** on a computer the picture or video now ends at the right page margin, in line with the row of product names and the button above it, instead of running to the edge of the screen.
- **Phones, more products (18 Dec, client request):** the row of product names now shows that it continues: an arrow over a fade at the edge, which moves to the next product when tapped, and a matching one on the left once you have moved along.
- **Phones (18 Dec):** a Solutions video now sits inside the page margin, like its text and the Products media, instead of running to the edges of the screen. The row of product names sticks directly under the menu, with no gap, and the product's media passes beneath it.
- **Contact form, message box:** it now grows as you type once it is full, has no resize handle, and its "optional" tag is set like the label. Name and Company email are now marked "required" the same way. Each field has a short hint inside it: "Your full name", "Your company email", "How can we help?".
- **Contact form, messages:** a missing or wrong field now says what is needed directly under it ("Enter your name", "Enter a valid email address", "Use your company email address"), and the message clears as soon as the field is fixed. The line beside the button is kept for the thank-you and for a failed send, each with a small mark.
- **Contact form, email check:** an incomplete address such as "name@company" (no .com or similar) is now refused, on the form and on the server. It used to be accepted and saved.
- **Privacy policy:** "Last updated" moved from under the title to the top of the text column, above its line.
- **Menu at the bottom of the page:** the logo and menu now stay on screen when you reach the footer. They used to fade out there.
- **About Us videos:** the one beside the title plays as soon as the page opens. The one beside "What we do" shows its cover image for a moment, as the text comes in, before it starts to play.
- **Facility management photo replaced** by an earlier frame of the same shot (the robodog under the rooftop ducts, a little further away). The photo first chosen was a fraction of a second before the video changes shot, so the video cut away as it faded in.
- **Logistics photo replaced** by a frame taken from its video (the corridor, the popcorn and the resident at the door, 10 seconds in), because the earlier photo was not in the video.
- **Questions on About Us:** an answer now opens and closes with the same timing and easing as the product tabs on the home page.
- **Text:** short body text comes in line by line, like the hero's paragraph: the Solutions intro, the contact section's text, the About Us paragraphs and the press release, where each paragraph comes in as you reach it. The questions on About Us and the product tabs on the home page rise in one after the other. The privacy policy does not animate.
- **Headings:** section and page headings no longer animate in. They are simply there, and the text under them comes in.
- **Kept from the website, not in the design build:** the refinements agreed on 11 December (robot cards that do not re-wrap, the smooth Products list, the hero and Solutions text entrances, the sliding menu dot, body text at 20px, the space under the contact form).

# Website (CMS) · design v9.1 applied (11 Dec)

The editable website was brought up to the approved design build "demo-dark-v9.1", described in the sections below. The earlier layout was replaced completely. Decisions taken while applying it:

- **Contact form:** the optional Message field from the design is part of an enquiry. It is saved in the admin and included in the email to the team.
- **Header at the footer:** the whole header, logo included, still hides when the footer is in view. The design build shows the logo again there; the earlier decision stands.
- **Privacy policy:** the page is to be supplied. Until then the footer's Terms and Privacy links lead nowhere. (Supplied with design v9.2, see above.)
- **About Us is editable:** the opening video and its two buttons, the videos beside "What we do", and the People section's text, buttons and photos can be changed in the admin.
- **Removed from the admin, with their content,** because the design no longer has them: the Careers section (the job listing is now the "Join us" link), Text with cards (Vision and Mission), Text with picture, the hero's video button, the office line beside the contact form, the news intro and "All articles" button, and the footer's legal line (Terms and Privacy are now the fourth footer column).
- **News on wide screens:** in the design build the single story collapsed to a thin line on screens wider than 900px, after the 10 December spacing change. On the website the story keeps its height.

# demo-dark-v9.2 · Phone fixes (11 Dec)

- **Intelligence layer caption on phones:** the "Intelligence layer" label no longer sits under the logo among the robots and route lines. It is now pinned to the top of the map image, centred on a dark fade, so it reads clearly. Desktop is unchanged.
- **News article (press release) paragraphs on phones:** hyphenated words such as "market-ready", "seed-funded" and "cutting-edge" no longer split across two lines, and "Abu Dhabi" always stays on one line. Paragraphs no longer leave a single word alone on their last line, and the title's lines are balanced. The page layout is unchanged.
- **Brand fonts only (PP Mori and PP Eiko):** every small label (dates, tags, "News", nav numbers, captions, the Intelligence layer caption, form labels) was set in IBM Plex Mono, loaded from Google Fonts. These now use PP Mori, with the same size, spacing and capitals. The Google Fonts link is removed from all four pages. Inter, which was only a backup font, is removed along with its files. All pages now load only PP Mori (Extralight, Regular, Semibold) and PP Eiko Thin, all bundled in assets/fonts, so nothing is missing.
- **Root font:** the page root also uses PP Mori, so nothing falls back to a browser default font.
- **Cache:** the CSS and JS links carry a new version (`?v=20261211c`), so browsers that cached the earlier styles load the brand fonts.

# demo-dark-v9.1 · Mobile stability fix (10 Dec)

Tested on iPhone (iOS Safari) and Android Chrome sizes. Layout, copy and the desktop experience are unchanged.

- **Black screen on load:** the page opened behind a full-screen black loader that was only removed by its own animation script. If that script stopped for any reason, the screen stayed black and could not scroll. A safety net now always lifts the loader and unlocks scrolling within a few seconds, and at once if a script error occurs. The page is painted black (not white) while its styles load.
- **Solutions on phones:** the stacking banners stay. Each banner still slides up over the last, which eases back and dims, and then its film fades in. Three things caused the black screens on phones, and all three are fixed:
  - Each banner's text only appeared once the banner was more than halfway up the screen. Until then, the incoming banner showed as a blank black slab over half the screen. The text now comes in as soon as the banner starts sliding up.
  - Each banner was 100svh tall. When Safari hides its toolbar the screen grows, which left a dark strip at the bottom. Banners now fill the full screen height (100lvh).
  - Each banner kept about 140px of empty dark space at its top, so the text would clear the menu once the banner settled. As a banner slid in (most visibly Facility Management), that empty space showed as a black band above the text. Banners now settle just below the menu row instead of under it, so they need no empty space on top, and the text stays at the banner's top edge the whole way. Desktop is unchanged.
- **Films on phones play on arrival, no hover needed:** phones have no hover, so no film on a phone waits for one. The waiting time on the still picture is gone:
  - Solutions banners: each banner's film starts while the banner is still up to about 1.5 screens below. It is already playing when the banner slides in, with no 0.9 s hold on the still picture. A banner's film stops once the next banner fully covers it.
  - Robot cards and the Command and control feed: the film starts while the card is still just below the screen, not once half of it is visible.
  - On phones the cross-fade from picture to film is 0.3 s instead of 1.4 s.
  - The still picture now only shows on a very slow connection, as a fallback until the film can play. Desktop (hover) is unchanged.
- **Fixed: Logistics film freezing, Command and control waiting on its picture (phones):**
  - Each time the on-screen banner changed, the old code paused every other banner's film. That included the next banner's film, which had already started, so Logistics could slide in frozen on one frame and then lose its video. On phones, a banner's film is now stopped only once the next banner fully covers it.
  - The Command and control film was unloaded at page load because its tab is hidden. It only began downloading (7 MB) when the tab was opened. Now the Products films download while the visitor is still a screen away, and Command and control plays as soon as its tab is tapped.
  - Films that have never played are no longer unloaded. Solutions films download from about three screens ahead.
- **Footer heading on phones fixed:** it wrapped as "Designed in Abu / Dhabi / for real-world work". It now always shows as two lines, "Designed in Abu Dhabi" and "for real-world work", from 320px to 600px wide.
  - The size now scales with the screen (8.6vw, between 26px and 46px), so the first line always fits.
  - "Abu Dhabi" is joined with a no-break space on both pages, so it can never split.
  - Tablet and desktop are unchanged.
- **Even spacing between home-page sections (phones and desktop):** every gap, from the last thing in one section to the heading of the next, is now the same:
  - 120px on phones, and about 144px on desktop (it scales between 120 and 160px with the screen width).
  - Before, gaps ranged from 88px to 206px on phones and from 66px to 217px on desktop.
  - How: each section carries the whole gap above it (one setting, `--secGap`) and no padding below. Below the hero, the space is measured from the "See our solutions" button, because the hero photo fades to black and its edge can't be seen.
  - News no longer stretches to fill a full screen on desktop, which had left a large empty band before Get in touch.
- **Products ("Three robots. One intelligence layer.") on phones (900px wide and below): each product's image or video now sits inside its own accordion item, directly under its heading.** Before, all three shared one box below the whole list, so the media showed up away from the topic it belonged to.
  - Robots shows the three robot cards, Intelligence layer shows the map, and Command and control shows its video, which plays as soon as the item opens.
  - When the item above closes, the page brings the tapped heading back just under the header.
  - Desktop keeps the list beside one shared box. The panels are moved between the two layouts by `site.js`, not duplicated.
- **Solutions on phones (900px wide and below) is now a plain list, with no stacking:** at the client's request, the banners no longer stick and slide over one another. Each scrolls past like normal content: its text, then its video below it (4:5 crop). Banners never overlap.
  - Each video starts just before it scrolls into view, so the visitor sees footage, not the still image. It stops once it has left the screen.
  - Desktop keeps the stacking banners.
  - This replaces the earlier phone fixes for the sticky banners (sticking below the menu, the text reveal and the play-ahead logic), which no longer apply on phones.
- **Hamburger menu on phones (760px wide and below), on both pages:** the row of links under the logo is replaced by a menu button beside Contact Us. The button opens a full-screen black menu:
  - Contents: Solutions, Products, News, About Us and Contact, plus a small "Join us" careers link (the careers link from the About Us dropdown on desktop).
  - Behaviour: tapping a link closes the menu and scrolls to that section. On the About page, the links go to the home page sections. The page can't scroll while the menu is open. The button turns into an X, and Escape also closes the menu.
  - Layout: with the second row gone, the header is shorter (`--navH` 124 → 84px on phones), so sections and the Solutions banners get about 40px more of the screen.
  - Tablet and desktop keep the top links as before.
- **"Follow us" (social feed) hidden for now:** the section is still in `index.html`, switched off with the `hidden` attribute and marked with a comment. To bring it back, delete the word `hidden` on the `<section ... id="social">` line. News now runs straight into "Get in touch". The footer's social links are unchanged.
- **Video memory on phones:** films that are scrolled past give back their memory and reload when they come back into view. Holding seven HD films at once can make iOS Safari reload the tab, which looks like a black screen.
- **Menu on phones:** once you scroll, a black band sits behind the logo, Contact button and menu row, so page content no longer shows through them. The blur behind the menu is off on touch screens; iOS redraws a blur over playing video on every frame, which shows as flicker.
- **Cache:** the CSS and JS links carry a new version (`?v=20261210o`), so phones that cached the old files load the fix.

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

## 1 Dec feedback round (Website Copy V1 with comments, meeting notes, NOMAD photos)
**Copy (as agreed in the comments)**
- Hero: Headline 3 "Robotic services for real-world work" ("real-world work" in PP Eiko with the Raw Amber underline). It is set a little smaller so the longer line clears the subheading column. Subheading option 1: "AD Robotics provides robotic services for security, inspection, delivery, and facility management." (the "deivery" typo is fixed). The page title matches.
- Solutions taglines (desired-state style): Security "Patrols taken on, teams in command"; Facility Management "Issues spotted early, teams ready to act"; Critical Infrastructure "Hazardous sites in view, people out of harm’s way"; Logistics "Deliveries handed over at the door". All four buttons say "Contact Us".
- Products: intro removed. Robots tab: "…designed to do real work…". Command and control tab: "Robots operate on the ground and send live alerts to the team. Teams monitor what the robots capture, choose how to respond, and can run a mission remotely." Humanoid card: "…physically demanding tasks. Coming soon." The control-room sample text is on hold, as commented, and unchanged.
- Contact: fields "Name" and "Email". Company addresses are still required, as agreed before.
- Closing line, option 3: "Robots at work. People in command." on both pages.
- About: heading "The UAE’s autonomous robotics company". "Services, not hardware" and "From Abu Dhabi" are removed, since they are no longer in the copy. The people line now reads "Meet the engineers behind AD Robotics. In one short video, they explain in their own words what they are building and why." Engineer names and roles are gone.
- FAQ: the copy's answers in English spelling (commercialisation, specialised, organisations), with the new RaaS answer and the fuller "Will robots replace human workers?" answer.

**Layout and behaviour (meeting notes and screenshots)**
- Menu: small dots under the current or picked item replace the strokes. Hover dropdowns open in full, with no inner scrolling:
  - Solutions: the four industries.
  - Products: Robots, Intelligence layer, Command and control.
  - About Us: Join us.
- Products order: Robots first (the Products link opens it), Intelligence layer second, Command and control last. The footer follows the same order.
- Solutions: the stacked banners (each covers the last as you scroll) lead with the industry name again, large, with the tagline under it. The underline marks on the taglines are removed so the stroke is not overused.
- News: the intro is removed, and "All articles" now sits after the cards on the right.
- Launch switch: `<html data-off="news social">` on both pages hides News and Follow us everywhere (the sections, the News menu item and the footer News link). Delete a word from data-off to switch that section back on.
- Footer Follow: four small round icons replace the large tiles. Links are placeholders (#) until the accounts are shared.
- About: the text and buttons sit on the left, with "Join us" anchoring to the Join us section. The engineers' video sits on the right (a rolling placeholder of the team photos until the film exists), with the people line under it. Vision and Mission come next, then What we do, Join us (job board) and the FAQ. The "Join us" item under About Us in the menu goes to the same section.
- Robot cards: the Robodog and Delivery Bot now use the NOMAD product photos (DA_A8355, DA_A8406). The Humanoid keeps its photo, since the shoot has no Humanoid.

## 2 Dec feedback round
- Solutions and Products fit the screen in full, laptops with short screens included (checked at 1280×600, 1366×657, 1440×760, 1440×900 and 1920×1000).
  - Products is one screen tall: the stage takes the remaining height, and the heading, tabs and button scale with the screen height.
  - The Command and control camera wall scales down so its thumbnails are never cut off.
  - On the Solutions banners, the industry name and copy scale with the screen height, so they stay clear of the menu.
- Products order confirmed: Robots, Intelligence layer, Command and control.
- News (hidden at launch): no intro text; "All articles" sits after the cards on the right.
- Follow us: hidden at launch.
- Footer social: a minimal row of small icons with no card. Links: LinkedIn, Instagram (adrobotics_), YouTube (@ad_robotics), TikTok (@adrobotics, new icon) and X (_adrobotics). The tracking parameters are removed from the LinkedIn and YouTube links. `<html data-social="linkedin">` lists which icons show; this year only LinkedIn is listed. Add names (instagram youtube tiktok x) to show more.
- About: the hero has a "Join us" button beside "See our solutions" and "Talk to our team", and the About Us menu item drops down to "Join us". Both go to the Join us section. The intro paragraph ("Some work asks too much…") is removed, and so are the Vision and Mission boxes until the copy is final.
- Menu: back to the v6 menu. A small square dot (as in v6) marks the current or picked item. The Solutions and Products dropdowns are removed. Only About Us keeps its "Join us" dropdown, which the client asked for.
- Menu jumps: "Solutions" lands on the first full-screen banner (Security), so the section shows in full instead of stopping halfway. "Products" lands on the top of its one-screen section, so nothing at the bottom is cut off. This works from the About page too.
- Brand fonts (official files from the ADR Brand Assets pack): PP Mori replaces Inter, following guidelines p108. Headlines use PP Mori Regular and body copy uses PP Mori Extralight. Semibold is available for emphasis, used sparingly. PP Eiko Thin stays for the highlight words. Inter stays only as the fallback, as the guidelines allow. The fonts are Latin subsets in WOFF2 (about 19 KB each). The hero headline is a touch smaller to keep clear of the subheading in the wider Mori.
- Logo: the header and footer use the official primary logo (AD Robotics_Logo_29.10.26_02, white SVG). The loader keeps the earlier artwork its emblem drawing was traced from.
- Footer: the "Follow" label is no longer clipped.
- "Join us" under About Us: a slim chip with an arrow replaces the large box. It hangs from the menu dot on a short hairline and fades in as you point at About Us, with a hover bridge so it stays open on the way down. It goes to the Join us section, as the hero's "Join us" button does. While you point at the menu, only the item under the pointer shows its dot.
- About intro follows the reference layout and the feedback ("keep current text, open with a video, remove one unneeded text block"). The left column has the heading, the engineers line ("Meet the engineers behind AD Robotics. In one short video…") and the buttons "See our solutions", "Talk to our team" and "Join us". The rolling video placeholder sits on the right. The removed block is "Some work asks too much…", as the 2 Dec feedback asked. The heading is a little smaller on phones so "robotics company" fits.
- About film: the placeholder on the right is now a real looping video from the ADR Brand Assets motion pack (AD_Logo Transition, compressed for the web: 1280 px, about 0.9 MB, no sound). It plays muted, has a pause button and respects reduced motion. Clips with on-screen copy ("Intelligence in human hands", "Built in Abu Dhabi") were avoided: the first was rejected for the hero, and the guidelines say "designed in", not "built in". It will be swapped for the engineers' soundbite film when that is ready.
- About intro: the engineers line ("Meet the engineers behind AD Robotics…") is removed as the unneeded text block. The left column now holds only the heading and the three buttons, with the film on the right.
- About, back to the reviewed demo (webdemos.tech/2026/adr-1/about.html) with only the feedback edits applied:
  - Kept the reviewed content: What we do, "Services, not hardware" (with the engineers-and-Robodog photo), "From Abu Dhabi" (with the Robodog at the Grand Mosque photo) and the FAQ.
  - The heading follows the copy: "The UAE’s autonomous robotics company".
  - Removed "Some work asks too much…", the Vision and Mission boxes, and the Join us section.
  - The hero has two buttons only: "Talk to our team" and "Join us".
  - With the section gone, "Join us" (the hero button and the dropdown under About Us) opens the Greenhouse job board directly, in a new tab.
  - The opening film on the right stays, as the feedback asked ("open with a video").
- Fonts: the PP Mori (Extralight, Regular, Semibold) and PP Eiko Thin files sent on 2 Dec are identical to the brand pack files already in use (checksums match). PP Eiko Thin is re-cut from the official file with the same Latin set as Mori.
- About, "The people behind the robots" (copy V1): restored as its own section before the FAQ. It has the heading, "Meet the engineers behind AD Robotics. In one short video…", the copy's two buttons ("See our solutions", "Talk to our team") and a film on the right. That film is the people and robot footage from the ADR motion pack (AD_Logo Transition, 6.3–13.4 s, with no on-screen copy). It plays while on screen and has a play/pause button. The hero film is now the AD Logo Animation, so the two placeholders differ; both get swapped for the engineers' film when it is ready.
- Footer redesigned after the reference:
  - Four even columns, each under a solid Cloud-white label bar: Solutions, Products, Company (About Us, News, Contact us, Join us) and Legal (Terms and conditions, Privacy policy, moved out of the bottom line).
  - A slim bottom row between two hairlines: "■ Head office · Abu Dhabi, UAE" on the left (Sky Blue square) and the social links as text on the right. The data-social switch on <html> still decides which links show; LinkedIn only for now.
  - Then the logo, "© 2026 AD Robotics. All rights reserved." and back to top.
  - Two columns on phones, where the closing line is also sized to fit.
- News is switched back on in the demo, so the team can review its layout (cards with no labels or dates, no intro, "All articles" after the cards). It is still hidden at launch: add "news" back to data-off on <html> in both pages. Follow us stays off.
- The Careers card ("Build robots with us") is removed from the Contact section. "Join us" in the About Us dropdown, the About hero and the footer still opens the job board.
- Type sizes (guidelines p112: "Do not compromise legibility through insufficient size, contrast or line spacing"):
  - Body copy is larger (18–22 px on desktop, 17 px on phones) and set in PP Mori Regular, as Extralight was too thin on the dark background, at 86% white.
  - The hero subheading column is wider, so the line stays on two lines at the larger size.
  - The Solutions industry list (Security, Facility Management…) is now PP Mori, sentence case, 17–22 px with no wide tracking, instead of small spaced capitals. The current industry is in white with a Sky Blue square.
- About: "Services, not hardware" is removed, since it is not in the latest copy.
- News fits one screen, like Products, so clicking News in the menu shows the whole section with nothing cut at the bottom (checked at 1280×640, 1440×760, 1440×900 and 1920×1000). "All articles" moved to the heading row on the right, so it is always in view with the cards. The cards and their type scale with the screen height.
- Menu, button and "Read article" labels are now PP Mori Semibold (Read article was a thin monospace), so their weight matches the arrows.
- About: "From Abu Dhabi" is removed, since it is not in the latest copy. The page is now the intro and film, What we do, The people behind the robots, then the FAQ.
- "Join us" appears once on the page, as the hero button. The footer link is removed; the menu dropdown under About Us stays, as the feedback asked. The hero's "Join us" and "Talk to our team" buttons are the same size.
- About, What we do: the engineer photo reel sits beside the copy, with the photos on the left and the text on the right, so the sections alternate: intro text left with the film right, What we do photos left with the text right, People text left with the film right. Captions are left off: no names or roles (Yeva's note), and the old quotes mentioned "One Brain".
- Contact, after the reference: Head office · Abu Dhabi sits under the copy on the left, behind a hairline. The form on the right has Name, Company email and Message (optional), then Send enquiry. The message is optional, so a form with only name and company email still sends.
- About hero is full screen, like the Solutions banners. The film (people and robots footage from the ADR motion pack) fills the screen, with "The UAE’s autonomous robotics company" and the "Talk to our team" and "Join us" buttons at the bottom left, and the pause button at the bottom right. The People section now shows the AD logo animation as its placeholder, so the two films differ.

## v9
- About: back to the earlier intro (heading and buttons on the left, the logo film on the right); the People section has the people film again.
- Solutions in the first-round V2 layout the team chose ("overlay on scroll", per the 1 Dec feedback):
  - Each industry is a full-screen panel. On the left, on Graphite: the industry name (large, the focal point per Yeva's note), its tagline, the description at the bottom and Contact Us. On the right: the still, which plays the short film when the panel is in view.
  - Panels stay sticky and cover one another as you scroll.
  - Type scales with the screen height so nothing is cut on laptops.
  - On phones the panel text sits above the image.
- Products: the stage takes the shape of its content (the camera wall, robot cards and diagram fill it, with no empty band above or below), capped to the screen height; the section shrinks to fit.
- Solutions panels: the description and Contact Us sit lower, closer to the bottom of the panel.
- Menu: only one dot at a time; the section in view takes over from the item you clicked.
- Heading hierarchy: "Autonomy at work" (h2) now leads, at the same size as the other section headings (51–72 px). The industry names on the Solutions panels (h3) step down to about 80% of that (41–58 px; 34 px on phones), with the taglines below them.
- Highlight marks now use the exact drawings from ADR Brand Assets › AD_GRAPHIC HIGHLIGHT ELEMENTS (official SVG paths, not traces from the PDF):
  - underlines u1 = Asset 15, u2 = Asset 17, u3 = Asset 20 (plus u4 = 16, u5 = 18, u6 = 19 available);
  - loops e1 = Asset 12, e2 = Asset 13 (plus e3 = 11);
  - spiral s1 = Asset 14.
  The site's colours are kept (Raw Amber, Sky Blue, Sage). Every mark draws on along its stroke as before.
- Follow us is switched on (data-off="" on <html>). The feed now covers all five channels with their real links and handles, and each card opens its channel in a new tab:
  - LinkedIn: AD Robotics
  - Instagram: @adrobotics_
  - YouTube: @ad_robotics
  - TikTok: @adrobotics, new, with two Robodog and Delivery Bot posts using the NOMAD photos
  - X: @_adrobotics
  The demo post copy uses the current terms (Robodog, Delivery Bot, intelligence layer). The tracking parameters are removed from the LinkedIn and YouTube links.
- Footer social links: all five shown (data-social="linkedin instagram youtube tiktok x"). Delete a name to hide that channel.

## v9 — Real imagery (Dec 2026)
- Intelligence layer diagram: the Robodog and Delivery Bot cutouts are now cut from the NOMAD product photos (DA_A8354, DA_A8377) → `cc-robodog.webp`, `cc-dbot.webp`. Humanoid cutout unchanged (no real photos yet).
- Solutions stills: Facility Management → rooftop banner, Critical Infrastructure → manhole/tunnel banner, Logistics → Delivery Bot corridor banner (robot side of each split frame). Security still unchanged (no banner supplied). All sv-film videos unchanged.
- Command and control feeds: main feed → Robodog test bay (boxes re-placed, caption "Robodog · Test bay"); thumbs → Delivery Bot corridor, Robodog rooftop. Humanoid warehouse feed unchanged.
- News images → hero banner stills (team in the lab, Delivery Bot with team, Robodog at manhole).
- Follow us feed: AI images of Robodog / Delivery Bot / team replaced with banners and NOMAD shots; humanoid post unchanged.
- About › What we do reel → the four hero banner stills (real team and robots).
- Videos untouched.
- Home hero: the AI hands plate is replaced by the rooftop banner (Robodog + control room "Pipe corrosion" screen), full frame (`hero-banner.jpg`); on mobile it frames the Robodog side. Hand layers removed.
- Logistics still → NOMAD Delivery Bot shot DA_A8389 (`logistics-dbot.jpg`). Security still unchanged (per client).
- Humanoid videos removed, images only: Robots › Humanoid card (no hover video; on hover the image darkens and a "Coming soon" label appears) and the Solutions films for Security, Facility Management and Logistics (those clips showed the humanoid). Critical Infrastructure film kept (Robodog only).
- No repeated photos: every real photo now appears once across both pages. FM still → manhole Robodog, CI still → officer tablet (other half of the same frame), Delivery Bot card → DA_A8378, C&C third feed → Robodog service bay (DA_A8354), News → NOMAD shots (DA_A8373, 8390, 8366), Follow us → nine distinct NOMAD shots, About reel 3rd slide → DA_A8370. Team stills stay in the About reel; the rooftop banner is the hero only.
- FAQ (About) replaced with the client's FAQ draft: 7 questions (added "What robots does AD Robotics sell?" and "What types of things can these robots do?"). Typo "deliery" fixed; British spelling kept (specialised, organisations).
- Home hero → client "Hero_Banner" still (engineers at the bench). The rooftop robot side moved to the About reel (replacing the bench still, now in the hero).
- Robot cards: Robodog and Delivery Bot hover videos replaced with the client product films (004_ADR_PRODUCT_ROBODOG, 005_ADR_PRODUCT_D-BOT), 1600px, muted.
- Product films trimmed (dark fade-in and closing logo card removed: Robodog 1.0–9.3s, D-Bot 1.6–8.4s) so the hover shows the robot straight away; Main profile for wider browser support.
- About › The people behind the robots: the video now plays the Robodog and Delivery Bot product films back to back on a loop (replaces the motion-pack placeholder).
- FAQ: only one answer open at a time (opening one closes the other).
- About: media swapped. What we do → the Robodog + Delivery Bot product films (robots only); The people behind the robots → team photo reel, people only (3 slides: lab, test bay, Delivery Bot workshop).
- C&C main feed → Robodog night patrol (DA_A8376), Personnel box removed; caption "Robodog · Night patrol". Follow us TikTok post → DA_A8357.
- Security still → NOMAD Robodog (DA_A8374), replacing the AI humanoid image.
- FM still → rooftop banner, robot side, framed on the Robodog (the manhole crop cut the robot off). C&C night-patrol feed re-cropped so the Robodog sits clear of the alert cards.
- Critical Infrastructure film removed (it showed the old AI robodog); still → NOMAD Robodog head-on (DA_A8366). Officer-tablet image moved to the News MoU card. Logistics still re-framed on the Delivery Bot. No Solutions panel plays a film now.
- Solutions: client banners + videos for all four panels (Security: authorised-vehicle screen; FM: Robodog on the rooftop ducts; CI: officer with the tablet; Logistics: resident collecting the order). Films encoded 1280px, muted, looped. News MoU card back to DA_A8366 (the tablet scene is now the CI banner).
- Solutions films: full-bleed (media no longer shrinks under the next panel; still image hidden once the film plays, so nothing peeks out at the edge). Re-encoded in higher quality: Security/FM 1920px CRF 21 from the 4K masters; CI/Logistics at their native 1280px, CRF 18.
- Solutions films: closing AD Robotics logo card cut from all four (Security 0–16.96s, FM 0–17.76s, CI 0–10.48s, Logistics 0–18.12s), so they loop straight back to the start. Product films were already trimmed.
- Home hero: original blue hands banner restored (per client); "Watch video" button and its film modal removed. The bench photo (former hero) now replaces the test-bay photo in the About › People reel.
- Command and control: new client assets (Security Corniche). Main feed = Robodog beside the unattended bag (banner) that turns into the footage on hover/tap (logo end card cut, 1920px). Thumbs = control room, "Security alerted" screen, officer on the call. Old feeds removed.
- Humanoid card: "Coming Soon" now sits on the title line ("Humanoid - Coming Soon", amber); hover overlay removed.
- Home hero: headline on its own line block; subheading (max 44ch) and the single CTA stacked below it, left-aligned, so nothing sits beside the headline.
- Hero (revised): two columns again: headline left, subheading + CTA right in a 300–400px column, with a wide gap between; headline scaled to clamp(40px,5.4vw,108px) so the columns never crowd.
- Hero: text layout reverted to the earlier version (headline left, subheading + CTA in the right column). Hero image → humanoid silhouette (client adrobotbanner_3); hand layers removed.
- Hero text: back to the two-column layout with the wide gap (headline 5.4vw left; subheading + CTA in a 300–400px column right). Humanoid image kept.
- Copy updated to "AD Robotics Website Copy" draft 10/12/2026: Security/CI descriptions ("Our robots…"); C&C interface alert cards removed (struck in the doc); News = one article ("AD Robotics launches at a $1 billion valuation", full width); Follow us feed = LinkedIn, Instagram, YouTube, X (TikTok posts removed; footer keeps TikTok per doc); Contact head office removed; About › What we do + two paragraphs (UAE ambition; backers); FAQ = 6 questions ("Who owns" removed, Q1 now "What robots does AD Robotics offer?", wording tweaks).
- Hero: light-shard motion removed.
- Robots › Humanoid card image → the humanoid silhouette (same as the hero banner).
- Intelligence layer: humanoid cutout → client render (04-turn-left), background removed.
- Command and control simplified: one still banner (officer on the call) that turns into the Corniche footage on hover/tap; thumbnails, captions and detection boxes removed.
- FAQ already reads "What robots does AD Robotics offer?".
- Humanoid card: "Coming Soon" in white like the title; collapsed card shows "Humanoid" / "Coming Soon" on two lines without the dash; on hover/focus it reads "Humanoid - Coming Soon".
- News: the single launch story; summary shortened ("…humanoid robotics..."); cover = hero humanoid image. Press release PDF not linked (draft with placeholders).
- Follow us: YouTube humanoid post image → hero humanoid image.
- Command and control on touch screens: the footage plays automatically (muted, inline) whenever the feed is on screen; no tap needed.
- Copy updated to the 10/12 PDF (green = chosen): hero subheading option 2; taglines "…your teams in command", "…your teams ready to act", "…your people out of harm’s way", Logistics "From the lobby to the doorstep"; Intelligence layer "…so your teams…"; CTA "Tell us about your challenge"; diagram label "Last Mile Delivery"; Humanoid "Humanoid: coming soon"; News "All articles" removed; closing line "Designed in Abu Dhabi for real-world work"; footer "About us"; About: "intelligence layers", VentureOne/ATRC/TII sentences, People intro shortened; FAQ A2 as intro + four labelled lines; FAQ A1 garbled in the PDF ("humanoid robotssdelivery robots, robodogs, and humanoid robots") set to "humanoid robots, delivery robots, and robodogs" — to confirm.
- FAQ updated to the latest PDF: A1 (robotic services: robots, software, support; product order humanoids, robodogs, delivery robots; double full stop fixed), A3 "AI brain manufacturing", A5 "Our robots…", A6 "We’re headquartered in Abu Dhabi."
- Robot cards on touch screens: the Robodog and Delivery Bot films play on their own while the card is on screen (no tap).
- New Privacy policy page (privacy.html), basic policy modelled on the ATRC website policy, rewritten for AD Robotics (contact form data, log data, cookies, use, sharing, retention, security, links, choices, changes, contact). Footer 'Privacy policy' links to it on all pages; included in the single-file demo.
- FAQ: 'Does AD Robotics manufacture its own hardware?' removed (5 questions).
- Smoother scrolling: Lenis no longer resizes every time an <html> class flips during scroll (only on the loader lock); the menu-box hit test is throttled (≤ every 180 ms + once at scroll end) instead of every frame; Solutions --cover is written only when it changes.
- Privacy page: a black band sits behind the menu so the policy text no longer runs under it.
- About › What we do: the film now stretches to the height of the text column (top and bottom aligned).
- Top alignment like Solutions: About intro and 'The people behind the robots' text now start level with the media beside them. Humanoid title: no space before the colon ('Humanoid: coming soon').
- Header logo no longer hides when the footer is on screen.
