# Swapnil Kanthiwar: Portfolio

My personal site. I'm a front-end developer in Nagpur, India, working mainly on OroCommerce, on both the front end and the back end.

**Live site:** https://skanthiwar.github.io/swapnil-kanthiwar-portfolio/

## Pages

| Page | What's on it |
|---|---|
| Home | Introduction, services, featured work |
| About | Experience, technical skills, education, certifications, languages |
| Projects | Project cards with category filters and a details popup |
| Contact | Contact links, a message form and a map |

## Projects shown

| Project | Type | Built with | Status |
|---|---|---|---|
| [Standard Process](https://www.standardprocess.com/) | OroCommerce store (my role at Arista Systems) | OroCommerce, custom front-end and back-end work | Featured |
| [Portfolio website](https://skanthiwar.github.io/swapnil-kanthiwar-portfolio/) | Personal website (this repository) | HTML, CSS, JavaScript | Completed |
| [Village Mart](https://villagemart.shop/) | E-commerce website | WordPress, WooCommerce | Completed |
| [Axiom TechGuru](https://axiomtechguru.com/) | Corporate website | HTML, CSS, Bootstrap, JavaScript | Completed |
| [QuoteCraft AI](https://quotecraft-ai-ten.vercel.app/) | GST-ready quotes and proposals | Next.js, TypeScript, Neon Postgres, Tailwind CSS, Gemini API | In progress |

## How it's built

Plain HTML, CSS and JavaScript, with no framework and no build step.

- Responsive layout for phone, tablet and desktop
- Scroll reveals, typing effect and hover details, with motion reduced for visitors who ask for it
- Project filtering and a native `<dialog>` popup
- A contact form that hands the message to WhatsApp or the visitor's email app, so it needs no server
- Fonts from Google Fonts, icons from Font Awesome, map from Google Maps

## Run it locally

```bash
git clone https://github.com/skanthiwar/swapnil-kanthiwar-portfolio.git
cd swapnil-kanthiwar-portfolio
python -m http.server 8000
```

Then open http://localhost:8000.

## Structure

```
index.html  about.html  projects.html  contact.html
css/style.css        all styles; colours are variables at the top
js/script.js         shared behaviour for every page
assets/images/web/   optimised images used by the site
assets/              resume PDF and other files
```

## Deployment

A push or merge to `main` publishes the site to GitHub Pages through [the deploy workflow](.github/workflows/static.yml).

## Contact

- Email: swapnilkanthiwar1@gmail.com
- LinkedIn: [swapnil-kanthiwar](https://www.linkedin.com/in/swapnil-kanthiwar-648906176)
- GitHub: [skanthiwar](https://github.com/skanthiwar)

## License

The code is released under the [MIT License](LICENSE).
