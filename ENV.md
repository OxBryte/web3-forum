# Environment Variables Documentation

This document outlines all the environment variables required for this project.

## Frontend Environment Variables (`.env.local` or `.env`)

These variables are used by Vite and must be prefixed with `VITE_` to be accessible in the frontend code.

Create a `.env.local` file in the root directory with the following variables:

```env
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Site URL (Optional - has default fallback)
VITE_SITE_URL=https://your-domain.com
```

### Details:

- **VITE_SUPABASE_URL**: Your Supabase project URL (found in Supabase Dashboard > Settings > API)
- **VITE_SUPABASE_ANON_KEY**: Your Supabase anonymous/public key (found in Supabase Dashboard > Settings > API)
- **VITE_SITE_URL**: Your application's base URL (optional, defaults to `https://afatestweb.vercel.app`)

## Supabase Edge Functions Environment Variables

These variables need to be configured in your **Supabase Dashboard** under **Project Settings > Edge Functions > Secrets**.

### Required Secrets:

```env
# Supabase Configuration
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
SUPABASE_ANON_KEY=your_supabase_anon_key

# Telegram Bot Configuration
TELEGRAM_BOT_TOKEN=your_telegram_bot_token

# JWT Secrets (for authentication)
APP_JWT_SECRET=your_jwt_secret_for_wallet_login
AFA_JWT_SECRET=your_jwt_secret_for_telegram_login

# Blockchain Verifier Private Keys
OP_SEPOLIA_VERIFIER_PK=your_optimism_sepolia_verifier_private_key
BASE_SEPOLIA_VERIFIER_PK=your_base_sepolia_verifier_private_key

# API Keys for External Services
ETHERSCAN_API_KEY=your_etherscan_api_key
BSCSCAN_API_KEY=your_bscscan_api_key
```

### Details:

#### Supabase Configuration

- **SUPABASE_URL**: Your Supabase project URL (same as VITE_SUPABASE_URL)
- **SUPABASE_SERVICE_ROLE_KEY**: Your Supabase service role key (found in Supabase Dashboard > Settings > API) - ⚠️ **Keep this secret!**
- **SUPABASE_ANON_KEY**: Your Supabase anonymous/public key (same as VITE_SUPABASE_ANON_KEY)

#### Telegram Bot

- **TELEGRAM_BOT_TOKEN**: Token from [@BotFather](https://t.me/botfather) for your Telegram bot

#### JWT Secrets

- **APP_JWT_SECRET**: Secret key for signing JWT tokens in wallet login (use a strong random string)
- **AFA_JWT_SECRET**: Secret key for signing JWT tokens in Telegram login (use a strong random string)

#### Blockchain Verifier Keys

- **OP_SEPOLIA_VERIFIER_PK**: Private key of the wallet used to sign mint signatures for Optimism Sepolia network (chainId: 11155420)
- **BASE_SEPOLIA_VERIFIER_PK**: Private key of the wallet used to sign mint signatures for Base Sepolia network (chainId: 84532)

#### External API Keys

- **ETHERSCAN_API_KEY**: API key from [Etherscan](https://etherscan.io/apis) for gas price data
- **BSCSCAN_API_KEY**: API key from [BscScan](https://bscscan.com/apis) for BSC gas price data

## Setup Instructions

### 1. Frontend Environment Setup

1. Create a `.env.local` file in the root directory:

   ```bash
   touch .env.local
   ```

2. Add the required variables (see Frontend Environment Variables section above)

3. Restart your Vite dev server after making changes:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

### 2. Supabase Edge Functions Secrets Setup

1. Go to your Supabase Dashboard
2. Navigate to **Project Settings** > **Edge Functions** > **Secrets**
3. Add each secret one by one using the Supabase CLI or Dashboard:

   Using Supabase CLI:

   ```bash
   supabase secrets set SUPABASE_URL=your_value
   supabase secrets set SUPABASE_SERVICE_ROLE_KEY=your_value
   # ... repeat for each secret
   ```

   Or using the Dashboard:

   - Click "Add new secret"
   - Enter the secret name and value
   - Click "Save"

## Security Notes

⚠️ **IMPORTANT SECURITY REMINDERS:**

1. **Never commit** `.env.local` or `.env` files to version control (already in `.gitignore`)
2. **Never share** your `SUPABASE_SERVICE_ROLE_KEY` publicly - it has admin privileges
3. **Keep private keys secure** - especially the verifier private keys (OP_SEPOLIA_VERIFIER_PK, BASE_SEPOLIA_VERIFIER_PK)
4. Use **strong, random strings** for JWT secrets (minimum 32 characters recommended)
5. Rotate secrets regularly, especially if they're ever exposed

## Generating Secure Secrets

For JWT secrets, you can generate secure random strings using:

```bash
# Using OpenSSL
openssl rand -hex 32

# Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Verification

After setting up your environment variables:

1. **Frontend**: Check browser console for any Supabase connection errors
2. **Edge Functions**: Test each function to ensure they can access their required secrets
3. Check Supabase logs if functions are failing due to missing environment variables
