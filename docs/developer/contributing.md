# Working on the project

## The one rule: documentation moves with the code

**Every change updates the documentation in the same commit.** If a change alters how the site is built, run, deployed or edited, the page that describes it changes too. A change is not finished until its docs are.

| If you change… | Update… |
| --- | --- |
| A collection, global, block or field | [Content model](content-model.md), and the user guide page for that screen |
| Admin labels, tabs, buttons, or how an editor does something | The matching [user guide](../user-guide/getting-started.md) page, and its screenshot if the screen looks different |
| Markup, CSS, scripts, loader, preview | [Front end](frontend.md) |
| The form, the endpoint, email | [Contact form and email](contact-form.md), and [Enquiries](../user-guide/enquiries.md) in the user guide |
| Build, environment variables, database, hosting, region | [Deployment](deployment.md) and [Local setup](setup.md) |
| Routes, folders, access rules | [Architecture](architecture.md) |
| A decision, an open item, a service or account | [Handover](handover.md) |
| A problem you hit and solved | [Troubleshooting](troubleshooting.md) |
| Anything the client asked for or agreed | `CHANGELOG.md`, in its plain-language style |

Pull requests have a checklist item for this (`.github/pull_request_template.md`).

## Adding or changing a documentation page

The documentation is Markdown in `docs/`. The same files are the pages at `/docs` and readable on GitHub.

- **Edit a page:** edit its `.md` file.
- **Add a page:** create the `.md` file in `docs/user-guide` or `docs/developer`, starting with a `# Title`, and add it to `docs/nav.json`.
- **Link to another page:** use a relative link to the file, for example `[Deployment](deployment.md)`. It works on GitHub and is rewritten for the site.
- **Add an image:** put it in the guide's `images/` folder and reference it relatively, `![What it shows](images/name.png)`.

Tables, code blocks, lists, block quotes and headings are supported. `##` and `###` headings appear in the "On this page" list.

### Screenshots

User guide screenshots are taken from the local admin at 1440 by 900, with the seeded content. Retake one when its screen changes. Avoid capturing real people's email addresses: use a temporary user and sample data, and delete them afterwards.

## Commit messages

- Start with a **gitmoji**, then a short summary in the imperative.
- **No "Co-Authored-By" or tool attribution lines.**
- Explain the why in the body when it is not obvious.

| Emoji | Use for |
| --- | --- |
| ✨ | A new feature |
| 🐛 | A bug fix |
| 📝 | Documentation |
| 💄 | Styles and visual changes |
| ♻️ | Refactoring |
| 🗃️ | Database or migration changes |
| 🔧 | Configuration |
| 🚀 | Deployment |
| 🔒️ | Security |
| ✅ | Tests |
| ⬆️ | Dependency upgrades |
| 🔥 | Removing code or files |

Example:

```
✨ Add a Text with video section

Editors asked for a way to place a video beside text on inner pages.
```

## Branches and deploys

Every push to `main` deploys to production, and every push to `staging` deploys to the Staging environment, which has its own database and media. Push to `staging` first, check the change there, then merge `staging` into `main`. Other branches do not get a working preview, because only Production and Staging have a database. See [Deployment](deployment.md#environments).

## Before you push

```
pnpm lint
pnpm exec tsc --noEmit
pnpm test:int
```

For a change that touches the build or the database, also run `pnpm run build:production` with the dev server stopped.

Never commit `.env`, `adr.db`, `media/` or any token. They are ignored by git; keep it that way.

## Checking against the original

The original static pages are the visual reference. When changing a template, compare the rendered page with them: the markup should still match tag for tag apart from the small, known differences (wrapper elements around fixed markup, generated heading ids on About, the form's hidden trap field).

## Issues

Issues live in GitHub Issues on `gtechme/adrobotics-website`. The label vocabulary is in `docs/agents/triage-labels.md`.

## Working with an AI assistant

`CLAUDE.md` at the repository root is the entry point for AI coding assistants. It is kept short on purpose and points here. The files in `docs/agents/` tell assistant skills where issues, labels and domain documents live. The rules on this page apply to assistants exactly as they do to people.
