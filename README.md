# Drishti website: design prototype

Static HTML, CSS and JavaScript. No build step. Tailwind loads from a CDN.

- `index.html`: links to all three designs
- `unbroken-line/`: One Unbroken Line
- `long-shadow/`: The Long Shadow
- `lit-window/`: The Lit Window
- `lit-window/v2/`: The Lit Window, new version: calmer type, 2x2 services, login, client portal and admin

The Lit Window is the chosen design (3 Jan 2027). Its figures (240+ cases, 100%, 9 days) were confirmed by Kaustubh on 3 Jan 2027. In the other two, XXX+ marks a placeholder. Forms send and save nothing.

To view it on GitHub Pages: Settings, Pages, Deploy from a branch, `main`, `/ (root)`.

The Lit Window adapts from 280px phones to 4K TVs. `older.css` is a plain copy of its Tailwind classes for older TV browsers: add `?old` to the address to see it, or `?tv` to see the TV text size.

Screens of `lit-window/v2/` (design only, sample data, nothing is saved or sent):

- `index.html`: main page
- `login.html`: log in and create an account
- `portal.html`: client portal. `portal.html#new-dating`, `#new-marriage`, `#new-loyalty` and `#new-child` open the case survey
- `admin.html`: admin

`scale.css` holds every text size and gap: type steps of 1.2 from 16px, spacing on an 8-point grid. Use its values; do not type new sizes into a page. Raise `?v=` in all four pages on every push.
