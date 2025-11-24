# 🚀 Quick Setup Guide for Orion

## Step 1: Set Up Environment Variables

Create a `.env` file in the `orion-genai-orchestrator` directory:

```bash
cd orion-genai-orchestrator
```

Create `.env` file with your OpenAI API key:

```env
OPENAI_API_KEY=your_openai_api_key_here
ORION_ALLOWED_ORIGINS=http://localhost:3000
```

**Important**: Replace `your_openai_api_key_here` with your actual OpenAI API key.

## Step 2: Install Dependencies

### Backend (API)
```bash
cd apps/api
pip install -r requirements.txt
```

### Frontend (Web)
```bash
cd apps/web
npm install
```

## Step 3: Start the Servers

### Terminal 1 - API Server
```bash
cd orion-genai-orchestrator/apps/api
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

### Terminal 2 - Web Server
```bash
cd orion-genai-orchestrator/apps/web
npm run dev
```

## Step 4: Access the Application

- **Frontend**: http://localhost:3000
- **API Docs**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/health

## 🎯 How It Works

1. **Planner Agent**: Breaks down your goal into actionable subtasks
2. **Analyst Agent**: Performs deep analysis of the goal and context
3. **Writer Agent**: Generates comprehensive content based on the analysis

The system orchestrates all three agents to produce high-quality results!

## 🔧 Troubleshooting

### API Key Not Working
- Make sure your `.env` file is in the `orion-genai-orchestrator` directory (root)
- Check that your OpenAI API key is valid and has credits
- Restart the API server after adding the key

### Port Already in Use
- Kill existing processes: `Get-Process | Where-Object {$_.ProcessName -like "*python*"} | Stop-Process`
- Or change ports in the commands above

### Module Not Found
- Make sure you've installed all dependencies: `pip install -r apps/api/requirements.txt`

