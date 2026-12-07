# widget-static-blog-list — the blog's posts, newest first

Root step 1-3. Reads the data folders `blog/_pages/<slug>/` through `blog/_libs/posts.ts`; a card per post (date, reading time,
title, excerpt, up to four tags) linking to `/<lang>/blog/<slug>`. Static; shadcn `Card` and `Badge`. Markdown copy — `markdown.ts`.
