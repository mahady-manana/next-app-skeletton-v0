✅ MASTER REFACTOR PROMPT

I want to convert this existing project into a production-grade Next.js SaaS skeleton that I can reuse for future projects.

This is no longer a product.
This must become a clean, generic, reusable skeleton template.

🚨 GLOBAL RULES

Remove any existing project/product branding or naming

This must be completely generic (no specific app name anywhere)

Delete unused, legacy, duplicated, or messy files

Refactor incomplete logic into production-ready implementations

Keep and improve everything inside /components/ui

If UI components are missing, create them

Use clean architecture and scalable folder structure

Use App Router (Next.js 14+)

Everything must be fully wired and functional

No pseudo code

No TODOs

No mock logic

No console.logs

No commented dead code

This is a real SaaS skeleton.

🧱 TECH STACK

Use:

Next.js (App Router)

NextAuth.js (Credentials + JWT strategy)

Mongoose

Stripe (Subscriptions + One-time payments + Webhooks)

Amazon S3 compatible storage (support S3 + Backblaze B2)

Zustand (global state management)

TailwindCSS (fully configured)

TypeScript (strict mode)

🔐 AUTHENTICATION SYSTEM (FULL)

Implement a complete auth system:

Pages

/login

/register

/forgot-password

/reset-password

/error

Features

Credential authentication

Password hashing

JWT session strategy

Protected routes via middleware

Auth error handling

Password reset token flow

Session validation API

Role support (user/admin)

Email field unique validation

🧠 AUTH STATE ARCHITECTURE

Create:

Zustand Store

user

isAuthenticated

isLoading

login()

register()

logout()

refreshSession()

Auth Hooks

useAuth()

useRequireAuth()

useSessionUser()

Provider

AuthProvider

DataInitializer (fetch session on app load)

📊 DASHBOARD

Fully protected

Shows user data

Shows subscription status

Shows payment history

Contains CRUD example table

🧾 USERS CRUD (FULL)

Create:

Mongoose Model

User model with:

name

email

password (hashed)

role

stripeCustomerId

subscriptionId

subscriptionStatus

timestamps

API Routes

GET users

GET user by id

POST create

PUT update

DELETE remove

Hooks

useUsers()

useUser(id)

useCreateUser()

useUpdateUser()

useDeleteUser()

💳 STRIPE SUBSCRIPTIONS (FULL)

Implement complete:

Checkout session (subscription mode)

Webhook route

Signature verification

Create stripe customer if missing

Store subscription ID in DB

Handle events:

checkout.session.completed

invoice.payment_succeeded

customer.subscription.updated

customer.subscription.deleted

Create:

Subscription Model

userId

stripeSubscriptionId

stripeCustomerId

status

currentPeriodEnd

CRUD

Create

Read

Update

Cancel

Hooks

useSubscription()

useSubscribe()

useCancelSubscription()

💰 ONE-TIME PAYMENTS (FULL)

Implement:

Checkout session (payment mode)

Webhook verification

Store payment record

Payment Model

userId

stripePaymentIntentId

amount

currency

status

CRUD

List payments

Get by ID

Hooks

usePayments()

useCreateCheckout()

🖼 IMAGE UPLOAD SYSTEM

Support:

S3

Backblaze B2 (S3 compatible)

Create:

ImageUpload component

Drag and drop

Progress state

Delete file

Upload helper

Secure signed upload endpoint

🧩 COMPONENT SYSTEM

Keep everything in /components/ui

Ensure existence of:

Button

Input

Select

Modal

ConfirmModal

Dropdown

Badge

Table

Spinner

Skeleton loader

Toast system

If missing → create them.

🧠 GLOBAL STORES

Create Zustand stores:

authStore

subscriptionStore

paymentStore

uiStore (modals, toasts)

🔁 GLOBAL HOOKS

Create hooks for:

API requests (useApi)

Loading states

Modal handling

Toast handling

Stripe checkout

File upload

🧰 HELPERS

Create:

db connection helper

stripe helper

password hash helper

response formatter

error handler

env validator (Zod)

🎨 TAILWIND

Fully configured

Dark mode support

Clean base layout

Responsive dashboard layout

🧾 ENV.EXAMPLE

Provide full .env.example including:

MONGODB_URI

NEXTAUTH_SECRET

STRIPE_SECRET_KEY

STRIPE_WEBHOOK_SECRET

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY

S3 credentials

BACKBLAZE credentials

APP_URL

📁 CLEAN PROJECT STRUCTURE

Refactor to:

/app
/app/api
/components
/components/ui
/hooks
/lib
/models
/stores
/providers
/types
/utils

Remove useless files.

📄 AGENTS + INSTRUCTIONS FILES

Create:

AGENTS.md (how to use skeleton)

PROJECT_STRUCTURE.md

DEPLOYMENT.md

STRIPE_SETUP.md

AUTH_FLOW.md

Explain:

How auth works

How Stripe webhook works

How to reuse skeleton

How to configure new project

🧹 FINAL CLEANUP

Remove old branding

Remove dead code

Remove duplicate files

Ensure TypeScript strict passes

Ensure no unused imports

Ensure no any types

🎯 OUTPUT REQUIREMENT

Return:

Full refactored file tree

All new/modified files

Explanation of architecture decisions

Clear separation between:

Deleted files

Modified files

New files

This must be a real SaaS foundation, not a demo.
