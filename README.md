# Aleenalaimonmaliackal

Design my personal e-portfolio for Aleena L Maliackal — Business-Minded Technologist with a minimal, classy, premium, and professional aesthetic. Avoid flashy gradients, excessive animations, clutter, and generic templates.

DESIGN & TYPOGRAPHY
- Use a clean editorial layout with generous whitespace, subtle borders, elegant spacing, and refined details.
- Fonts: Inter for body text and DM Sans for headings. Use consistent font sizes and excellent readability.
- Make the UI intuitive, accessible, fast, and fully responsive across mobile, tablet, and desktop.
- Use subtle hover effects and smooth scrolling, with a clean navigation bar.

CUSTOMIZATION OPTIONS
- Add a working Light Mode / Dark Mode toggle.
- Add a theme color selector with at least 3 palettes:
  1. Midnight Navy + White
  2. Forest Green + Warm Ivory
  3. Burgundy + Soft Beige
- Update buttons, links, highlights, and accents dynamically when the user changes themes.
- Keep the selected mode and color theme after refreshing the page using local storage.

PORTFOLIO SECTIONS
1. Hero: Name, tagline, short introduction, profile photo placeholder, “Explore My Work” and “Download Resume” buttons.
2. About: PGDM (Global) student at Muthoot Business School with a BCA background, interested in business analytics, operations, and strategy.
3. Education: PGDM (Global), Muthoot Business School (2026–2028); BCA, SRM Institute of Science & Technology (2023–2026), GPA 9.36; school education.
4. Experience: Business Analyst Intern — The Muthoot Group; Learning & Development Intern - Muthoot Management Academy (Ongoing) ; Content Writer Intern — Kshithiksha Foundation; Business Representative — Kalpadakkal Constructions. Show dates, responsibilities, and key achievements in a clean timeline.
5. Projects: Minimal project cards with descriptions, technologies, and links. Use placeholders where details are unavailable.
6. Skills: Data analysis, Excel, Google Sheets, business performance analysis, project management, stakeholder management, reporting, communication, and leadership.
7. Certifications: Include all certifications and ongoing courses listed in my resume.
8. Contact: Clickable email, phone, LinkedIn, and a simple contact form.

FOOTER & FUNCTIONALITY
Include social links, a back-to-top option, functional navigation, and a downloadable resume PDF. Use my resume for accurate content. My email is aleenalaimon2025@gmail.com and phone is +91 8089809775.

Use placeholders for my LinkedIn www.linkedin.com/in/aleenalaimon, photo, and unavailable project details. Do not fabricate information. Build a complete, polished website with reusable components and working theme controls, not just a static mockup.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://aleenalaimonmaliackal.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d451b03a-99b3-4d92-b917-2a9e054c3cbb).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Portfolio redesign

This version uses a custom Burgundy & Rose Gold luxury-editorial theme, a split-screen profile hero, responsive hybrid navigation, light/dark mode, animated skill indicators, expandable project cards, document view/download cards, social links, and a floating back-to-top control. Existing portfolio sections and their content remain in `src/lib/content.ts` and `src/routes/index.tsx`.

### Personalise social links

Edit the `PROFILE` object in `src/lib/content.ts`. The LinkedIn and GitHub URLs are configured there; replace either URL if needed.

### Documents

The three downloadable PDFs are in `public/`: `Aleena_Resume.pdf`, `Aleena_Internship_Report_Muthoot_Finance.pdf`, and `Setu_Project_Report.pdf`.
