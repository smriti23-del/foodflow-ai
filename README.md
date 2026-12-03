# FoodFlow AI

FoodFlow AI is an educational food-processing workflow explorer built with Next.js and the Google Gemini API.

## Requirements
- Node.js 20.9 or later (use a current supported LTS release)
- npm
- A Gemini API key from Google AI Studio

## Run locally
1. Open this folder in VS Code.
2. Open a terminal in the project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a file named `.env.local` in the project root (the same folder as `package.json`).
5. Add your key to `.env.local`:

   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

6. Start the development server:

   ```bash
   npm run dev
   ```

7. Open http://localhost:3000.

Never place the API key in client-side files such as `app/page.js` or `app/components/ProductForm.js`. Do not commit `.env.local` or share it publicly.

## Deploy
- Push the project source to a private or public Git repository (never commit `.env.local`).
- Import the repository into your hosting provider.
- Add `GEMINI_API_KEY` as a server-side environment variable in the hosting provider's project settings.
- Deploy using the default Next.js build settings.

## Important scope note
Generated workflows are educational starting points, not validated manufacturing specifications, regulatory advice, or a food-safety/HACCP plan. Confirm process design and safety requirements with qualified food technologists and applicable standards.
