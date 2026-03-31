# 🔧 FFmpeg Setup Guide for VoxaAI

## Problem
Whisper requires ffmpeg to process audio files, but it's not found in your system PATH.

## Solution Options

### Option 1: Install via Winget (Recommended - Already Done!)
You already installed ffmpeg, but you need to **restart your terminal/IDE** for the PATH to update.

1. **Close Kiro/IDE completely**
2. **Open a NEW terminal/PowerShell**
3. **Test ffmpeg:**
   ```bash
   ffmpeg -version
   ```
4. **If it works, restart the backend:**
   ```bash
   cd backend
   uvicorn main:app --reload --port 8000
   ```

### Option 2: Manual Download & Setup

1. **Download ffmpeg:**
   - Go to: https://github.com/BtbN/FFmpeg-Builds/releases
   - Download: `ffmpeg-master-latest-win64-gpl.zip`

2. **Extract to a folder:**
   - Extract to: `C:\ffmpeg`
   - The `ffmpeg.exe` should be at: `C:\ffmpeg\bin\ffmpeg.exe`

3. **Add to PATH:**
   - Open System Properties → Environment Variables
   - Edit "Path" variable
   - Add: `C:\ffmpeg\bin`
   - Click OK

4. **Restart terminal and test:**
   ```bash
   ffmpeg -version
   ```

### Option 3: Use Chocolatey (If you have admin rights)

```bash
# Run PowerShell as Administrator
choco install ffmpeg -y
```

Then restart your terminal.

## Quick Test

After setup, test if ffmpeg works:

```bash
ffmpeg -version
```

You should see ffmpeg version information.

## Current Status

✅ ffmpeg is installed via winget
❌ Not accessible in current terminal session
🔄 **Action Required**: Restart terminal/IDE

## Why This Happens

Windows doesn't update the PATH in existing terminal sessions. You need to:
1. Close all terminals
2. Close Kiro/IDE
3. Open fresh terminal
4. ffmpeg will now be available

## Alternative: Use Google Speech Recognition

If you can't get ffmpeg working, I can switch back to Google Speech Recognition which doesn't need ffmpeg (but has lower accuracy).

Let me know if you want me to do that!
