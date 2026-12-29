# Chetan S Metri — Personal Portfolio Website

A modern, responsive personal portfolio website built for **Chetan S Metri**, B.E. Computer Science and Engineering undergraduate at **Sai Vidya Institute of Technology** (**Visvesvaraya Technological University (VTU)**, Class of 2028, CGPA **8.29/10**) in Bengaluru, Karnataka, India, featuring completed internship experience at **Bharat Electronics Limited (BEL), Bengaluru**.

## Folder Structure

```text
PortfolioWebsite/
├── index.html                  # Main portfolio page (9 sections + cross-links)
├── projects.html               # Dedicated Projects showcase page with category filters & modals
├── resume.html                 # Dedicated printable Curriculum Vitae / Resume page
├── biodata.html                # Dedicated printable Personal & Academic Bio-data page
├── vercel.json                 # Static Vercel deployment configuration & security headers
├── .gitignore                  # Excludes local Vercel metadata, logs, and OS artifacts
├── README.md                   # Project setup, BCSL504 summary & Vercel deploy guide
├── css/
│   └── style.css               # Shared Pure White & Royal Blue responsive styles + print styles
├── js/
│   └── script.js               # Shared jQuery 3.7.1 & JavaScript interactivity across all pages
└── assets/
    ├── favicon.svg             # Geometric SVG site favicon
    ├── hero-grid.svg           # Subtle SaaS backdrop grid pattern
    ├── profile-monogram.svg    # Geometric CSM monogram graphic
    ├── jquery-3.7.1.min.js     # Local jQuery 3.7.1 bundle for offline & local reliability
    └── resume-placeholder.txt  # Status note for disabled Download Resume button
```

## Multi-Page Architecture (BCSL504 Assignment 1)

- **`index.html`** — Main responsive portfolio featuring **Home**, **About Me**, **Education**, **Technical Skills**, **Projects**, **Internship Experience**, **Achievements**, **Resume**, and **Contact**.
- **`projects.html`** — Dedicated Projects page with jQuery category filters (`All (6)`, `AI / Machine Learning`, `Web Development`, `Software Applications`, `College Projects`) and **View Details** modals.
- **`resume.html`** — Professional, print-formatted Resume page featuring **Print Resume** (`window.print()`) and a disabled **Download Resume** button (**Latest Resume Coming Soon**) until an updated `8.29/10` PDF is supplied.
- **`biodata.html`** — Structured Personal & Academic Bio-data page with jQuery section filtering (`All Sections`, `Personal & Contact`, `Education`, `Technical Skills`, `Internship & Achievements`) and **Print Bio-data**, using strictly verified details without fabricated private data.

## Website Sections Included

1. **Home** — Hero introduction, View Resume & Explore Projects CTAs, verified GitHub (`github.com/chetansmetri-21`), LinkedIn (`linkedin.com/in/chetan-s-metri-6176a5335/`), and email links, plus interactive profile/project index card
2. **About Me** — Academic background, professional focus areas, and key credential tiles
3. **Education** — B.E. CSE at Sai Vidya Institute of Technology (VTU, 2028) and animated CGPA (8.29/10) indicator
4. **Technical Skills** — Filterable category cards covering Languages, Web Development, Databases, Core CS, AI/Data Engineering, and Developer Tools & Hardware
5. **Projects** — Filterable cards (`AI / Machine Learning`, `Web Development`, `Software Applications`, `College Projects`) with **View Details** modals and repository links:
   - **Weather Guard AI** (Ongoing development — [GitHub](https://github.com/chetansmetri-21/Weather-Guard-AI))
   - **ScamShield AI** (Completed — [GitHub](https://github.com/chetansmetri-cloud/ScamShield-AI))
   - **StudyHub** (Ongoing development — [GitHub](https://github.com/chetansmetri-21/studyhub))
   - **AgentBench** (Implemented — [GitHub](https://github.com/chetansmetri-21/AgentBench))
   - **JARVIS – AI Personal Assistant** (Academic / Under Development — [GitHub](https://github.com/chetansmetri-21/JARVIS_AI))
   - **SVIT College AI Chatbot** (Starter Repo / Academic Concept — [GitHub](https://github.com/chetansmetri-21/SVIT-Chatbot))
6. **Internship Experience** — Completed internship at Bharat Electronics Limited (BEL), Bengaluru (`23 September 2026 – 22 October 2026`)
7. **Achievements** — First Prize Hardware Hackathon (Smart Waste Segregation System), Google Cloud Skill Sprint 2026 (Rank #22), SahaayaAI HackGlobal 2026 Shortlisted, and Google Student Ambassador 2026
8. **Resume** — Structured profile summary, **View Resume** preview modal, print/save PDF support, and disabled **Download Resume** button (**Latest Resume Coming Soon**)
9. **Contact** — Direct email (`chetansmetri21@gmail.com`), Bengaluru location, verified GitHub and LinkedIn links, and client-side form validation with `mailto:` draft preparation (no backend email server configured)

## How to Run Locally

### Option 1: Using Python's Built-in Server (Recommended)

Open a terminal inside the `PortfolioWebsite` folder and run:

```powershell
python -m http.server 8080
```

Then open your browser to:

```text
http://localhost:8080
```

### Option 2: Using VS Code Live Server

1. Open the `PortfolioWebsite` folder in VS Code.
2. Install the **Live Server** extension (if not already installed).
3. Right-click `index.html` and select **Open with Live Server**.

### Option 3: Direct Local Preview

Double-click `index.html` to open it directly in any modern browser (Chrome, Edge, Firefox). Local jQuery and SVG assets are bundled inside `assets/`, so core interactivity works even without an internet connection.

## Deploying to Vercel

This project is pre-configured as a static site (`vercel.json` + `.gitignore`) ready for Vercel hosting:

1. Sign in to Vercel once from PowerShell inside `PortfolioWebsite`:
   ```powershell
   npx vercel login
   ```
2. Deploy to preview or production:
   ```powershell
   npx vercel --prod
   ```
   Or push this folder to a new GitHub repository and import it via `https://vercel.com/new`.

## Pending Items & Customization

- **Resume PDF**: No outdated (`8.53`) or fabricated PDF is linked. Once your updated `8.29/10` PDF is ready, place it at `assets/Chetan_S_Metri_Resume.pdf` and replace the disabled `#downloadResumeBtn` button in `index.html` with an active download link.
- **Repository Visibility**: All six projects link directly to their designated GitHub repositories (`Weather-Guard-AI`, `ScamShield-AI`, `studyhub`, `AgentBench`, `JARVIS_AI`, and `SVIT-Chatbot`). Ensure `Weather-Guard-AI` and `JARVIS_AI` are set to public when ready for external visitors.
- **Contact Form Backend**: Currently performs client-side validation only and prepares a `mailto:chetansmetri21@gmail.com` draft; connect a form service or backend API in `js/script.js` if direct submission is desired later.
