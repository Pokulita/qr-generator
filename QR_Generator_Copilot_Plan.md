# QR Generator PWA --- Project Plan for GitHub Copilot

## 1. Project overview

Build a free, privacy-friendly QR code generator as a client-side
JavaScript Progressive Web App (PWA).

The application should work in modern desktop and mobile browsers. Users
should be able to install it where PWA installation is supported and use
the core QR-generation functionality offline after the app has been
loaded and cached.

The first release is a small, reliable QR generator. Keep the
architecture simple and avoid adding infrastructure that is not needed.

## 2. Product goals

### MVP features

1.  Accept arbitrary text, URLs, and other QR-compatible content.
2.  Generate a QR code from the entered content.
3.  Display a preview.
4.  Download the QR code as a PNG.
5.  Allow the user to change the QR foreground and background colors.
6.  Allow a reasonable QR output size.
7.  Provide a responsive interface for desktop and mobile.
8.  Keep QR generation and image export entirely in the browser.

### Later features --- do not implement until the MVP is stable

-   Transparent background.
-   Rounded modules and other QR visual styles.
-   SVG export and potentially other image formats.
-   Presets and additional customization.
-   Improved accessibility and localization, if needed.

Do not let optional styling features delay a working, scannable MVP.

## 3. Technology choices

Use:

-   **JavaScript** for application logic.
-   **Vite** for local development and production builds.
-   **Vanilla HTML and CSS** for the interface; do not introduce a
    frontend framework unless there is a clear requirement.
-   **`qrcode` npm package** for QR generation.
-   **HTML Canvas** for preview rendering and PNG export.
-   **Web App Manifest** for install metadata.
-   **Service Worker** for offline caching.
-   **Git** for version control.

There is no backend in the initial architecture.

Do not add a database, authentication, user accounts, analytics, or a
server-side QR-generation endpoint.

## 4. Privacy and security requirements

-   QR content must be processed locally in the browser.
-   Do not send user-entered content to a remote server.
-   Do not add analytics, tracking, advertising, or unnecessary
    third-party requests.
-   Bundle application dependencies locally through the build process
    rather than depending on runtime CDN scripts.
-   Do not insert user input into the page using unsafe `innerHTML`.
    Prefer `textContent` and safe DOM APIs.
-   Do not use `eval` or dynamically execute user-provided content.
-   Keep dependencies minimal and review package licenses before
    release.
-   Do not store entered QR content persistently unless a future feature
    explicitly requires it and the user is informed.
-   Treat generated QR content as data. Do not automatically navigate to
    URLs entered by the user.
-   Use HTTPS for deployment, which is required for service workers on
    normal hosted origins.
-   Do not claim the app is secure merely because it runs in the
    browser. Keep dependencies and deployment configuration maintained.

## 5. Suggested project structure

Start with Vite's vanilla JavaScript template, then organize the code as
follows:

``` text
qr-generator/
├── public/
│   ├── icons/
│   │   ├── icon-192.png
│   │   └── icon-512.png
│   ├── manifest.webmanifest
│   └── ...
├── src/
│   ├── main.js
│   ├── qr.js
│   ├── export.js
│   ├── styles.css
│   └── ...
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

Keep modules focused:

-   `main.js`: initialize the app, connect DOM controls, and coordinate
    actions.
-   `qr.js`: generate QR codes and expose a small, clear interface to
    the rest of the app.
-   `export.js`: handle image export and downloads.
-   `styles.css`: layout, visual design, and responsive behavior.
-   `public/`: static icons and PWA assets.

It is acceptable to adjust the structure if implementation details
require it, but avoid putting the entire application in one large file.

## 6. Development phases

Implement one phase at a time. Do not skip ahead. After each phase, run
the app and verify its acceptance criteria before proceeding.

### Phase 1 --- Project setup

1.  Create a Vite project using the vanilla JavaScript template.
2.  Install dependencies.
3.  Start the development server.
4.  Confirm the starter page loads in a browser.
5.  Initialize Git and make an initial commit.

Commands:

``` bash
npm create vite@latest qr-generator -- --template vanilla
cd qr-generator
npm install
npm run dev
```

Acceptance criteria:

-   The development server starts without errors.
-   The page loads locally.
-   The project is committed to Git.

### Phase 2 --- Basic interface

Create a clean, accessible interface containing:

-   Application title and short explanation.
-   Multiline or single-line text input suitable for QR content.
-   Generate button.
-   QR preview area.
-   Download PNG button, disabled until a QR code exists.
-   Foreground color control.
-   Background color control.
-   Output-size control, if it can be implemented without complicating
    the MVP.

Requirements:

-   Use semantic HTML.
-   Associate labels with controls.
-   Provide visible keyboard focus.
-   Show a useful validation or error message for empty input or
    generation failures.
-   Make the layout usable on narrow mobile screens.
-   Do not use placeholder-only labels.

Acceptance criteria:

-   The interface is usable with a keyboard.
-   Controls have clear labels.
-   The layout works on both narrow and wide screens.

### Phase 3 --- QR generation

1.  Install the `qrcode` package.
2.  Implement QR generation in `src/qr.js`.
3.  Generate a QR code from the user's text.
4.  Render it to a canvas.
5.  Display the canvas in the preview area.
6.  Handle empty input and generation errors gracefully.

Suggested installation:

``` bash
npm install qrcode
```

Implementation guidance:

-   Keep QR-generation logic out of `main.js`.
-   Use the library's browser-compatible API through Vite.
-   Use a sensible error-correction level and document the choice.
-   Preserve a clear quiet zone (margin) around the QR code.
-   Use sufficient contrast by default.
-   Do not silently truncate user input.
-   If content is too long for a QR code, show a clear error rather than
    producing a misleading result.

Acceptance criteria:

-   A normal URL generates a QR code.
-   Arbitrary text generates a QR code.
-   The generated QR code scans successfully with a phone.
-   Empty input does not generate a QR code.
-   Invalid or excessive input produces a useful error message.

### Phase 4 --- PNG export

Implement the download flow in `src/export.js`.

Requirements:

-   Export the generated canvas as a PNG.
-   Use a sensible default filename such as `qr-code.png`.
-   Trigger a browser download without sending the image to a server.
-   Disable download when no valid QR code has been generated.
-   Ensure the exported PNG contains the complete QR code, including its
    quiet zone.

Acceptance criteria:

-   Clicking Download saves a PNG.
-   The PNG opens in a normal image viewer.
-   The downloaded image scans successfully.
-   Export works in the supported desktop and mobile browsers where
    downloads are available.

### Phase 5 --- Basic customization

Add customization incrementally:

1.  Foreground color.
2.  Background color.
3.  Output dimensions or scale.

Requirements:

-   Re-render the QR code when a setting changes or when the user
    generates again.
-   Validate color values.
-   Keep sensible defaults with strong contrast.
-   Preserve the quiet zone.
-   Do not allow the preview and downloaded image to diverge.

Acceptance criteria:

-   Changing colors updates the preview.
-   The downloaded PNG uses the same settings as the preview.
-   Test QR codes with a phone after changing colors and size.

### Phase 6 --- Responsive design and accessibility pass

Review the complete interface on:

-   Desktop-width screens.
-   Tablet-width screens.
-   Narrow phone screens.

Check:

-   Readable text and adequate contrast.
-   Keyboard navigation and visible focus.
-   Labels and accessible names.
-   Buttons large enough for touch.
-   No horizontal overflow.
-   Preview scales appropriately without distorting the QR modules.

Acceptance criteria:

-   The app remains usable at narrow viewport widths.
-   All controls can be reached and operated by keyboard.
-   The QR preview remains sharp and scannable.

### Phase 7 --- PWA installation

Add a web app manifest at `public/manifest.webmanifest`.

Include appropriate values for:

-   `name`
-   `short_name`
-   `start_url`
-   `display`
-   `background_color`
-   `theme_color`
-   `icons`

Create suitable 192×192 and 512×512 PNG icons.

Add a service worker that:

-   Caches the application shell and required local assets.
-   Supports loading the app after the first successful online visit.
-   Does not cache user-generated QR content or entered text.
-   Uses a versioned cache name.
-   Removes obsolete caches during activation.
-   Has a clear update strategy so users can receive new versions.

Important:

-   Service workers require HTTPS on hosted sites; `localhost` is
    allowed for development.
-   Do not assume offline support works just because a service worker is
    registered.
-   Test a fresh visit, a repeat visit, a reload, and a visit with the
    network disconnected.
-   Avoid caching failed or partial responses.
-   Keep the service worker implementation simple and explain its
    caching behavior in comments.

Acceptance criteria:

-   The browser recognizes the site as installable where PWA
    installation is supported.
-   The app can be launched from its installed icon.
-   After the app has been cached, the main interface loads offline.
-   QR generation and PNG export still work offline.
-   A newly deployed version can replace the cached version correctly.

### Phase 8 --- Testing

Test at minimum:

-   Windows: current Chrome and Edge.
-   macOS: current Safari and Chrome.
-   iPhone: Safari and Home Screen-installed PWA.

Test cases:

1.  Generate a QR code for a short URL.
2.  Generate a QR code for a longer URL.
3.  Generate a QR code for plain text.
4.  Try empty input.
5.  Try content that exceeds QR capacity.
6.  Change foreground and background colors.
7.  Download PNG and scan it.
8.  Reload the page.
9.  Load the app once, disconnect the network, and reopen it.
10. Install and launch the PWA where supported.
11. Verify that no QR content is transmitted to a remote endpoint.

Record browser-specific limitations rather than assuming all platforms
behave identically.

### Phase 9 --- Production build and deployment

Build the production version:

``` bash
npm run build
```

Vite outputs the static production files to `dist/`.

Preview the production build locally:

``` bash
npm run preview
```

Deploy the contents of `dist/` to a static hosting provider such as:

-   GitHub Pages
-   Cloudflare Pages
-   Netlify

Requirements:

-   Use HTTPS.
-   Configure the correct base path if deploying to a project
    subdirectory, especially with GitHub Pages.
-   Confirm that manifest icons and service-worker paths resolve
    correctly after deployment.
-   Test the actual deployed URL, not only the local development server.
-   Verify installation and offline behavior on the deployed HTTPS
    origin.

Acceptance criteria:

-   The production site loads from its public URL.
-   QR generation and PNG export work.
-   PWA installation works where supported.
-   Offline behavior works after the initial cache is populated.

### Phase 10 --- Documentation and release

Create a `README.md` containing:

-   What the app does.
-   Main features.
-   Technology stack.
-   How to install dependencies.
-   How to run the development server.
-   How to build and preview the production version.
-   How deployment works.
-   How offline support works.
-   A privacy note explaining that QR generation happens locally in the
    browser.
-   Known browser/platform limitations.

Before release:

-   Check dependency licenses.
-   Remove unused packages and starter-template code.
-   Check for console errors.
-   Run the production build.
-   Test the deployed app on desktop and mobile.

## 7. Future feature roadmap

Only consider these after all MVP acceptance criteria pass.

### Visual styling

-   Rounded QR modules.
-   Different corner or finder-pattern styles.
-   Preset styles.
-   Optional logo in the center, with warnings and error-correction
    considerations.

### Export options

-   SVG export.
-   Additional raster formats where browser support allows.
-   Higher-resolution PNG output.
-   Transparent background.

### Usability

-   QR presets for common content types.
-   Optional history, only with clear local-storage privacy behavior.
-   Improved help text and scan-quality guidance.

For every visual style, test actual scan reliability on multiple phones.
Decorative styling must never take priority over a scannable result.

## 8. Working instructions for GitHub Copilot

Work incrementally and explain changes.

1.  Begin with Phase 1 only.
2.  Inspect the existing project before editing files.
3.  Make the smallest reasonable set of changes for the current phase.
4.  Do not implement future phases unless explicitly asked.
5.  Explain what each created or modified file is responsible for.
6.  Give exact terminal commands when a command must be run.
7.  Do not invent package APIs. Check installed package documentation or
    type definitions.
8.  Do not add dependencies without explaining why they are needed.
9.  Keep the code beginner-readable and avoid unnecessary abstractions.
10. After each phase, list manual tests and verify the acceptance
    criteria.
11. Do not claim a test passed unless it was actually run.
12. If a requirement is ambiguous, ask one focused question rather than
    making a major architectural assumption.
13. Keep the application client-side. Do not introduce a backend.
14. Preserve the privacy requirements in Section 4.

## 9. First task for Copilot

Start with **Phase 1 --- Project setup** only.

Guide the developer through creating the Vite vanilla JavaScript project
on Windows. Explain each terminal command, confirm what successful
output should look like, and stop once the development server is running
and the starter page is visible.

Do not implement the QR generator yet.
