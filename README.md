# Requiem
A test project about interface design, UI/UX and web development, focused on front-end.
Inspired by Mahouka.

An interactive physics archive built with HTML, CSS, and JavaScript, with no runtime dependencies.

To try all features locally, run the following command from the repository root.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [http://localhost:8000](http://localhost:8000). You can also deploy the `dist` directory to a static host with HTTPS.

The sign-in page stores profiles in the browser, hashes passwords with PBKDF2, and displays a recovery code at registration. Each password reset generates a new code. Profiles are local to the browser and independent of the host's authentication. Visitors can browse the archive without a Requiem profile.

Portrait credits and references appear at the end of each scientist's profile.

Made with help from ChatGPT and Codex.
