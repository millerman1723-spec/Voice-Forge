# Voice Forge - Hugging Face Spaces Deployment Checklist

## Pre-Deployment (Do Before Pushing to HF)

- [ ] **RVC Models Ready**
  - [ ] Copy your trained RVC models to `models/` folder (`.pth` files)
  - [ ] Or leave empty to download models on first run
  
- [ ] **Dependencies Updated**
  - [ ] Verify `requirements.txt` has all needed packages
  - [ ] Test `pip install -r requirements.txt` locally

- [ ] **Code Ready**
  - [ ] `app.py` runs on port 7860 ✓ (already set)
  - [ ] CORS enabled ✓ (already configured)
  - [ ] No hardcoded local paths
  - [ ] No sensitive API keys in code

- [ ] **Frontend Updated**
  - [ ] `static/script.js` uses `API_BASE = window.location.origin` ✓
  - [ ] Updated API endpoints in handleAudioFile() ✓
  - [ ] Updated startProcessing() to call backend ✓

## Deployment Steps

1. [ ] Create Hugging Face account at https://huggingface.co
2. [ ] Go to https://huggingface.co/new-space
3. [ ] Fill in details:
   - Space name: `voice-forge` (or your choice)
   - Space SDK: **Docker**
   - Visibility: **Private** (or Public)
4. [ ] Click **Create Space**
5. [ ] Copy the clone URL from your Space page
6. [ ] Clone: `git clone <URL>`
7. [ ] Copy files to cloned directory:
   - `app.py`
   - `requirements.txt`
   - `Dockerfile`
   - `index.html`
   - `static/` folder
   - `rvc/` folder
   - `utils/` folder
   - `models/` folder (if you have models)
   - `config.py`
8. [ ] Push to HF:
   ```bash
   git add .
   git commit -m "Initial deployment"
   git push
   ```
9. [ ] Wait for build (5-10 minutes)
10. [ ] Check Space status at https://huggingface.co/spaces/YOUR_USERNAME/voice-forge

## Post-Deployment

- [ ] Visit your Space URL
- [ ] Test if page loads
- [ ] Check browser console for errors (F12 → Console tab)
- [ ] Try uploading an audio file
- [ ] Check if models load in dropdown
- [ ] Try a conversion
- [ ] Download the output audio

## Running Frontend Locally

- [ ] Open terminal in Voice Forge directory
- [ ] Run: `python -m http.server 8000`
- [ ] Visit: `http://localhost:8000`
- [ ] Test with your HF Space backend

## Troubleshooting During Deployment

**Build fails?**
- [ ] Check Dockerfile logs in Space settings
- [ ] Verify all files are in the cloned directory
- [ ] Ensure no syntax errors in Python files

**Page won't load?**
- [ ] Check browser console (F12)
- [ ] Wait a few minutes for build to complete
- [ ] Try refreshing page

**API endpoints not working?**
- [ ] Verify backend is running (check Space logs)
- [ ] Ensure CORS headers are correct
- [ ] Check that app.py is accessible

**Models not found?**
- [ ] Upload model files to `models/` folder in HF repo
- [ ] Verify filenames end in `.pth`
- [ ] Rebuild Space after adding models

## Performance Notes

- First request may take 30-60s (Space startup + model loading)
- Subsequent conversions: 30-60s (CPU inference)
- If too slow, consider GPU upgrade ($7+/month)

## Next: Scale Up (Optional)

When ready for better performance:
- [ ] Upgrade Space to GPU (`Pro` tier - $7/month)
- [ ] Switch to RunwayML or Modal for serverless GPU
- [ ] Deploy to AWS/GCP with GPU instances

---

**You're all set!** Follow this checklist and your Voice Forge will be live. 🚀
