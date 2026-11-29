# Update and publish the portfolio

## Run locally

1. Open this project folder in VS Code.
2. In the terminal, run `npm.cmd install` (PowerShell on Windows).
3. Run `npm.cmd run dev`.
4. Open the local URL printed by Vite and check the images, certificate previews, navigation and mobile layout.

## Push the changes to GitHub

This project is synced with the private repository `azkdlin/aleenalaimonmaliackal` on the `main` branch. After copying these updated files into your local repository:

1. Open the Source Control panel in VS Code.
2. Review the changed files.
3. Commit the changes with a message such as `Redesign portfolio — luxury editorial`.
4. Push/sync the `main` branch to GitHub.

## Publish the updated Lovable site

The project was created in Lovable and its README identifies the existing live app as `https://aleenalaimonmaliackal.lovable.app`. After the GitHub push syncs to Lovable, open the project in Lovable, check Preview, then use **Publish** to publish the latest version.

## Important

The image files are now stored in `src/assets` and imported directly by the app. Do not replace these imports with Lovable-only `/__l5e/assets-v1/...` URLs; those URLs are not portable to a normal local build. The resume, internship report and Setu project report are stored in `public/` and linked in the Documents & Reports section.

## Edit your social links

The LinkedIn and GitHub links are configured in `src/lib/content.ts` inside `PROFILE`. Update `github` if your preferred GitHub profile URL differs.
