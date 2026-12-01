# Jagriti Gangwar — Developer Portfolio

A responsive, single-page personal portfolio built with Python Flask, HTML, CSS and vanilla JavaScript. It showcases my work as a Software Development Engineer at Volopay: backend development, Python microservices, API integrations and workflow automation.

## What's on the site

| Section | Contents |
| --- | --- |
| **Hero** | Intro, animated role headline, resume download |
| **About** | Background, how I work, quick stats |
| **Experience** | Volopay timeline (Intern → SDE I) with a breakdown of responsibilities: backend development, APIs and integrations, microservices and automation, production support and RCA, frontend integration, cross-team delivery |
| **Projects** | Six filterable project cards (Backend / Integrations / AI), each with a summary, a "what I did" breakdown and tech tags |
| **Toolkit** | Languages, backend, data and cloud, frontend and tools, engineering practices |
| **Education** | B.Tech details, school scores, achievements, certifications |
| **Contact** | Email link, copy-to-clipboard button |

### Volopay work highlighted

- **Python Form Builder microservice**: built from scratch, with database schemas and REST APIs for configurable business workflows, from requirements through deployment.
- **Merchant Name Sanitization service**: standardizes merchant names across financial transactions using external APIs and OpenAI-based processing with a multi-level fallback.
- **Airwallex shared cards**: backend functionality and lifecycle workflows (create, update, manage) with validations and permission checks.
- **WhatsApp integration** and **BambooHR user invitations**: third-party integrations supporting product and onboarding workflows.
- **Production issue resolution**: debugging, log analysis, root cause analysis and fixes for production defects.

### UI features

- Light / dark theme toggle
- Typing animation in the hero
- Project category filters
- Scroll-reveal animations and back-to-top button
- Copy-email toast
- Mobile navigation menu and responsive layout

## Tech stack

- **Backend:** Python 3.10+, Flask, Gunicorn (production)
- **Frontend:** Jinja2 template, plain CSS and JavaScript (no build step)
- **Hosting:** Render (free tier), configured via `render.yaml` / `Procfile`

## Project structure

```
jagriti-portfolio/
├── app.py                 # Flask app: "/" page and "/healthz" health check
├── templates/
│   └── index.html         # The whole page (all sections)
├── static/
│   ├── css/style.css      # Styles, theming and responsive rules
│   ├── js/main.js         # Interactions (typing, theme, filters, toast)
│   └── Jagriti_Gangwar_Resume.pdf
├── requirements.txt
├── Procfile               # Gunicorn start command
└── render.yaml            # Render deployment config
```

## Run locally

1. Install Python 3.10+.
2. Create and activate a virtual environment:

   ```bash
   python -m venv .venv
   source .venv/bin/activate   # macOS/Linux
   # .venv\Scripts\activate    # Windows
   ```

3. Install dependencies and run:

   ```bash
   pip install -r requirements.txt
   python app.py
   ```

4. Open http://127.0.0.1:5001

### Configuration

All optional; defaults work out of the box.

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `5001` | Port for the local dev server |
| `FLASK_DEBUG` | `1` | Set to `0` to turn off debug mode |

## Updating content

Everything lives in `templates/index.html`.

- **Links:** GitHub, LinkedIn, HackerRank and Code360 profile links live in the hero's `social-links` block.
- **Experience:** edit the `work-item` blocks under the Experience section.
- **Projects:** each project is an `<article class="project-card">`. Set `data-category` to `backend`, `integrations` or `ai` so the filter buttons work.
- **Resume:** replace `static/Jagriti_Gangwar_Resume.pdf` with the latest version.
- **Contact details:** the email is in the Contact section; remove or change it there.

## Deploy free on Render

1. Create a GitHub repository and push this project.
2. In Render, choose **New → Web Service** and connect the repository.
3. Render should detect `render.yaml`. Use:
   - Build command: `pip install -r requirements.txt`
   - Start command: `gunicorn app:app`
   - Instance type: Free
4. Deploy. Render will provide a public `onrender.com` URL. Optionally set the health check path to `/healthz`.

Free Render web services can spin down after inactivity, so the first visit after a quiet period may take longer.

## Notes

- No database or API keys are required.
- Project descriptions stay at a high level and don't expose internal company details.
