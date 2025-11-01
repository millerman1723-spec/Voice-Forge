# Local Frontend Setup

Once your backend is deployed to Hugging Face Spaces, run your frontend locally.

## Quick Start

### Option 1: Using Python HTTP Server (Easiest)
```bash
# From the Voice Forge directory
python -m http.server 8000
```
Then open http://localhost:8000 in your browser.

### Option 2: Using Node.js (if you have Node installed)
```bash
# Install a simple HTTP server
npm install -g http-server

# Run from Voice Forge directory
http-server
```

### Option 3: Using Live Server (VS Code extension)
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Click "Open with Live Server"

## Configuration

### Update API Endpoint
In `static/script.js`, the API endpoint is set to:
```javascript
const API_BASE = window.location.origin;
```

This works for:
1. **Local development** (points to localhost)
2. **HF Spaces** (points to your Space URL)

### For HF Spaces
Once your backend is deployed, you have two options:

**Option A:** Update API_BASE in script.js
```javascript
const API_BASE = 'https://huggingface.co/spaces/YOUR_USERNAME/voice-forge';
```

**Option B:** Use a proxy or environment variable (recommended)
Create a `.env` file in your project root:
```
VITE_API_BASE=https://huggingface.co/spaces/YOUR_USERNAME/voice-forge
```

Then update script.js:
```javascript
const API_BASE = window.ENV?.VITE_API_BASE || window.location.origin;
```

## Testing Locally

1. Make sure your HF Space is running
2. Start local HTTP server
3. Test uploading an audio file
4. Verify models load in the dropdown
5. Try a conversion

## Troubleshooting

**CORS errors when connecting to HF Space?**
- Your backend already has `CORS(app)` enabled
- This allows cross-origin requests from localhost

**Models not showing up?**
- Make sure you've uploaded RVC models to the `models/` folder in your HF Space
- Refresh the page and try the refresh button next to model dropdown

**Slow conversions?**
- This is expected on CPU (30-60 seconds)
- Free HF Spaces tier doesn't have GPU access
- Consider upgrading to a paid tier for GPU support

## File Structure
```
Voice Forge/
├── index.html          (served at localhost:8000)
├── static/
│   ├── script.js      (API calls to HF Space)
│   ├── style.css
│   └── components/
├── app.py             (deployed on HF Spaces)
└── models/            (on HF Spaces)
```
