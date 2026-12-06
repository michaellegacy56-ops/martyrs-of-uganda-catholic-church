# Public parish member sign-in setup

The public `/account` page supports three member sign-in methods:

- Google OAuth
- Email and password (email confirmation should be enabled)
- Phone number with an SMS one-time code (OTP)

This is a separate identity system from Payload CMS. Staff must continue to sign in at `/admin` using the individual Payload administrator accounts. A public Supabase member account does not create a Payload administrator and must never be used as an admin authorization check.

## 1. Create a Supabase project

1. Create a project at https://supabase.com/dashboard.
2. In **Project Settings → API**, copy the Project URL and the publishable key.
3. Add these values to your local `.env` file and to your deployment provider's environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
4. Keep secret/service-role keys private. They are not needed by this public sign-in UI and must never be prefixed with `NEXT_PUBLIC_`.
5. Redeploy/restart the website after setting environment variables.

The Supabase project is used for authentication. The existing Payload/PostgreSQL database remains the CMS database; the two systems are not automatically linked.

## 2. Configure email and password

In Supabase Dashboard → **Authentication → Providers → Email**:

1. Enable email sign-in.
2. Keep email confirmation enabled for production.
3. Configure the SMTP/email delivery settings before public launch. The default test email service is limited and is not suitable for a real parish launch.
4. Set the Site URL to the deployed parish website URL.
5. Add these Redirect URLs (replace the domain with the real website domain):
   - `http://localhost:3000/auth/callback`
   - `https://YOUR-DOMAIN/auth/callback`

The sign-up form requests a minimum eight-character password. Supabase should also be configured with sensible password and abuse-protection settings.

## 3. Configure Google sign-in

1. In Google Cloud Console, create or select a project and configure the OAuth consent screen.
2. Create an OAuth Client ID with application type **Web application**.
3. In Supabase Dashboard → **Authentication → Providers → Google**, enable Google and paste the Google Client ID and Client Secret.
4. Copy the Supabase callback URL shown on that provider settings page into Google's **Authorized redirect URIs**. It is usually `https://YOUR-PROJECT-REF.supabase.co/auth/v1/callback`.
5. Add the parish website origin to Google's authorized JavaScript origins, and ensure the `/auth/callback` URL is included in Supabase's redirect allow list.
6. Save both dashboards' settings and test sign-in with a real Google account.

Google Analytics is a separate feature; it is not the Google login provider.

## 4. Configure phone OTP / SMS

1. In Supabase Dashboard → **Authentication → Providers → Phone**, enable phone authentication.
2. Configure one of Supabase's supported SMS providers (for example Twilio or Vonage) with the provider credentials requested by Supabase.
3. Set an SMS template that clearly identifies the parish and includes the OTP placeholder required by the selected provider.
4. Test delivery to Ghanaian mobile networks before announcing phone sign-in. Sender ID registration, provider account approval, destination-country support, pricing and delivery times depend on the SMS provider and Ghana's carrier/regulatory requirements; do not assume delivery until a real test succeeds.
5. Users must enter phone numbers in international E.164 format, for example `+233...`.
6. Set conservative OTP rate limits and configure CAPTCHA/bot protection before public launch. SMS messages may incur charges.

Supabase's phone OTP flow sends a one-time code and verifies it before creating a signed-in session. If SMS is not configured, the phone form will not be able to deliver codes.

## 5. Security and launch checks

- Keep `/admin` on Payload's separate staff authentication system.
- Never grant Payload roles based on a Supabase member session or a user-editable profile field.
- Keep the Website Owner and Parish Priest as separate Super Admin records in Payload, with individual credentials.
- Configure production email delivery, Google OAuth, SMS, rate limits and CAPTCHA before promoting member registration.
- Add any future member-only database tables with Row Level Security policies. Do not expose service-role keys in browser code.
- Test email confirmation, Google callback, SMS delivery, OTP expiry, sign-out and session refresh on the deployed domain.

## 6. Local development

Install the added dependencies with `pnpm install`, copy `.env.example` to `.env`, set the two Supabase public environment variables, then run `pnpm dev` using the Node.js version specified in `package.json`. Without Supabase credentials, the `/account` page displays a setup notice rather than pretending authentication is active.
