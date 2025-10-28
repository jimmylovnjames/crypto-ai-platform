# Deployment Guide

## Complete Step-by-Step Deployment

### Prerequisites Checklist

- [ ] GitHub account
- [ ] Vercel account (free)
- [ ] Supabase account (free)
- [ ] Resend account (free)

---

## Step 1: Setup Supabase (5 minutes)

1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project" → Sign in with GitHub
3. Click "New project"
   - Name: `ai-services-hub`
   - Database password: (generate strong password)
   - Region: Choose closest to you
   - Click "Create new project"

4. Wait for project to be created (~2 minutes)

5. Go to **SQL Editor** (left sidebar)
   - Click "New query"
   - Copy entire contents of `lib/db-schema.sql`
   - Paste and click "Run"
   - You should see "Success. No rows returned"

6. Go to **Settings** → **API** (left sidebar)
   - Copy `Project URL` → Save this as `NEXT_PUBLIC_SUPABASE_URL`
   - Copy `anon public` key → Save this as `NEXT_PUBLIC_SUPABASE_ANON_KEY`

✅ Supabase setup complete!

---

## Step 2: Setup Resend (3 minutes)

1. Go to [resend.com](https://resend.com)
2. Click "Start Building" → Sign up
3. Verify your email
4. Go to **API Keys** (left sidebar)
5. Click "Create API Key"
   - Name: `ai-services-hub`
   - Permission: Full Access
   - Click "Add"
6. Copy the API key → Save this as `RESEND_API_KEY`

**Important**: For production, verify your domain:
- Go to **Domains** → Add your domain
- Add DNS records as shown
- Wait for verification

For testing, you can use Resend's test domain (onboarding@resend.dev)

✅ Resend setup complete!

---

## Step 3: Push to GitHub (2 minutes)

If code is not already on GitHub:

\`\`\`bash
cd /home/ubuntu/crypto-ai-platform

# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: AI Services Hub"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/ai-services-hub.git
git branch -M main
git push -u origin main
\`\`\`

✅ Code on GitHub!

---

## Step 4: Deploy to Vercel (5 minutes)

### Option A: Via Dashboard (Recommended)

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New..." → "Project"
3. Import your GitHub repository
   - Select `ai-services-hub`
   - Click "Import"

4. Configure project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./`
   - **Build Command**: `pnpm build` (auto-detected)
   - **Output Directory**: `.next` (auto-detected)

5. **Add Environment Variables**:
   Click "Environment Variables" and add:

   \`\`\`
   NEXT_PUBLIC_SUPABASE_URL = your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY = your_supabase_anon_key
   RESEND_API_KEY = your_resend_api_key
   \`\`\`

6. Click "Deploy"

7. Wait 2-3 minutes for deployment

8. Click "Visit" to see your live site!

### Option B: Via CLI

\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
cd /home/ubuntu/crypto-ai-platform
vercel

# Follow prompts:
# - Link to existing project? No
# - Project name: ai-services-hub
# - Directory: ./
# - Override settings? No

# Add environment variables
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add RESEND_API_KEY

# Deploy to production
vercel --prod
\`\`\`

✅ Deployed to Vercel!

---

## Step 5: Test the Platform (10 minutes)

### 1. Visit Your Site

Go to your Vercel URL (e.g., `https://ai-services-hub.vercel.app`)

### 2. Test Wallet Connection

- Click "Connect Wallet"
- Approve MetaMask connection
- Verify your address shows in header

### 3. Test Payment Flow

**Important**: Use Polygon **testnet** first!

1. Switch MetaMask to Polygon Mumbai Testnet
2. Get test MATIC from [faucet](https://faucet.polygon.technology/)
3. Select a service
4. Fill in email and requirements
5. Click "Pay"
6. Approve transaction in MetaMask
7. Wait for confirmation

### 4. Verify Order Created

1. Go to Supabase dashboard
2. Click "Table Editor" → "orders"
3. You should see your test order

### 5. Check Email

- Check the email you provided
- You should receive the processed result

### 6. Switch to Mainnet

Once testing works:
1. Update `lib/web3.ts` to use Polygon mainnet (already configured)
2. Redeploy to Vercel
3. Now accepting real payments!

✅ Platform fully operational!

---

## Step 6: Monitor & Maintain

### Monitor Orders

**Supabase Dashboard**:
- Table Editor → orders
- See all orders, statuses, payments

### Monitor Payments

**PolygonScan**:
- Go to [polygonscan.com](https://polygonscan.com)
- Search your wallet: `0xb6A07b23939B36b208CB692c8DE2DbF60DF5F094`
- See all incoming payments

### Monitor Emails

**Resend Dashboard**:
- See all sent emails
- Check delivery status
- View any errors

### Monitor Deployments

**Vercel Dashboard**:
- See all deployments
- Check function logs
- Monitor errors

---

## Troubleshooting

### Deployment fails

- Check build logs in Vercel
- Verify all dependencies in package.json
- Ensure environment variables are set

### Payments not working

- Verify wallet address in `lib/config.ts`
- Check you're on correct network (Polygon)
- Verify transaction on PolygonScan

### Emails not sending

- Check Resend API key is correct
- Verify domain (or use test domain)
- Check Resend logs for errors

### Orders not processing

- Check Vercel function logs
- Verify Supabase connection
- Check environment variables

---

## Production Checklist

Before going live:

- [ ] Test full payment flow on testnet
- [ ] Verify email delivery works
- [ ] Check all environment variables
- [ ] Test on mobile devices
- [ ] Verify wallet address is correct
- [ ] Setup custom domain (optional)
- [ ] Add analytics (optional)
- [ ] Create backup of database
- [ ] Document admin procedures

---

## Scaling

### When you outgrow free tiers:

**Vercel** (when you hit 100GB bandwidth/month):
- Upgrade to Pro: $20/month
- Gets you 1TB bandwidth

**Supabase** (when you hit 500MB database):
- Upgrade to Pro: $25/month
- Gets you 8GB database

**Resend** (when you hit 3000 emails/month):
- Pay as you go: $0.001 per email
- Very affordable even at scale

---

## Success Metrics

Track these to measure success:

- **Orders per day**: Check Supabase
- **Revenue**: Check Polygon wallet
- **Email delivery rate**: Check Resend
- **Conversion rate**: Orders / visitors
- **Average order value**: Total revenue / orders

---

## Next Steps

1. **Market your platform**:
   - Share on Twitter/X
   - Post on Reddit (r/cryptocurrency, r/SideProject)
   - ProductHunt launch
   - Crypto communities

2. **Add more services**:
   - Edit `lib/config.ts`
   - Add processing logic in `lib/ai-processor.ts`

3. **Optimize pricing**:
   - Test different price points
   - Add discounts for bulk orders

4. **Build reputation**:
   - Deliver quality results
   - Respond to feedback
   - Build trust in crypto community

---

## Support

If you run into issues:

1. Check this deployment guide
2. Review troubleshooting section
3. Check service dashboards (Vercel, Supabase, Resend)
4. Review function logs in Vercel

---

**You're ready to launch!** 🚀

Your autonomous AI services platform is now live and ready to accept payments 24/7.

