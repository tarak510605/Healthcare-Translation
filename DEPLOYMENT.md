# 🚀 Deployment Guide - Healthcare Translation App

This guide will help you deploy your Healthcare Translation Web App to Vercel.

## 📋 Pre-Deployment Checklist

- [ ] You have a Hugging Face account and API token
- [ ] You have a GitHub account
- [ ] You have a Vercel account (free tier is fine)
- [ ] Your code is pushed to a GitHub repository

## 🔑 Step 1: Get Your Hugging Face API Token

1. Go to [Hugging Face](https://huggingface.co)
2. Sign up or log in
3. Navigate to **Settings** → **Access Tokens**
4. Click **New token**
5. Give it a name (e.g., "Healthcare Translation App")
6. Select **Read** permissions
7. Click **Generate**
8. **Copy the token** (you'll need it later)

## 📦 Step 2: Push Code to GitHub

If you haven't already:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Healthcare Translation App"

# Add remote (replace with your GitHub repo URL)
git remote add origin https://github.com/yourusername/healthcare-translation-app.git

# Push to GitHub
git push -u origin main
```

## 🌐 Step 3: Deploy to Vercel

### Option A: Using Vercel Dashboard (Recommended)

1. Go to [vercel.com](https://vercel.com)
2. Click **Sign Up** or **Log In** (use GitHub for easy integration)
3. Click **Add New...** → **Project**
4. Click **Import** next to your GitHub repository
5. Configure project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./` (leave as default)
   - **Build Command**: `next build` (auto-filled)
   - **Output Directory**: `.next` (auto-filled)
   - **Install Command**: `npm install` (auto-filled)

6. **Add Environment Variable**:
   - Click **Environment Variables**
   - Add variable:
     - Name: `HF_TOKEN`
     - Value: `your_huggingface_api_token_here`
   - Select all environments (Production, Preview, Development)

7. Click **Deploy**

8. Wait 2-3 minutes for deployment to complete

9. Your app will be live at: `https://your-project-name.vercel.app`

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy: Y
# - Which scope: Select your account
# - Link to existing project: N
# - Project name: healthcare-translation-app
# - Directory: ./
# - Override settings: N

# Add environment variable
vercel env add HF_TOKEN

# Paste your Hugging Face token when prompted
# Select all environments

# Deploy to production
vercel --prod
```

## ✅ Step 4: Verify Deployment

1. Visit your deployed URL
2. Grant microphone permissions when prompted
3. Test the flow:
   - Select languages
   - Click "Start Recording"
   - Speak a sentence
   - Click "Stop Recording"
   - Translation should appear (first time may take 20 seconds)
   - Click "Speak Translation" to hear audio

## 🔧 Troubleshooting

### Issue: "HF_TOKEN not configured"

**Solution**: 
- Go to Vercel Dashboard → Your Project → Settings → Environment Variables
- Verify `HF_TOKEN` is added
- Redeploy the project

### Issue: Translation takes too long or fails

**Cause**: Hugging Face model is loading (cold start)

**Solution**: 
- Wait 10-20 seconds and try again
- The model stays warm for ~15 minutes after first use

### Issue: Speech recognition not working

**Solutions**:
- Ensure you granted microphone permissions
- Use HTTPS (Vercel provides this automatically)
- Use Chrome or Edge browser
- Check browser console for errors

### Issue: Build fails on Vercel

**Solutions**:
- Check that all dependencies are in `package.json`
- Ensure Node.js version is 18.0 or higher
- Check build logs in Vercel dashboard for specific errors

## 🎯 Post-Deployment Steps

### 1. Custom Domain (Optional)

1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions
4. Wait for SSL certificate to be issued (~24 hours max)

### 2. Analytics (Optional)

Vercel provides built-in analytics:
- Go to Project → Analytics
- View real-time and historical data

### 3. Performance Optimization

- Enable Vercel Analytics for Web Vitals
- Monitor API response times
- Consider upgrading Hugging Face plan for faster responses

## 📊 Monitoring

### Check Application Status

```bash
# Using Vercel CLI
vercel ls

# View logs
vercel logs your-deployment-url
```

### Monitor Usage

1. **Vercel Usage**:
   - Dashboard → Account → Usage
   - Free tier: 100GB bandwidth, 100 hours serverless execution

2. **Hugging Face Usage**:
   - Dashboard → Settings → Usage
   - Free tier: Rate limited, may have delays

## 🔄 Updating Your App

After making changes:

```bash
# Commit changes
git add .
git commit -m "Description of changes"

# Push to GitHub
git push

# Vercel will automatically redeploy!
```

Or using CLI:

```bash
vercel --prod
```

## 🛡️ Security Best Practices

1. **Never commit `.env.local`** - It's in `.gitignore`
2. **Use Vercel Environment Variables** - Don't hardcode tokens
3. **Rotate API keys periodically** - Update in Hugging Face and Vercel
4. **Monitor usage** - Watch for suspicious activity
5. **Enable Vercel Preview Protection** - Require password for preview deployments

## 💡 Tips for Success

- **First Load**: First translation may take 20 seconds (model loading)
- **Keep Warm**: Model stays active for ~15 minutes after use
- **Rate Limits**: Free Hugging Face tier has limits - consider upgrading for production
- **Browser Support**: Test on Chrome/Edge for best experience
- **Mobile Testing**: App is responsive - test on actual devices

## 📞 Getting Help

- **Vercel Documentation**: [vercel.com/docs](https://vercel.com/docs)
- **Next.js Documentation**: [nextjs.org/docs](https://nextjs.org/docs)
- **Hugging Face Docs**: [huggingface.co/docs](https://huggingface.co/docs)

## 🎉 Success!

Your Healthcare Translation App is now live and ready to help bridge language barriers in healthcare!

Share your deployment URL and start helping patients and healthcare providers communicate better! 🏥🌍

---

**Need help?** Open an issue on GitHub or check the troubleshooting section above.
