# TopRes AI

TopRes AI is a React-based neural recruitment workspace for ingesting resumes, comparing candidates with job descriptions, ranking applications, generating interview questions, drafting outreach, and auditing candidate similarity.

🚀 **Try the live demo:** [top-res-ai.vercel.app](https://top-res-ai.vercel.app)

## Features

- **Recruiter dashboard**: Configure the job description and manage uploaded candidate resumes.
- **Resume analysis**: Generate ATS, role-fit, experience, skill, and detailed breakdown scores.
- **Candidate ranking**: Rank candidates and shortlist the strongest matches.
- **Similarity audit**: Select multiple candidates to assess overlap and plagiarism risk.
- **Interview toolkit**: Generate role-specific technical and behavioral interview questions.
- **Outreach drafting**: Create a personalized email for a candidate.
- **Neural assistant**: Use natural-language commands such as “Shortlist top 3” or “Analytics summary.”
- **Candidate lab**: Let candidate users upload resumes from a dedicated interface.
- **Local demo accounts**: Sign in, register a user, and persist demo data in the browser.

## Tech Stack

- React 19
- TypeScript
- Vite
- React Router
- Tailwind CSS
- Recharts
- Framer Motion
- Lucide React
- Google Gemini API through `@google/genai`

## Routes

| Route | Description |
| --- | --- |
| `/` | Landing page |
| `/login` | Sign-in and registration |
| `/gateway` | Recruiter workspace |
| `/lab` | Candidate resume upload portal |
| `/admin` | Admin placeholder |

The application uses hash-based routing.

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Install

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Vite is configured to serve the application on `http://localhost:3000`.

### Build for production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Gemini Configuration

The app supports real Gemini analysis and includes deterministic mock responses for local development.

Create a `.env` file in the project root and add:

```dotenv
GEMINI_API_KEY=your_gemini_api_key
```

Development mode enables mock Gemini responses by default, so no API key is required for the demo. Real API calls are used when mock mode is disabled and a valid `GEMINI_API_KEY` is available.

> Never commit real API keys or `.env` files to source control.

## Demo Accounts

| Role | Username | Password |
| --- | --- | --- |
| Master recruiter | `admin` | `admin123` |
| Recruiter | `recruiter` | `recruiter123` |
| Candidate | `candidate` | `candidate123` |

Demo accounts and application data are stored in browser `localStorage`. These credentials are intended only for local demonstration; this project does not provide production authentication or secure server-side storage.

## Local Storage

The app currently stores data under the following browser keys:

- `topres_resumes`
- `topres_jd`
- `topres_users`
- `topres_current_user`

Clearing site data in the browser resets resumes, users, the job description, and the active session.

## Project Structure

```text
.
|-- App.tsx                 # Routes and main application screens
|-- components/
|   |-- ModernDashboard.tsx # Landing page
|   `-- UI.tsx              # Shared UI and analysis components
|-- services/
|   |-- geminiService.ts    # Gemini and mock AI integrations
|   `-- storage.ts          # Browser localStorage helpers
|-- constants.tsx           # Shared constants and defaults
|-- types.ts                # Domain type definitions
|-- index.tsx               # React entry point
|-- index.css               # Global styles
`-- vite.config.ts          # Vite configuration
```

## Notes

- Candidate file content is read in the browser and saved with demo metadata in `localStorage`.
- Gemini integration may need adaptation to the API version used in `@google/genai`.
- Authentication, authorization, and persistence should be replaced with a backend service before production use.
