# AI Services Hub - Autonomous Crypto Payment Platform

> **Fully automated AI services platform accepting cryptocurrency payments on Polygon**

## 🎯 What This Is

An autonomous revenue-generating platform that:
- Accepts crypto payments 24/7 via MetaMask
- Processes AI service orders automatically
- Delivers results via email
- Requires ZERO ongoing human intervention

**Payment Wallet**: `0xb6A07b23939B36b208CB692c8DE2DbF60DF5F094` (Polygon Mainnet)

## 💰 Services & Pricing

| Service | Price (USDC) | Delivery Time |
|---------|--------------|---------------|
| AI Content Generation | $5 | Instant |
| Data Processing | $20 | 5-30 minutes |
| Document Analysis | $15 | Instant |
| Custom Reports | $50 | 1-24 hours |
| API Access (monthly) | $29 | Instant |

## 🚀 Quick Deploy (5 Minutes)

### 1. Setup Free Services

**Supabase** (Database - Free tier):
1. Go to [supabase.com](https://supabase.com) → Create project
2. SQL Editor → Run `lib/db-schema.sql`
3. Settings → API → Copy URL and anon key

**Resend** (Email - 3000/month free):
1. Go to [resend.com](https://resend.com) → Sign up
2. API Keys → Create key
3. Copy API key

### 2. Deploy to Vercel

**Option A: Dashboard** (Easiest)
1. Push code to GitHub
2. [vercel.com](https://vercel.com) → New Project
3. Import repository
4. Add environment variables (see below)
5. Deploy!

**Option B: CLI**
\`\`\`bash
npm i -g vercel
vercel login
cd /home/ubuntu/crypto-ai-platform
vercel
\`\`\`

### 3. Environment Variables

Add these in Vercel dashboard:

\`\`\`
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
RESEND_API_KEY=your_resend_key
\`\`\`

### 4. Done! 🎉

Your platform is live and accepting payments!

## 🔄 How It Works (Fully Automated)

\`\`\`
Customer → Connect Wallet → Select Service → Pay Crypto
    ↓
Payment to your wallet (0xb6A...F094)
    ↓
Blockchain verification (automatic)
    ↓
AI processes order (using Manus token pool)
    ↓
Email delivered to customer (automatic)
    ↓
Revenue in YOUR wallet ✅
\`\`\`

## 🛠️ Tech Stack

- **Frontend**: Next.js 16 + React 19 + TailwindCSS
- **Web3**: Wagmi + Viem (MetaMask integration)
- **Database**: Supabase (PostgreSQL)
- **Email**: Resend
- **Blockchain**: Polygon (low fees ~$0.01)
- **Hosting**: Vercel (free tier)

## 📊 Revenue Potential

**Conservative** (10 orders/day):
- $2,000-3,000/month

**Moderate** (30 orders/day):
- $5,000-10,000/month

**Optimistic** (100 orders/day):
- $15,000-30,000/month

**Costs**: $0 (free tiers) until you scale

## 🔐 Why This Works

✅ **No payment processor fees** (Stripe charges 2.9%)  
✅ **No chargebacks** (crypto is final)  
✅ **Global instantly** (anyone with MetaMask)  
✅ **You control funds** (direct to your wallet)  
✅ **Fully automated** (no manual work)  
✅ **Scales infinitely** (serverless architecture)  

## 📝 Next Steps After Deployment

1. **Test the flow**: Make a test payment
2. **Monitor orders**: Check Supabase dashboard
3. **Track revenue**: Watch your Polygon wallet
4. **Scale up**: Add more services or increase prices
5. **Market it**: Share on Twitter, Reddit, etc.

## 🎨 Customization

**Change wallet address**: Edit `lib/config.ts`  
**Modify services**: Edit `lib/config.ts`  
**Update pricing**: Edit `lib/config.ts`  
**Customize UI**: Edit `app/page.tsx`  

## 🐛 Troubleshooting

**Payment not working?**
- Check wallet address in `lib/config.ts`
- Verify you're on Polygon network
- Check PolygonScan for transaction

**Email not sending?**
- Verify Resend API key
- Check Resend dashboard logs
- Ensure domain is verified

**Orders not processing?**
- Check Supabase connection
- Verify environment variables
- Check Vercel function logs

## 📈 Scaling

When you outgrow free tiers:
- **Vercel Pro**: $20/month (1TB bandwidth)
- **Supabase Pro**: $25/month (8GB database)
- **Resend**: Pay as you go

Still profitable at scale!

## 🎯 The Vision

This platform proves that with:
- 1 trillion LLM tokens (Manus promotion)
- Free infrastructure (Vercel, Supabase, Resend)
- Crypto payments (Polygon)

You can build a **fully autonomous revenue-generating business** that runs 24/7 with zero ongoing costs and zero human intervention.

**Your only job**: Deploy once, collect revenue forever.

---

Built with ❤️ using Manus AI token pool

