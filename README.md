# Olamilekan: website

React + Vite + TypeScript, styled with Tailwind CSS, animated with Framer Motion.

## Run it

```
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production files go to dist/
```

## Edit the words

Every fact on the site lives in `src/content.ts`: contact details, projects, prices, process steps and FAQ.
Change it there and every section updates. Nothing on the site is invented; keep it that way.

Still to do:
- Replace the Gmail address in `src/content.ts` with an email on your own domain.
- Add a photo of yourself and a line about your background (a new card in `src/components/Why.tsx`).
- Ask RG Prado for one sentence about working with you, and add it to the RG Prado card in `src/components/Work.tsx`.

## Where things are

- `src/components/Hero.tsx`: headline, laptop with the GracePlace screenshot, phone and floating notes
- `src/components/Work.tsx`: trade marquee and the three case studies
- `src/components/Why.tsx`: animated bento grid, adapted from "bento grid 01" by avanishverma4 on 21st.dev
- `src/components/Sections.tsx`: process, pricing, FAQ, contact and footer
- `src/assets/graceplace.jpg`: screenshot of graceplacewpg.ca

## Put it online

`npm run build`, then drag the `dist` folder onto Netlify (the same host as GracePlace) and connect your domain.
