# MLfloorplan Setup Guide

## Quick Start

This project has two main components:

### 1. Next.js Frontend (Required)
The frontend is already set up and running. It includes:
- Floor plan gallery and analysis tools
- Perplexity AI integration for analysis and design suggestions
- Blueprint generation interface

### 2. Python Backend (Optional)
For real blueprint generation, you need to run the Python backend:

\`\`\`bash
# Install dependencies
pip install -r requirements.txt

# Run the backend
python api_server.py
\`\`\`

The backend will start at `http://localhost:8000`

## Environment Variables

Add these to your Vercel project settings or `.env.local`:

\`\`\`
```
PERPLEXITY_API_KEY=your-perplexity-api-key-here
NEXT_PUBLIC_API_URL=http://localhost:8000
```
\`\`\`

## Features

### ✅ Working Without Backend
- Floor plan analysis with Perplexity AI
- Design suggestions
- Floor plan descriptions
- Image prompt generation

### ⚠️ Requires Backend
- Blueprint generation from prompts
- Uses mock data if backend is unavailable

## Troubleshooting

### "Unexpected token '<', "<!DOCTYPE"" Error
This means the Python backend is not running or not responding. The app will automatically use mock data for development.

**Solution:**
1. Start the Python backend: `python api_server.py`
2. Or continue using mock data for testing

### Perplexity API Errors
Make sure `PERPLEXITY_API_KEY` is set correctly in your environment variables.

**Check:**
1. Go to Vercel project settings → Environment Variables
2. Verify `PERPLEXITY_API_KEY` is set
3. Restart the development server

## Development

\`\`\`bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
\`\`\`

## Deployment

The project is ready to deploy to Vercel:

1. Push to GitHub
2. Connect to Vercel
3. Add environment variables:
   - `PERPLEXITY_API_KEY`
   - `NEXT_PUBLIC_API_URL` (if using a deployed backend)
4. Deploy

## Project Structure

\`\`\`
/app
  /api
    /analyze - Perplexity AI analysis endpoint
    /blueprints/generate - Blueprint generation endpoint
  /analyze - Floor plan analysis page
  /design-suggestions - Design suggestions page
  /generator - Blueprint generator page
  /page.tsx - Home page with gallery

/components
  /floor-plan-analyzer.tsx - Analysis component
  /floor-plan-gallery.tsx - Gallery display
  /blueprint-generator.tsx - Generator component
  /generator-form.tsx - Form for generation

/lib
  /perplexity-client.ts - Perplexity AI client
  /analysis-client.ts - Analysis API client
