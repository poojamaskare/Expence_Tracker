# Expense Tracker

A full-stack expense tracking application built with Next.js, React, Tailwind CSS, Clerk authentication, and Drizzle ORM.

## Features

- 🔐 **Secure Authentication**: User authentication powered by Clerk
- 💰 **Expense Management**: Add, edit, and delete expenses
- 📊 **Categorization**: Organize expenses by categories
- 🔒 **Private Data**: Each user sees only their own expenses
- 📱 **Responsive Design**: Works seamlessly on all devices
- ⚡ **Modern Stack**: Built with Next.js 15, React 19, and TypeScript

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: Clerk
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon (Serverless PostgreSQL)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Clerk account ([clerk.com](https://clerk.com))
- A Neon database ([neon.tech](https://neon.tech))

### Installation

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd expense_tracker
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

   Fill in your environment variables in `.env.local`:
   ```env
   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key
   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
   NEXT_PUBLIC_CLERK_SIGN_IN_FORCE_REDIRECT_URL=/dashboard
   NEXT_PUBLIC_CLERK_SIGN_UP_FORCE_REDIRECT_URL=/dashboard

   # Database
   DATABASE_URL=your_neon_database_url
   ```

4. **Set up the database**:
   
   Push the database schema:
   ```bash
   npm run db:push
   ```

5. **Run the development server**:
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Management

- **Push schema to database**: `npm run db:push`
- **Open Drizzle Studio**: `npm run db:studio`

## Project Structure

```
expense_tracker/
├── app/
│   ├── api/
│   │   └── expenses/
│   │       ├── route.ts          # GET all expenses, POST new expense
│   │       └── [id]/
│   │           └── route.ts      # PUT update, DELETE expense
│   ├── dashboard/
│   │   └── page.tsx              # Protected dashboard page
│   ├── sign-in/
│   │   └── [[...sign-in]]/
│   │       └── page.tsx          # Sign in page
│   ├── sign-up/
│   │   └── [[...sign-up]]/
│   │       └── page.tsx          # Sign up page
│   ├── layout.tsx                # Root layout with ClerkProvider
│   ├── page.tsx                  # Landing page
│   └── globals.css               # Global styles
├── components/
│   ├── ExpenseForm.tsx           # Form to add/edit expenses
│   ├── ExpenseTable.tsx          # Table to display expenses
│   └── Header.tsx                # Navigation header
├── lib/
│   └── db/
│       ├── index.ts              # Database connection
│       └── schema.ts             # Drizzle schema definitions
├── middleware.ts                 # Clerk authentication middleware
├── drizzle.config.ts             # Drizzle configuration
└── package.json
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub

2. Import your repository to Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository

3. Configure environment variables:
   - Add all variables from `.env.local` to Vercel
   - Go to Project Settings → Environment Variables

4. Deploy:
   - Vercel will automatically build and deploy your application

### Database Setup for Production

1. Create a production database on [Neon](https://neon.tech)
2. Add the production `DATABASE_URL` to Vercel environment variables
3. Run database migrations:
   ```bash
   npm run db:push
   ```

## Features Explained

### Authentication
- Clerk handles all authentication flows
- Protected routes automatically redirect unauthenticated users
- User profile management included

### Expense Management
- **Add Expense**: Fill in amount, category, and optional description
- **Edit Expense**: Click "Edit" on any expense to modify it
- **Delete Expense**: Click "Delete" to remove an expense
- **Categories**: Pre-defined categories for easy organization

### Data Security
- All expenses are filtered by user ID
- Database queries ensure users only access their own data
- Clerk provides enterprise-grade security

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push database schema
- `npm run db:studio` - Open Drizzle Studio

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key | Yes |
| `CLERK_SECRET_KEY` | Clerk secret key | Yes |
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL` | Sign in page URL | Yes |
| `NEXT_PUBLIC_CLERK_SIGN_UP_URL` | Sign up page URL | Yes |

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you encounter any issues or have questions, please file an issue on GitHub.

---

Built with ❤️ using Next.js and modern web technologies.
