# AI Styling Assistant - Agentic AI System

## Overview
This is a professional **Agentic AI Clothing Recommendation System** built for Unique Boutique using the OpenAI Agent SDK patterns with Gemini API. It helps customers choose perfect outfits for any ceremony/occasion while respecting their budget.

## 🌟 Features

### Multi-Agent Architecture
1. **Recommendation Agent**: Provides personalized clothing recommendations based on:
   - Ceremony/Occasion type (Wedding, Eid, Party, etc.)
   - Budget constraints
   - Gender preferences
   - Style preferences (Traditional, Modern, Minimalist, etc.)
   - Season/Weather
   - Additional preferences

2. **Product Matching Agent**: AI-powered matching system that:
   - Maps AI recommendations to actual inventory
   - Scores products based on compatibility (0-100)
   - Considers budget, occasion, style, and preferences
   - Provides top 3 matched products per recommendation

### Automatic API Key Rotation
- **Multiple API Keys Support**: Configure up to 3 Gemini API keys
- **Automatic Fallback**: Switches to next key when one exhausts token limit
- **Smart Cooldown**: 15-minute cooldown period before retrying exhausted keys
- **Error Detection**: Automatically detects rate limit (429) and authentication errors
- **Success Tracking**: Resets failure count on successful API calls

### Interactive Chat Interface
- **Conversational UI**: Beautiful chat-based interface with smooth animations
- **Real-time Responses**: Streaming support for AI responses
- **Product Integration**: Direct links to matched products
- **Budget Visualization**: Shows budget utilization percentage
- **Follow-up Questions**: Continue conversation after recommendations

## 📁 Project Structure

```
src/
├── agents/
│   ├── recommendationAgent.ts    # Main recommendation engine
│   └── productMatcher.ts        # Product matching agent
├── lib/
│   ├── apiKeyRotation.ts        # API key rotation utility
│   └── geminiClient.ts          # Gemini API wrapper (OpenAI-compatible)
├── app/
│   └── api/
│       └── ai-stylist/
│           └── route.ts         # API endpoint for AI agents
└── components/
    ├── StylingAssistant.tsx     # Chat UI component
    └── StylingAssistantTrigger.tsx  # Floating action button
```

## 🚀 Setup Instructions

### 1. Environment Variables

Create a `.env.local` file in your project root:

```env
# Gemini API Keys (Add multiple for automatic rotation)
GEMINI_API_KEY_1=your-first-gemini-api-key
GEMINI_API_KEY_2=your-second-gemini-api-key
GEMINI_API_KEY_3=your-third-gemini-api-key

# Gemini Model Configuration
GEMINI_MODEL=gemini-2.0-flash
```

**Where to get Gemini API keys:**
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Create API keys (you can create multiple keys)
4. Copy and paste them into your `.env.local` file

### 2. Install Dependencies

The required packages are already in your `package.json`:
- `openai` - OpenAI SDK
- `ai` - Vercel AI SDK
- `@ai-sdk/google` - Google AI provider

If needed, run:
```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

The AI Styling Assistant will be available across your entire site as a floating button in the bottom-right corner.

## 💡 How It Works

### User Flow
1. **Click the "AI Stylist" button** - Opens the chat interface
2. **Answer 4 simple questions**:
   - What occasion/ceremony?
   - What's your budget?
   - Gender preference?
   - Style preference?
3. **AI generates recommendations** - Complete outfit suggestions
4. **Products are matched** - AI matches recommendations to your inventory
5. **Browse & Shop** - Click on matched products to view details and purchase

### Agent Communication Flow
```
User Input
    ↓
StylingAssistant Component
    ↓
API Route (/api/ai-stylist)
    ↓
┌─────────────────────────────────┐
│  Recommendation Agent           │
│  - Analyzes requirements        │
│  - Generates outfit ideas       │
│  - Provides styling tips        │
└─────────────────────────────────┘
    ↓
┌─────────────────────────────────┐
│  Product Matching Agent         │
│  - Filters inventory            │
│  - Scores matches (AI + Rules)  │
│  - Returns top matches          │
└─────────────────────────────────┘
    ↓
Styled Response with Products
    ↓
User sees recommendations + clickable products
```

## 🔧 API Endpoints

### POST `/api/ai-stylist`

#### 1. Get Recommendations
```json
{
  "type": "get_recommendations",
  "data": {
    "ceremony": "Wedding",
    "budget": 50000,
    "gender": "womens",
    "style": "traditional",
    "season": "winter",
    "additionalPreferences": "Prefer maroon and gold colors"
  }
}
```

#### 2. Match Products
```json
{
  "type": "match_products",
  "data": {
    "recommendations": [...],
    "budget": 50000,
    "ceremony": "Wedding",
    "preferences": "traditional"
  }
}
```

#### 3. Continue Conversation
```json
{
  "type": "continue_conversation",
  "data": {
    "conversationHistory": [...],
    "userMessage": "Can you suggest alternatives?"
  }
}
```

## 🎨 Customization

### Modify System Prompts
Edit the system prompts in:
- `src/agents/recommendationAgent.ts` - `RECOMMENDATION_SYSTEM_PROMPT`
- `src/agents/productMatcher.ts` - `PRODUCT_MATCH_SYSTEM_PROMPT`

### Adjust API Key Rotation
Modify settings in `src/lib/apiKeyRotation.ts`:
- `maxFailures`: Number of failures before rotation (default: 3)
- `cooldownPeriod`: Time before retrying a key (default: 15 minutes)

### Change Gemini Model
Update `GEMINI_MODEL` in your `.env.local`:
- `gemini-2.0-flash` - Fast, good for most tasks
- `gemini-pro` - More capable reasoning
- `gemini-2.0-flash-lite` - Cheaper, faster

## 🔐 API Key Management

### Best Practices
1. **Use multiple API keys** - At least 2-3 keys for seamless fallback
2. **Monitor usage** - Check your Gemini API dashboard regularly
3. **Rotate keys periodically** - Change keys every month for security
4. **Never commit keys** - Always use `.env.local` (already in `.gitignore`)

### Checking API Key Status
The system automatically:
- ✅ Detects rate limit errors (429)
- ✅ Detects authentication errors (401, 403)
- ✅ Rotates to next available key
- ✅ Applies cooldown period before retry
- ✅ Resets failure count on success

## 📊 Response Format

### Recommendation Response
```json
{
  "greeting": "Personalized greeting message",
  "recommendations": [
    {
      "category": "Main Outfit",
      "item": "Tissue Silk Bridal Suit",
      "description": "Detailed description...",
      "estimatedPrice": 35000,
      "reasoning": "Why this works for your occasion",
      "stylingTips": ["Tip 1", "Tip 2", "Tip 3"],
      "alternatives": ["Alternative 1", "Alternative 2"]
    }
  ],
  "totalEstimatedCost": 45000,
  "budgetUtilization": 90,
  "additionalAdvice": "General styling advice",
  "followUpQuestions": ["Question 1", "Question 2"]
}
```

### Product Match Response
```json
{
  "originalRecommendation": {...},
  "matchedProducts": [
    {
      "product": {...},
      "matchScore": 95,
      "matchReason": "Perfect for wedding occasions",
      "recommendedBy": "Tissue Silk Bridal Suit"
    }
  ],
  "bestMatch": {...},
  "budgetFit": "within",
  "totalPrice": 35000
}
```

## 🐛 Troubleshooting

### No API Keys Available
**Error**: "No Gemini API keys found in environment variables"
- **Solution**: Add at least one `GEMINI_API_KEY` to your `.env.local`

### Rate Limit Exceeded
**Error**: "429 RESOURCE_EXHAUSTED"
- **Solution**: System will automatically rotate to next key
- **Prevention**: Add more API keys or upgrade your Gemini plan

### Invalid JSON Response
**Error**: "No valid JSON found in response"
- **Solution**: System has fallback handling; will still display response
- **Prevention**: Ensure system prompt instructs JSON output

### Products Not Matching
**Issue**: No products found for recommendations
- **Solution**: Expand your product inventory
- **Prevention**: Ensure products have proper `occasion` and `category` tags

## 🚀 Performance Optimization

### Caching
Consider implementing caching for:
- Similar recommendation requests
- Product match results
- Common ceremony types

### Rate Limiting
Add rate limiting to prevent abuse:
```typescript
// Add to API route
import { rateLimit } from '@/lib/rateLimit';

const limiter = rateLimit({
  interval: 60 * 1000, // 1 minute
  uniqueTokenPerInterval: 500,
});
```

## 📈 Future Enhancements

- [ ] Image upload for style inspiration matching
- [ ] Size recommendation based on measurements
- [ ] Color palette suggestions
- [ ] Seasonal trend integration
- [ ] User preference learning over time
- [ ] Multi-language support (Urdu, English, etc.)
- [ ] Voice input support
- [ ] WhatsApp integration for consultations
- [ ] Order history-based personalization

## 🤝 Support

For issues or questions:
- Check the troubleshooting section above
- Review Gemini API documentation
- Check your API key quota and usage limits

## 📝 License

This AI Styling Assistant is part of the Unique Boutique project.

---

**Built with ❤️ using OpenAI Agent SDK patterns and Gemini AI**
