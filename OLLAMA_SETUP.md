# 🤖 Ollama Setup for VoxaAI Chatbot

## What is Ollama?

Ollama allows you to run large language models (like Llama 3) locally on your computer.

## Installation

### Windows

1. **Download Ollama**
   - Go to: https://ollama.com/download
   - Download the Windows installer
   - Run the installer

2. **Verify Installation**
   ```bash
   ollama --version
   ```

### Alternative: Using Command Line

```bash
# Download and install
winget install Ollama.Ollama
```

## Setup Llama 3 Model

After installing Ollama:

```bash
# Pull the llama3 model (this will download ~4.7GB)
ollama pull llama3

# Verify it's installed
ollama list
```

## Run Ollama Server

```bash
# Start Ollama server (runs on port 11434)
ollama serve
```

Keep this terminal open while using VoxaAI chatbot.

## Test the Chatbot

1. Start Ollama: `ollama serve`
2. Start VoxaAI backend: `cd backend && uvicorn main:app --reload`
3. Start VoxaAI frontend: `cd frontend && npm run dev`
4. Open browser: http://localhost:5174
5. Click "About" tab
6. Ask questions about VoxaAI!

## Troubleshooting

**"I'm currently offline"**
- Make sure Ollama is running: `ollama serve`
- Check if llama3 is installed: `ollama list`

**Slow responses**
- First response may be slow (model loading)
- Subsequent responses are faster
- Consider using smaller model: `ollama pull llama3:8b`

**Connection refused**
- Ensure Ollama is running on port 11434
- Check firewall settings

## Alternative: Without Ollama

If you don't want to install Ollama, the About page will show a message that the chatbot is offline. The rest of VoxaAI will work normally.
