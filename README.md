# Pulse by HVRS - Relationship Sentiment Analysis Platform

A sophisticated web application that showcases the Pulse by HVRS relationship sentiment analysis system, built with Next.js 15 and powered by Cosmic.

![Pulse by HVRS Banner](https://imgix.cosmicjs.com/59bf1c80-a99a-11f0-936e-dbe343b25d95-photo-1551288049-bebda4e38f71-1760521277574.jpg?w=1200&h=300&fit=crop&auto=format,compress)

## ✨ Features

- **Relationship Analytics Dashboard** - View comprehensive sync scores and emotional profiles
- **Analysis History** - Track relationship trends over time with beautiful visualizations
- **Interactive Data Visualization** - Charts, graphs, and emotional wheels
- **Chat Analysis Simulation** - Demo the upload and analysis workflow
- **Privacy-First Design** - Clear disclaimers and data retention policies
- **Help Resources** - Integrated mental health resources and crisis support
- **Mobile Responsive** - Optimized for all devices with smooth animations

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=68ef4e7664e3d59fd01a28b9&clone_repository=68ef52a264e3d59fd01a2909)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "1. Project Overview
App Name: pulse by hvrs 
Core Concept: A mobile application that analyzes chat logs (text) and call recordings (audio) to predict and visualize the perceived sentiment and emotional tone of a relationship. The output is presented as entertaining percentage scores and insights, with clear disclaimers about its non-clinical nature.

Target Audience: Adults interested in gaining a fun, data-driven perspective on their personal relationships.

Key Disclaimer: The app must be explicitly marketed as "For Entertainment Purposes Only." It is not a substitute for professional psychological advice or genuine human communication.

2. Core Functional Requirements
FR1: User Onboarding & Profile Management
FR1.1: User Registration & Login: Secure sign-up/sign-in using Email, Phone Number, or social logins (Google/Apple).

FR1.2: Profile Creation: Users can create a basic profile (Name, optional photo).

FR1.3: Disclaimer Acknowledgment: A mandatory, unskippable screen during onboarding where users must agree to the Terms of Service and Privacy Policy, acknowledging the app's entertainment-only purpose and data usage policies.

FR2: Chat Analysis Module (Text-Based)
This is the primary feature. The user provides a chat export, and the app analyzes it.

FR2.1: Chat Input Methods:

File Upload: Import a .txt or .zip file from a WhatsApp (or other platform) chat export.

Manual Text Paste: A fallback option for users to paste chat text directly into a text box.

Screenshot OCR (Advanced): Use Optical Character Recognition (OCR) to extract text from uploaded chat screenshots.

FR2.2: Chat Parsing & Sanitization:

Identify and separate participants (User A, User B).

Remove timestamps, system messages, and emojis (for initial text analysis, see FR2.4).

Structure the data into a readable format for the analysis engine (sender, message, timestamp).

FR2.3: Sentiment Analysis Engine:

Integrate a Natural Language Processing (NLP) library (e.g., Google's Natural Language API, IBM Watson, or an open-source alternative).

Analyze each message to assign a sentiment score (e.g., -1 for very negative, +1 for very positive).

Analyze for emotional tones (Joy, Sadness, Anger, Trust, Anticipation, etc.).

FR2.4: Advanced Linguistic Analysis:

Word & Phrase Scoring: Maintain a database of relationship-relevant keywords (e.g., "love," "miss you," "hate," "whatever," "sorry") with weighted scores.

Emoji & Sticker Interpretation: Analyze emojis and common stickers (e.g., ❤️, 😊, 😠, 🙄) to contribute to the sentiment score.

Conversation Dynamics:

Response Time: Calculate average time between messages for each participant.

Message Length: Analyze the average length of messages from each participant.

Initiator Score: Track who starts conversations more frequently.

FR3: Call Analysis Module (Audio-Based)
FR3.1: Call Recording Upload: Allow users to upload an audio file of a call (with strict guidelines on consent and legality).

FR3.2: Audio Processing:

Convert speech to text using a Speech-to-Text (STT) API (e.g., Google Speech-to-Text).

FR3.3: Audio-Specific Analysis:

Run the transcribed text through the Sentiment Analysis Engine (FR2.3).

Voice Tone Analysis (Advanced): Use specialized audio analysis APIs (e.g., Beyond Verbal) to detect emotional nuances from tone of voice (e.g., stress, excitement, warmth), independent of the words spoken.

FR4: Results & Visualization Dashboard
FR4.1: "Sync Score" (The Main Percentage): A single, overarching percentage score that summarizes the overall perceived health/positivity of the relationship. This is a weighted composite of:

Average sentiment scores.

Positive keyword density.

Conversation dynamics metrics.

FR4.2: Detailed Breakdown:

Sentiment Over Time Graph: A timeline chart showing how the sentiment fluctuated throughout the chat/call.

Emotional Profile Wheel: A visual wheel showing the dominant emotions detected for each participant.

Key Moments: Highlight specific messages or moments in the call that were peaks (very positive) or valleys (very negative) in the analysis.

Dynamic Insights: Auto-generated, non-judgmental textual insights like: "You both use a lot of positive emojis," or "The conversation tends to be more positive in the evenings."

FR5: History & Comparison
FR5.1: Analysis History: Save previous analyses (anonymized) for the user to review.

FR5.2: Trend Analysis: Allow users to compare multiple analyses of the same relationship over time to see if the "Sync Score" is trending up or down.

3. Non-Functional Requirements (NFRs)
NFR1: Performance: The app should feel snappy. Analysis of a 1000-message chat should not take more than 10-15 seconds.

NFR2: Security & Privacy (CRITICAL):

Data in Transit: All data transferred between the app and servers must be encrypted using HTTPS/TLS.

Data at Rest: All user data (chats, recordings) must be encrypted on the server. Ideally, data should be anonymized and purged after a short period (e.g., 30 days).

Local Processing Option: A major privacy feature would be to perform all analysis locally on the user's device, never sending data to a cloud server. This is more secure but technically challenging for complex AI models.

NFR3: Usability: The UI/UX must be intuitive, clean, and engaging. The complex analysis should be presented in a simple, visually appealing way.

NFR4: Scalability: The backend architecture should be able to handle a growing number of users and computationally intensive analysis tasks.

4. Ethical & Legal Considerations
EC1: Consent & Legality: The app must include prominent warnings that recording conversations without the consent of all parties may be illegal in many jurisdictions. The onus is on the user to ensure they are acting legally.

EC2: Data Misuse Prevention: Implement measures to prevent bulk uploading or use for harassment. Consider rate-limiting analyses per user.

EC3: Emotional Safety: Include resources and links to mental health help (e.g., crisis hotlines) if the app detects highly negative or potentially harmful content.

EC4: Transparency: Clearly explain in the privacy policy what data is collected, how it is used, who it is shared with (e.g., third-party APIs like Google NLP), and how it is stored.

5. Technical Architecture Overview
Frontend (Mobile): React Native or Flutter for cross-platform development. Native (Swift/Kotlin) for maximum performance.

Backend Server (API): Node.js, Python (Django/Flask), or Go. Handles user authentication, request routing, and business logic.

AI/ML Services:

Text Analysis: Google Cloud Natural Language, IBM Watson NLU, or a custom model with Hugging Face transformers.

Speech-to-Text: Google Speech-to-Text, AWS Transcribe.

OCR: Google ML Kit, Tesseract OCR.

Database:

Primary Database: A relational database like PostgreSQL for user data and metadata.

Cache: Redis for storing temporary analysis data and improving performance.

Cloud Storage: AWS S3 or Google Cloud Storage for securely storing uploaded chat files and call recordings (if not processed locally).

Conclusion
Building "Sentiment Sync" is a complex project that sits at the intersection of advanced AI, robust mobile development, and sensitive ethical considerations. The key to success is not just technical execution but also building a foundation of trust with users through transparent practices and a clear commitment to their privacy and emotional well-being."

### Code Generation Prompt

> Build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies

- **Framework**: Next.js 15.1.0 (App Router)
- **CMS**: [Cosmic](https://www.cosmicjs.com/docs)
- **Styling**: Tailwind CSS with custom animations
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **TypeScript**: Full type safety
- **Deployment**: Optimized for Vercel/Netlify

## 🚀 Getting Started

### Prerequisites

- Node.js 18.0 or higher
- Bun package manager
- Cosmic account with configured bucket

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd pulse-by-hvrs
```

2. Install dependencies
```bash
bun install
```

3. Configure environment variables
```bash
cp .env.example .env.local
```

Add your Cosmic credentials:
```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key  # Optional
```

4. Run the development server
```bash
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## 📚 Cosmic SDK Examples

### Fetching Analyses
```typescript
const response = await cosmic.objects
  .find({ type: 'analyses' })
  .props(['title', 'slug', 'metadata'])
  .depth(2);
```

### Creating New Analysis
```typescript
await cosmic.objects.insertOne({
  type: 'analyses',
  title: 'New Analysis',
  metadata: {
    sync_score: 85,
    sentiment_breakdown: { positive: 70, neutral: 20, negative: 10 }
  }
});
```

## 🔗 Cosmic CMS Integration

This application is fully integrated with Cosmic CMS, utilizing the following Object Types:

- **Users** - User profiles and preferences
- **Analyses** - Chat and call analysis results
- **Relationships** - Tracked relationships and trends
- **Insights** - Generated insights from analyses
- **Conversations** - Uploaded chat data
- **Terms & Policies** - Legal disclaimers
- **Help Resources** - Mental health support

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Deploy to Netlify

1. Push your code to GitHub
2. Connect to Netlify
3. Configure build settings:
   - Build command: `bun run build`
   - Publish directory: `.next`
4. Add environment variables
5. Deploy

## 📄 License

This project is for demonstration purposes and is marked as "For Entertainment Purposes Only."

---

Built with ❤️ using [Cosmic](https://www.cosmicjs.com)
<!-- README_END -->