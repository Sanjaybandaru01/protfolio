# Bandaru Sanjay — Developer Portfolio

Personal portfolio website for **Bandaru Sanjay**, a third-year B.Tech Computer Science (AI & Machine Learning) undergraduate interested in **AI Engineering**, **Data Engineering**, and **Full-Stack Development**.

**Live Site:** [protfolio-eta-blond.vercel.app](https://protfolio-eta-blond.vercel.app)

---

## Features & Sections

- **Hero & Resume Preview** — Dynamic IST clock, quick academic/internship highlights, integrated portrait framing, and a **View / Save Resume** action (downloads `public/resume.pdf` when present or opens a built-in printable resume modal).
- **About Me** — Overview of interests (**AI Engineer**, **Data Engineer**, **Full-Stack Developer**), background, career goals, and contact information.
- **Technical Skills** — Categorized stack covering Programming Languages, Frontend & Web UI, Backend & APIs, Databases, AI & Machine Learning concepts/algorithms, and CS Fundamentals.
- **Selected Projects** — Showcases *Agentic AI Debate Coach* (Infosys Springboard internship), *Object Rental System* (Best Project Idea Award), and *Movie Hub — Recommendation System*.
- **Experience & Education Timeline** — Academic and internship milestones.
- **Achievements** — Awards, internship delivery, and academic honors.
- **Contact Form** — Client-side validated contact form wired to **Web3Forms** (`VITE_WEB3FORMS_KEY`) for direct inbox delivery, with automatic `mailto:` fallback and one-click email copy.

---

## Tech Stack

- **Frontend:** React 18, Vite 5
- **Styling:** Tailwind CSS 3, PostCSS, custom dark editorial theme (`Archivo`, `Instrument Sans`, `JetBrains Mono`)
- **Animations & Icons:** Framer Motion, Lucide React
- **Contact Delivery:** Web3Forms API (`mailto:` fallback)
- **Hosting:** Vercel

---

## Project Structure

```text
protfolio/
├── public/
│   ├── portrait.jpg              # Hero portrait photo
│   ├── portrait-sanjay.svg       # Fallback/vector portrait asset
│   └── projects/                 # Project preview SVGs
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Achievements.jsx
│   │   ├── Contact.jsx
│   │   ├── Cursor.jsx
│   │   ├── Hero.jsx
│   │   ├── Media.jsx
│   │   ├── Nav.jsx
│   │   ├── Projects.jsx
│   │   ├── ResumeModal.jsx
│   │   ├── Reveal.jsx
│   │   ├── Stack.jsx
│   │   └── Timeline.jsx
│   ├── App.jsx
│   ├── data.js                   # Centralized profile, skills, projects & timeline data
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/Sanjaybandaru01/protfolio.git
   cd protfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables (optional, for direct contact form delivery)**
   Create a `.env.local` file in the project root and add your [Web3Forms](https://web3forms.com/) access key:
   ```env
   VITE_WEB3FORMS_KEY=your_web3forms_access_key
   ```
   *(Without this key, the contact form falls back to opening the visitor's default email client.)*

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Build & preview production bundle**
   ```bash
   npm run build
   npm run preview
   ```

---

## Customization

- Update personal details, skills, projects, timeline entries, and achievements in `src/data.js`.
- Replace `public/portrait.jpg` and assets in `public/projects/` with your own images.
- Add `public/resume.pdf` if you want the **View / Save Resume** button to trigger a direct PDF download instead of the printable modal.
- Update `<title>` and Open Graph meta tags in `index.html`.

---

## Contact

- **GitHub:** [@Sanjaybandaru01](https://github.com/Sanjaybandaru01)
- **LinkedIn:** [Sanjay Bandaru](https://www.linkedin.com/in/sanjay-bandaru-84040033b/)
- **Email:** bandarusanjaysunny@gmail.com
