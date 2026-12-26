# ssoulss.com

A Jekyll site, built and published to GitHub Pages by `.github/workflows/gh-pages.yml` on every push to `main`.

- **Themes:** `_data/themes.yml` holds every season, festival, country, colour and headline. Moving festivals (Onam, Diwali, Holi, Easter, Lunar New Year) have dates up to 2030; add later years there.
- **Preview a theme:** `/?country=IN&date=2027-09-12` or `/?theme=diwali`
- **Look and feel:** `assets/css/site.css`, with one shared layout in `_layouts/default.html`.
- **Menu:** `_data/navigation.yml`
- **Policies:** `policies/`, plus `docaround-privacy.md` for the app.

To run it locally:

```bash
cd website
bundle install
bundle exec jekyll serve
```
