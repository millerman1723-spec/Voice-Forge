# Hugging Face Spaces Deployment Guide

## Prerequisites
1. Hugging Face account (create at https://huggingface.co)
2. Git installed locally
3. Your Voice Forge app files

## Steps to Deploy

### 1. Create a New Space on Hugging Face
- Go to https://huggingface.co/new-space
- Choose a name (e.g., `voice-forge`)
- Select **Docker** as the Space SDK
- Choose **Private** (optional, for free tier)
- Click **Create Space**

### 2. Clone Your Space Repository
```bash
git clone https://huggingface.co/spaces/YOUR_USERNAME/voice-forge
cd voice-forge
```

### 3. Copy Your App Files
Copy all files from your Voice Forge project into this directory:
- `app.py`
- `requirements.txt`
- `Dockerfile`
- `index.html`
- `static/` folder
- `rvc/` folder
- `models/` folder (if you have pre-trained models)
- `utils/` folder
- All other necessary files

### 4. Commit and Push
```bash
git add .
git commit -m "Initial Voice Forge deployment"
git push
```

The Space will automatically build and deploy once you push. This may take 5-10 minutes.

### 5. Get Your Space URL
Once deployed, your Space URL will be:
`https://huggingface.co/spaces/YOUR_USERNAME/voice-forge`

The API will be available at the same URL (HF Spaces serves both web and API on the same domain).

### 6. Update Your Local Frontend
In your local `index.html` or `static/script.js`:
- The `API_BASE` is already set to `window.location.origin`
- When running locally, update it to point to your HF Space:

```javascript
// For local development pointing to HF Space:
const API_BASE = 'https://huggingface.co/spaces/YOUR_USERNAME/voice-forge';
```

Or keep it dynamic and run a simple HTTP server locally:
```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Important Notes

### Model Files
- RVC models should be placed in the `models/` folder
- They'll be included in the Docker image during build
- Free tier has limited storage (~10GB), so use smaller models or download on-demand

### Free Tier Limitations
- **CPU-only inference** (slower conversion, 30-60s per audio)
- No persistent storage between restarts
- Limited RAM (~8GB)
- Space sleeps after inactivity (restart on next request)

### Optimization Tips
1. **Use smaller RVC models** for faster inference
2. **Compress audio files** to reduce upload time
3. **Consider converting to Streamlit** for better HF Spaces integration (optional)
4. **Add model caching** to avoid re-downloading models

### If You Hit Storage Limits
- Reduce model file sizes
- Remove debug files
- Consider uploading models to a separate dataset on HF

## Troubleshooting

**Docker build fails:**
- Check that `requirements.txt` has all dependencies
- Ensure all import paths in `app.py` are correct

**Port errors:**
- Make sure `app.py` runs on port 7860 (HF Spaces requirement)

**CORS issues:**
- Already handled with `CORS(app)` in your `app.py`

**Models not loading:**
- Verify model files are in the `models/` folder
- Check model filenames match what's in `app.py`

## Next Steps
1. Deploy to HF Spaces
2. Test the deployment
3. Keep frontend local and point to HF Space URL
4. Share your Space URL with others to use your app!
