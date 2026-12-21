# Portfolio

My personal portfolio: [andrxw-portfolio.vercel.app](https://andrxw-portfolio.vercel.app/)

It shows my projects (a sepsis prediction case study first, then web apps), skills, activities and education.

## Tech stack

React 19, TypeScript, Vite, Tailwind CSS 4 and Framer Motion. Deployed on Vercel.

## Run it locally

```bash
npm install
npm run dev
```

Build for production with `npm run build`.

## Structure

```
src/
  App.tsx                          page layout
  components/
    ProfileComponent.tsx           name, role and links (left column)
    InformationComponent.tsx       about, projects, skills, activities, education
    SepsisChart.tsx                bar chart of the sepsis results
    ui/                            small shared components
  assets/                          images
```
