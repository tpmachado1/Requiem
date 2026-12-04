# Requiem

Requiem is an interactive physics archive in Brazilian Portuguese. It started as a front-end project exploring interface design, UI/UX, and web development, with a futuristic interface inspired by *Mahouka*.

## Explore the archive

- **Home** — Browse the image carousel and open a scientist's profile from the sidebar or the profile cards. [Home page](index.html)
- **Scientist profiles** — Read about key contributions, see what the variables in each equation mean, and connect the theory to a practical example.
- **Principles** — Explore 18 concepts in a responsive grid. Each card includes a short explanation, a related equation, and a link to the relevant section of the scientist's profile. [Principles page](principios.html)
- **Search** — Use the search button or press `/` outside a form field. The search dialog has tabs for physicists and for concepts and equations. Searches accept terms with or without accents.

| Profile | Topics covered |
| --- | --- |
| [Richard Feynman](feynman.html) | Path integrals, Feynman diagrams, and quantum electrodynamics |
| [Lord Rayleigh](rayleigh.html) | Light scattering, surface waves, and the discovery of argon |
| [Isaac Newton](newton.html) | Laws of motion, universal gravitation, and optics |
| [James Clerk Maxwell](maxwell.html) | Electromagnetism, electromagnetic waves, and the kinetic theory of gases |
| [Nikola Tesla](tesla.html) | Polyphase alternating current, induction motors, and the Tesla coil |
| [Michael Faraday](faraday.html) | Electromagnetic induction, electrolysis, and the Faraday effect |

## Accessibility and display

- Switch between **light** and **dark** themes.
- Enable **high contrast** for a warmer palette and a more visible keyboard focus outline.
- Use **Aa** to increase the font size by 50%. Theme, contrast, and font preferences are saved in the browser.
- Browse with the keyboard using the collapsible sidebar, the skip-to-content link, and the search tabs. Animations respect the operating system's reduced-motion preference.

## Contact and local profiles

- **Contact form** — Enter your name, email address, subject, and message. The form opens a draft in your email application with the recipient field blank for you to fill in.
- **Sign-in** — Create a profile in the current browser. Passwords are derived with PBKDF2 through the Web Crypto API, and the active session is stored in the current tab.
- **Password recovery** — Save the recovery code shown at registration. A successful password reset generates a new code. Visitors can browse the archive without creating a profile.

## Run locally

Requiem uses HTML, CSS, and JavaScript with no package installation or build step. To serve the site locally, run this command from the repository root with Python 3 installed.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://localhost:8000](http://localhost:8000). To publish the site, serve the repository root on a static host with HTTPS.

## Project structure

| File or directory | Purpose |
| --- | --- |
| [`index.html`](index.html) | Home page and entry point for the archive |
| [`principios.html`](principios.html) | Grid of physics principles |
| [`login.html`](login.html) | Registration, sign-in, and password recovery |
| [`app.js`](app.js) | Shared page layout, navigation, carousel, search, and forms |
| [`physics.js`](physics.js) | Scientist profiles, concepts, equations, image credits, and references |
| [`preferences.js`](preferences.js) | Browser storage for display preferences |
| [`styles.css`](styles.css) | Layout, themes, responsive styles, and accessibility settings |
| [`assets/`](assets/) | Portraits, the opening illustration, and the favicon |

## Credits

- Portrait credits and reference links are listed at the end of each scientist's profile.
- Made with help from ChatGPT and Codex.
