# Secrecy

An anonymous messaging platform built with Next.js, allowing users to send and receive messages without revealing their identity. Share your unique link and discover what others have to say about you.

# live link

[Secrecy](https://secrecy-x47r.onrender.com)

## Features

- **Anonymous Messaging**: Send messages without revealing your identity
- **Secure**: Privacy-focused with robust authentication and data protection
- **Simple Interface**: Easy-to-use platform with a clean, intuitive design
- **User Dashboard**: Manage your messages and settings
- **Email Verification**: Secure user registration with email verification
- **Message Management**: Accept, view, and delete messages
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js
- **Database**: MongoDB with Mongoose
- **Email Service**: Resend
- **UI Components**: Radix UI, Lucide React
- **Validation**: Zod
- **AI Integration**: AI SDK (OpenAI, Google)

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB database
- Email service account (Resend)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd secrecy
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root directory and add the following environment variables:
   ```env
MONGODB_URI=
RESEND_API_KEY=
NEXTAUTH_SECRET=
OPENAI_API_KEY=
GOOGLE_GENERATIVE_AI_API_KEY=
SMTP_PASS=
SMTP_USER=
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Usage

1. **Sign Up**: Create an account with your email and choose a unique username.
2. **Verify Email**: Check your email for a verification link.
3. **Sign In**: Log in to your account.
4. **Share Your Link**: Your unique link is `http://localhost:3000/u/[your-username]`.
5. **Receive Messages**: Others can send you anonymous messages via your link.
6. **Manage Messages**: View, accept, or delete messages in your dashboard.

## API Endpoints

- `POST /api/signup` - User registration
- `POST /api/auth/[...nextauth]` - Authentication
- `POST /api/send-messages` - Send anonymous message
- `GET /api/get-messages` - Retrieve user messages
- `POST /api/acceptmessages` - Toggle message acceptance
- `DELETE /api/delete-message` - Delete a message

## Project Structure

```
src/
├── app/                 # Next.js app router pages
│   ├── (app)/          # Main app pages
│   ├── (auth)/         # Authentication pages
│   └── api/            # API routes
├── components/         # Reusable UI components
├── context/            # React context providers
├── helpers/            # Utility functions
├── lib/                # Library configurations
├── models/             # Database models
├── schemas/            # Validation schemas
└── types/              # TypeScript type definitions
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with [Next.js](https://nextjs.org)
- UI components from [Radix UI](https://www.radix-ui.com)
- Icons from [Lucide React](https://lucide.dev)
