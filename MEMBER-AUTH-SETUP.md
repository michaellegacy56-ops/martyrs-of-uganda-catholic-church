
# Public parish member sign-in setup

The public `/account` page supports member registration and sign-in using:

- Email and password
- Email confirmation
- Forgotten-password recovery by email
- Password updates through a secure recovery link

This is a separate identity system from Payload CMS. Staff must continue to sign in at `/admin` using their individual Payload administrator accounts. A public Supabase member account does not create a Payload administrator and must never be used as an admin authorization check.

## 1. Create a Supabase project

1. Create a project at https://supabase.com/dashboard.
2. In **Project Settings → API**, copy the Project URL and the publishable key.
3. Add these values to your local `.env` file and deployment provider's environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
4. Keep secret/service-role keys private. They are not needed by the public sign-in UI and must never be prefixed with `NEXT_PUBLIC_`.
5. Restart or redeploy the website after setting environment variables.

The Supabase project is used for member authentication. The existing Payload/PostgreSQL database remains the CMS database. The two systems are not automatically linked.

## 2. Configure email and password

In Supabase Dashboard → **Authentication → Providers → Email**:

1. Enable email sign-in.
2. Keep email confirmation enabled for production.
3. Configure SMTP/email delivery before public launch. The default test email service is limited and is not suitable for a real parish launch.
4. Set the Site URL to the deployed parish website URL.
5. Add these Redirect URLs, replacing the domain with the real website domain:
   - `http://localhost:3000/auth/callback`
   - `http://localhost:3000/account/reset-password`
   - `https://YOUR-DOMAIN/auth/callback`
   - `https://YOUR-DOMAIN/account/reset-password`

The registration form requires a minimum eight-character password. Configure sensible password and abuse-protection settings in Supabase.

## 3. Password recovery

The `/account` page includes a **Forgot password?** option.

When a member requests a reset:

1. The website asks Supabase to send a password recovery email.
2. The member opens the recovery link.
3. Supabase redirects the member through `/auth/callback`.
4. The member is directed to `/account/reset-password`.
5. The member enters and confirms a new password.

Ensure the recovery redirect URLs are allowed in Supabase's redirect settings. Configure email templates so members can recognize genuine parish password recovery emails.

## 4. Security and launch checks

- Keep `/admin` on Payload's separate staff authentication system.
- Never grant Payload roles based on a Supabase member session or a user-editable profile field.
- Keep the Website Owner and Parish Priest as separate Super Admin records in Payload, with individual credentials.
- Configure production email delivery, password policies, rate limits and CAPTCHA/bot protection before promoting member registration.
- Add any future member-only database tables with Row Level Security policies.
- Never expose service-role keys in browser code.
- Test registration, email confirmation, sign-in, password recovery, password updates, sign-out and session refresh on the deployed domain.

## 5. Local development

Install dependencies with `pnpm install`, copy `.env.example` to `.env`, set the two Supabase public environment variables, then run `pnpm dev` using the Node.js version specified in `package.json`.

Without Supabase credentials, the `/account` page displays a setup notice rather than pretending authentication is active.
