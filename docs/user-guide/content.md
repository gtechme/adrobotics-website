# Solutions, robots, news and more

These are the items that page sections show in lists. They live under **Content** in the menu. Unlike pages, they have no drafts: pressing **Save** changes the site straight away.

## Choosing and ordering what a section shows

Adding an item does not put it on the site by itself. The section on the page decides which items appear and in what order.

1. Open the page, for example **Pages → Home**.
2. Open the section, for example **Robots and intelligence layer**, and go to its **Tab 1: Robots** tab.
3. In the list field you will see the items shown today.

![The list of robots inside the section](images/section-list.png)

- **Reorder:** drag an item.
- **Hide:** press the × on an item. It stays under Content for later.
- **Add:** click in the field and pick an item, or press **+** to create a new one.
- **Edit:** click the pencil on an item.

If the list is left empty, the section shows every item.

The same kind of list appears in **Solutions**, **Social feed**, **People** and **Questions and answers**. News is different: see below.

## Solutions

One full-screen panel per industry (Security, Facility Management, Critical Infrastructure, Logistics).

![Editing a solution](images/solution-edit.png)

- **Text tab:** the industry name (the large heading of the panel), the tagline under it, for example "Patrols taken on, your teams in command", and the text.
- **Photo and video tab:** the photo that fills the panel first, and an optional short silent video that fades in over it. **Video starts at (seconds)** is the moment in the video the photo was taken from: fill it in (for example 8.5) and the video carries on from the photo instead of jumping to its beginning. Leave it empty to start at the beginning. Each has a **focus** setting, which decides what stays in view when the picture is cropped (see [Photos and videos](media.md)). On phones the video plays under the text.
- **Link name** (right-hand side): used in links. `security` makes `/#security` jump to that solution. Changing it breaks existing links, including the ones in the footer.

## Robots

The cards in the Robots tab.

- **Text tab:** the name, an optional **tag after the name**, and the text shown when the card opens. The tag is for a robot that is not available yet: "coming soon" shows on its own line under the name. Keep names and tags short, about the length of "Delivery Bot": a longer one is cut off when its card is narrow.
- **Photo and video tab:** the photo, an optional video, and a **focus** setting for each (see [Photos and videos](media.md)). The video plays when a visitor points at the card; on phones it plays by itself while the card is on screen.

The layout is designed for three cards.

## News

![Editing a news article](images/news-edit.png)

- **Card tab:** the title, a one or two sentence summary, the photo and the article link.
- **Full article tab:** the article's own page on the website. See "The article page" below.
- **Publication date** (right-hand side): decides the order.
- **Featured** (right-hand side): makes the article the large story.

**Which articles appear on the home page?** Up to three, chosen automatically:

1. The large story is the article ticked **Featured**. If several are ticked, the most recent one. If none is ticked, simply the most recent article.
2. The two smaller stories are the next two most recent articles.

"Most recent" goes by the Publication date. To change what shows, change the dates or the Featured tick. While there is only one article, it takes the full width of the section.

**Where does "Read article" go?**

- To the article's own page on this website, if it has one (see below).
- To another site, if you fill in **Article link** with a full address starting with https://. This wins over the article's own page, and opens in a new tab.
- Nowhere, if the article has neither.

### The article page

An article gets a page of its own as soon as it has at least one section on the **Full article** tab. Its address is `/news/` followed by the **Link name** on the right-hand side, for example `/news/ad-robotics-launches`. The **Preview** button at the top opens it.

At the top of the page: a "News" link back to the home page, the title, a line under it, a small line in capitals, and the card's photo.

- **Title on the article page:** optional. Fill it in to give the title a highlighted phrase, as on other headlines. Left empty, the card's title is used.
- **Line under the title:** one sentence, for example who the funding came from.
- **Small line under that:** for example "Press release · Abu Dhabi · December 2026".

Then the **sections**, top to bottom. Each has a heading on the left and its content on the right. There are two kinds:

| Section | What it is |
| --- | --- |
| Text | Paragraphs of text. Optionally a **quote** shown after the text, set apart by a line, with **who said it** under it. Type the quote without quotation marks: they are added for you. |
| List with headings | Several items, each a small heading with its text under it, separated by lines. Used for "About the companies". |

Words with a hyphen ("seed-funded") and "Abu Dhabi" are kept on one line automatically, so they never split on a phone.

Changes to news are live as soon as you press **Save**: news has no drafts.

## Social posts

The cards in the "Follow us" row. They are entered by hand and are not pulled from the networks.

The row is not on the site at the moment, and there are no posts. To bring it back, add posts here, then open **Pages → Home**, add a **Social feed** section above the contact form and pick the posts in it.

- **Network:** LinkedIn, Instagram, YouTube, X or TikTok.
- **Account name:** shown on the card, for example "@adrobotics_".
- **Date text:** written exactly as it should read, for example "2 days ago". It does not update by itself.
- **This post is a video:** adds a play icon.
- **Link to the post**, **Photo** and **Post text**.

## Questions and answers

Each item is a question and its answer. The answer can contain links, bold text and bulleted lists. On the page, the first question starts open, and opening one closes the others.

## People

The photos in the slideshow on About Us. Each has a **label**, which is only used in the admin to tell the photos apart, and a **photo**. The slideshow shows the photos without captions.

To take the whole section off the page for a while, open **Pages → About Us → People (photo reel)** and tick **Hide this section on the site**.
