# Quick Setup Guide

## Initial Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Move Project Images**
   Ensure your project images are in the correct location:
   ```bash
   # If images are in /Projects folder, move them to public:
   cp -r Projects public/Projects
   ```
   
   The structure should be:
   ```
   public/
     Projects/
       Workplace/
         Ankura/
           a.png, b.png, ...
         Oxane/
           ...
         Seismic/
           ...
         Tredence/
           ...
         Avendus/
           ...
         Velocity Cafeteria Screenshots/
           ...
       Commercial/
         (empty for now)
       Residential/
         (empty for now)
   ```

3. **Update Resume/CV**
   - Place your resume PDF in `/public/Vedanti Bhat Resume.pdf`
   - Or update the CV link in:
     - `/app/page.tsx` (line with CV download button)
     - `/app/contact/page.tsx` (line with CV download button)

4. **Update Email** (Optional)
   - Edit `/app/contact/page.tsx` to update the email address

5. **Run Development Server**
   ```bash
   npm run dev
   ```

## Project Structure Notes

- **Special Folder Mappings**: Some projects have different folder names than their titles:
  - "Velocity Common Cafeteria" → folder: "Velocity Cafeteria Screenshots"
  - "Seismic Hyderabad" → folder: "Seismic"
  
  These are handled automatically in `/lib/imagePaths.ts`

## Adding New Projects

1. Add images to `/public/Projects/[Category]/[ProjectFolder]/`
2. Update `/content/projects.json` with project metadata
3. The site will automatically pick up the new project

## Building for Production

```bash
npm run build
npm start
```

## Troubleshooting

- **Images not showing**: Check that images are in `/public/Projects/` and paths match exactly
- **3D scenes not loading**: Check browser console for WebGL errors. Fallback SVG will show if WebGL is unavailable
- **Smooth scroll not working**: Ensure Lenis is properly initialized (check console for errors)

