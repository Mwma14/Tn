# AI Thumbnail Generator

## Overview
An AI-powered thumbnail generator built with React, Vite, TypeScript, Google Gemini AI, and Clerk authentication. This application allows users to upload images and generate eye-catching YouTube thumbnails with customizable styles, text overlays, and AI-powered editing.

## Project Structure
- **Frontend**: React + Vite application running on port 5000
- **AI Service**: Google Gemini API for image generation and editing
- **Authentication**: Clerk for user authentication
- **Data Storage**: localStorage for thumbnail metadata (PostgreSQL not available)

## Recent Changes (November 12, 2025)
1. Migrated project from GitHub import to Replit environment
2. Updated Vite configuration to use port 5000 for Replit compatibility
3. Replaced MCP database service with localStorage solution
4. Configured workflow for frontend server
5. Added TypeScript configuration for Vite client types
6. Created index.css file for base styling

## Configuration

### Required Environment Variables
- `GEMINI_API_KEY`: Google Gemini API key for AI image generation
- `VITE_CLERK_PUBLISHABLE_KEY`: Clerk publishable key for authentication (should start with `pk_test_` or `pk_live_`)

All API keys are properly configured and working.

### Getting API Keys
1. **Gemini API Key**: Get from [Google AI Studio](https://aistudio.google.com/apikey)
2. **Clerk Publishable Key**: Get from [Clerk Dashboard](https://clerk.com/)

## Development
- Run command: `npm run dev`
- Server runs on port 5000
- Hot module replacement enabled

## Known Issues
- WebSocket connection warning for HMR (doesn't affect functionality)
- Tailwind CSS CDN warning (should be replaced with PostCSS plugin for production)

## Architecture Notes
- Uses localStorage instead of PostgreSQL database due to environment limitations
- Clerk authentication integrated for user management
- Gemini 2.5 Flash Image model for thumbnail generation and editing
