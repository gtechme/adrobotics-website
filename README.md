# AD Robotics website

The AD Robotics marketing website, built on [Payload CMS](https://payloadcms.com) 3 inside Next.js 16. Editors manage the content in a branded admin; the design, styles and scripts come from the original hand-built site.

| | |
| --- | --- |
| Live site | https://adrobotics.gtechme.info |
| Admin | https://adrobotics.gtechme.info/admin |
| Documentation | https://adrobotics.gtechme.info/docs (sign-in required), or the [`docs/`](docs) folder |

## Documentation

The same Markdown files are a browsable site at `/docs` and readable here on GitHub.

**[User guide](docs/user-guide/getting-started.md)**, for the people who look after the content:

- [Getting started](docs/user-guide/getting-started.md)
- [Editing a page](docs/user-guide/editing-pages.md)
- [Headlines and marks](docs/user-guide/headlines.md)
- [Solutions, robots, news and more](docs/user-guide/content.md)
- [Photos and videos](docs/user-guide/media.md)
- [Menu and footer](docs/user-guide/menu-and-footer.md)
- [Enquiries](docs/user-guide/enquiries.md)
- [Admin users](docs/user-guide/admin-users.md)

**[Developer guide](docs/developer/handover.md)**, for developers:

- [Handover](docs/developer/handover.md): start here. Services, open items, decisions and why.
- [Architecture](docs/developer/architecture.md)
- [Local setup](docs/developer/setup.md)
- [Content model](docs/developer/content-model.md)
- [Front end](docs/developer/frontend.md)
- [Contact form and email](docs/developer/contact-form.md)
- [Deployment](docs/developer/deployment.md)
- [Working on the project](docs/developer/contributing.md)
- [Troubleshooting](docs/developer/troubleshooting.md)

## Quick start

Needs Node 22.23.5 or newer and pnpm 11.

```
pnpm install
cp .env.example .env        # then set PAYLOAD_SECRET to any long random string
pnpm seed                   # loads the site's content into a new local database
pnpm dev -p 4390
```

Then open http://localhost:4390 for the site and http://localhost:4390/admin for the admin. More in [Local setup](docs/developer/setup.md).

## Two rules

1. **Documentation moves with the code.** Every change updates the matching page in `docs/` in the same commit. [Which page covers what](docs/developer/contributing.md).
2. **Commit messages start with a gitmoji** and carry no co-author or tool attribution lines.

`CHANGELOG.md` is the client-facing record of what was agreed in each feedback round.
