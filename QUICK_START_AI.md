# 🚀 Quick Start Guide - AI Styling Assistant

## Get Started in 3 Minutes!

### Step 1: Add Your Gemini API Keys (2 minutes)

1. **Get Free Gemini API Keys:**
   - Go to: https://makersuite.google.com/app/apikey
   - Sign in with your Google account
   - Click "Create API Key"
   - Create at least 2 keys (recommended for rotation)

2. **Create `.env.local` file:**
   ```bash
   # In your project root, create .env.local
   ```

3. **Add your keys:**
   ```env
   GEMINI_API_KEY_1=paste-your-first-key-here
   GEMINI_API_KEY_2=paste-your-second-key-here
   GEMINI_API_KEY_3=paste-your-third-key-here
   
   GEMINI_MODEL=gemini-2.0-flash
   ```

### Step 2: Start the Server (30 seconds)

```bash
npm run dev
```

### Step 3: Test It Out! (30 seconds)

1. Open your browser: http://localhost:3000
2. Look for the **"AI Stylist"** button in the bottom-right corner
3. Click it and start chatting!
4. Answer 4 simple questions:
   - What occasion? (e.g., "Wedding")
   - What's your budget? (e.g., "50000")
   - Gender preference? (e.g., "womens")
   - Style? (e.g., "traditional")
5. Watch the AI generate personalized recommendations with matched products! ✨

---

## 🎯 What You'll See

### Floating AI Stylist Button
- Purple/pink gradient button with sparkle icon
- Animated pulse effect to attract attention
- "AI Stylist" label appears on hover

### Chat Interface
- Beautiful gradient dark theme with purple accents
- Smooth animations and transitions
- Real-time AI responses
- Product cards with match scores
- Direct links to product pages
- Budget utilization bar

---

## 🔧 How to Use the AI Stylist

### Example Conversation:

**AI:** 👋 Hello! I'm your personal AI styling assistant...
What occasion or ceremony are you dressing for?

**You:** Wedding

**AI:** Great! Wedding sounds wonderful. What's your budget for this outfit?

**You:** 50000

**AI:** Perfect! Do you have a gender preference?

**You:** Womens

**AI:** What style do you prefer? (e.g., traditional, modern, minimalist)

**You:** Traditional with gold embroidery

**AI:** ✨ Let me find some amazing outfit options for you...

*(AI generates recommendations with matched products)*

**You:** Can you suggest something in maroon color?

**AI:** *(Provides alternatives based on your preference)*

---

## 🎨 Features Overview

### ✅ Multi-Agent System
- **Recommendation Agent**: Suggests perfect outfits
- **Product Matcher**: Maps recommendations to your inventory

### ✅ Automatic API Key Rotation
- Add up to 3 Gemini API keys
- Automatically switches when one runs out
- 15-minute cooldown before retrying
- Zero downtime!

### ✅ Smart Product Integration
- Matches AI suggestions to your actual products
- Shows match percentage
- Displays budget utilization
- Click-to-shop product cards

---

## 💡 Pro Tips

### For Best Results:
1. **Use 3 API keys** for seamless experience
2. **Monitor usage** at Google AI Studio
3. **Be specific** in your answers (e.g., "Winter wedding" vs just "wedding")
4. **Ask follow-up questions** to refine recommendations

### For Shop Owners:
- Products with detailed `occasion` and `category` fields match better
- Featured products get slight preference in matching
- Keep products `inStock: true` for them to appear

---

## 🐛 Troubleshooting

**Issue:** Button not showing
- **Fix:** Make sure server is running (`npm run dev`)
- Check browser console for errors

**Issue:** AI not responding
- **Fix:** Check `.env.local` has valid API keys
- Check Gemini API quota at Google AI Studio

**Issue:** No products matched
- **Fix:** Add more products to inventory
- Ensure products have `occasion` field filled

**Issue:** Rate limit error
- **Fix:** System auto-rotates to next key
- Add more API keys or wait for cooldown

---

## 📚 More Documentation

For complete documentation, see:
- `AI_STYLIST_README.md` - Full technical documentation
- `src/agents/` - View agent code
- `src/lib/apiKeyRotation.ts` - View rotation logic

---

**Need Help?**
- Check `AI_STYLIST_README.md`
- Review the troubleshooting section
- Check your Gemini API dashboard

**Enjoy your AI-powered styling experience! 🎉**
