# Editing a page

## Opening a page

1. In the menu, choose **Pages**.
2. Click the page you want, for example **Home**.

![The list of pages](images/pages-list.png)

The page opens as a list of its sections, in the order they appear on the site.

![A page and its sections](images/page-editor.png)

- **Page name** is only used here in the admin.
- **Address**, on the right, is where the page lives. `about` gives `/about`. The page with the address `home` is the home page. Changing an address breaks existing links to the page, so only change it for a good reason.
- The **Search and sharing** tab holds the page title shown in the browser tab and in search results, and the short description shown under it.

## Editing a section

Click a section to open it. Longer sections are split into tabs so you are not faced with one long form.

![A section opened for editing](images/section-open.png)

Change the text you want, then save (see below). To close the section again, click its header.

## Moving, adding and removing sections

- **Move:** drag a section by the handle on its left.
- **Add:** press **Add Section** under the list and choose from the menu.
- **Remove or duplicate:** use the **⋯** button on the right of the section.

Most sections can be used once per page, because they are built around animations that expect a single copy. If you add a second one, the admin tells you when you try to save. The two plain sections, **Text** and **Text with video**, can be used as many times as you like.

The **Privacy policy** page (`/privacy`) is a page like any other: open it under Pages to change its text or its "Last updated" line, and press Publish.

The Home page was designed as a whole. You can reorder its sections, but check the result in the preview before publishing.

## Save Draft and Publish

Pages have two buttons at the top right.

| Button | What it does |
| --- | --- |
| **Save Draft** | Keeps your changes. Visitors do not see them yet. |
| **Publish changes** | Puts your changes on the public site. |

Nothing is saved while you type. If you leave the page without pressing one of the buttons, your changes are lost.

The **Status** line under the page name tells you where you stand:

- **Published**: the public site matches what you see here.
- **Changed**: there is a saved draft that has not been published. **Revert to published** throws the draft away and goes back to the public version.

## Going back to an earlier version

Every time you save a draft or publish, the admin keeps a copy. The **Versions** tab at the top right of a page lists them, newest first. Open one to compare it with the current page, and press **Restore this version** to bring it back. The last 25 are kept.

## Live preview

The live preview shows the page beside the editor, so you can see a change before visitors do.

1. Press the **Live Preview** button (the eye icon) at the top right.
2. Edit a section.
3. Press **Save Draft**. The preview reloads and shows your change, staying where you had scrolled to.
4. When you are happy, press **Publish changes**.

![Editing with the live preview open](images/live-preview.png)

Good to know:

- The preview updates when you **save**, not while you type.
- The controls above the preview switch between Phone, Tablet and Laptop sizes, and the arrow button opens it in its own window.
- The opening animation and fade-in effects are switched off in the preview so that it reloads quickly. The public site still has them.
- The button next to Live Preview opens the public page in a new tab.

## Creating a new page

1. In **Pages**, press **Create New**.
2. Give it a **Page name** and an **Address**, for example `privacy`.
3. Add a **Page opening** section for the title, then one or more **Text** sections for the body.
4. Fill in the **Search and sharing** tab.
5. Press **Publish changes**.

The page is then live at its address, for example `/privacy`. To link to it from the menu or footer, see [Menu and footer](menu-and-footer.md).

## The sections you can use

**Home sections**

| Section | What it is |
| --- | --- |
| Hero (opening screen) | The full-screen opening with the headline, text and button over the photo. |
| Solutions | The full-screen panels, one per industry. |
| Products | The section with five products, each with its own name and text: Our robots (with the robot cards), One brain, Fleet orchestration, Robots as a service, Command and control. |
| News | Up to three news articles, chosen automatically. |
| Social feed | The sideways-scrolling row of posts. It can be hidden with a tick box, and is hidden today. |
| Contact form | The headline, text and the form (name, company email and an optional message). |

**Page sections**

| Section | What it is |
| --- | --- |
| Page opening (title, buttons, video) | The large title at the top of a page, up to two buttons under it, and a silent looping video beside it. Without a video, the title stands alone. |
| Text with video | A heading and text beside one or more silent videos, which play one after the other while the section is on screen. **Video starts at (seconds)**, here and in Page opening, is the moment in the video its cover image was taken from, so the video carries on from the image. |
| People (photo reel) | A heading, a line of text and up to two buttons beside the slideshow of photos. It can be hidden with a tick box. |
| Questions and answers | The list of questions that open and close. |
| Text | A piece of plain writing inside a page. |
| Policy page | A whole page of long text, such as the privacy policy: the title stays on the left while the text scrolls on the right. Fill in the title, the small line under it ("Last updated: December 2026") and the text. In the text, use **Heading 2** for the heading of each part. Use it as the only section of its page. |

Some parts are part of the design and are not edited in the admin: the photo in the hero, the animated diagram, the photo and video of the Command and control tab, and the logo.

**Buttons.** Where a section has a **Buttons** list, the first button is the solid one and the second is outlined. A link to another website opens in a new tab.

## Writing a product's text

Each product in the Products section has a "Product name" and a "Product text". The text box takes plain text with three simple rules:

| To get | Type |
| --- | --- |
| A new paragraph | Leave an empty line between two paragraphs. |
| A list | Start each row with a dash and a space, one row per line: `- Dataset Warehouse. Real-world demonstrations and logs.` |
| Words in white | Put two stars on each side of them: `**One brain, any robot.**` |

To give a product a headline, put two stars around a short phrase and leave it alone on its own line, with an empty line after it. On a computer it then shows in white and larger than the rest of the text.

On a computer a product's text sits beside its picture or video. The section is as tall as the longest of the five texts needs, so a much longer text makes the whole section taller for every product: keep a text to about the length of One brain today (four short paragraphs and three list rows).
