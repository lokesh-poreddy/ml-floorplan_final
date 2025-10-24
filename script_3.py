# Create configuration files and deployment guides

# 1. Environment variables template
env_template = '''# AI Blueprint Generator - Environment Variables
# ==============================================

# OpenAI API Configuration
OPENAI_API_KEY=your-openai-api-key-here

# Google AI Configuration (Alternative)
GOOGLE_API_KEY=your-google-api-key-here

# Hugging Face (for dataset access)
HUGGINGFACE_TOKEN=your-hf-token-here

# API Configuration
API_HOST=0.0.0.0
API_PORT=8000
DEBUG_MODE=False

# Model Settings
DEFAULT_MODEL=dalle
DEFAULT_QUALITY=standard
DEFAULT_SIZE=1024x1024
'''

with open('.env.example', 'w') as f:
    f.write(env_template)

print("✅ Created: .env.example")

# 2. Vercel configuration
vercel_config = '''{
  "version": 2,
  "builds": [
    {
      "src": "api_server.py",
      "use": "@vercel/python"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "api_server.py"
    }
  ],
  "env": {
    "OPENAI_API_KEY": "@openai-api-key",
    "GOOGLE_API_KEY": "@google-api-key"
  }
}'''

with open('vercel.json', 'w') as f:
    f.write(vercel_config)

print("✅ Created: vercel.json")

# 3. Docker configuration
dockerfile = '''# AI Blueprint Generator - Dockerfile
FROM python:3.10-slim

# Set working directory
WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \\
    gcc \\
    g++ \\
    && rm -rf /var/lib/apt/lists/*

# Copy requirements
COPY requirements.txt .

# Install Python dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Copy application files
COPY . .

# Expose port
EXPOSE 8000

# Run the application
CMD ["uvicorn", "api_server:app", "--host", "0.0.0.0", "--port", "8000"]
'''

with open('Dockerfile', 'w') as f:
    f.write(dockerfile)

print("✅ Created: Dockerfile")

# 4. README
readme = '''# AI Blueprint Generator

A production-ready machine learning API for generating architectural blueprints using state-of-the-art AI models including OpenAI DALL-E 3 and Google Imagen 4.

## Features

- 🎨 Multiple AI model support (DALL-E, Imagen)
- 📊 Hugging Face dataset integration
- 🚀 FastAPI for high-performance serving
- 🐳 Docker support
- ☁️ Vercel deployment ready
- 🔒 Type-safe with Pydantic validation
- 📚 Automatic API documentation

## Quick Start

### Installation

\`\`\`bash
# Clone the repository
git clone <your-repo-url>
cd ai-blueprint-generator

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\\Scripts\\activate

# Install dependencies
pip install -r requirements.txt
\`\`\`

### Configuration

1. Copy environment template:
\`\`\`bash
cp .env.example .env
\`\`\`

2. Add your API keys to `.env`:
\`\`\`
OPENAI_API_KEY=sk-...
GOOGLE_API_KEY=...
\`\`\`

### Running Locally

#### Option 1: FastAPI (Recommended)
\`\`\`bash
python api_server.py
\`\`\`

API will be available at: http://localhost:8000
Interactive docs: http://localhost:8000/docs

#### Option 2: Flask
\`\`\`bash
python blueprint_generator.py
\`\`\`

### Usage Example

\`\`\`python
import requests

# Generate a blueprint
response = requests.post('http://localhost:8000/api/generate', json={
    "room_types": ["living room", "bedroom", "kitchen", "bathroom"],
    "dimensions": {
        "living room": 25.0,
        "bedroom": 18.0,
        "kitchen": 12.0
    },
    "style": "modern",
    "features": ["balcony", "open concept"],
    "model_type": "dalle",
    "quality": "standard"
})

result = response.json()
print(f"Generated: {result['image_url']}")
\`\`\`

## API Endpoints

### Health Check
\`\`\`
GET /health
\`\`\`

### Generate Blueprint
\`\`\`
POST /api/generate
\`\`\`

**Request Body:**
\`\`\`json
{
  "room_types": ["living room", "bedroom"],
  "dimensions": {"living room": 20.0},
  "style": "modern",
  "features": ["balcony"],
  "model_type": "dalle",
  "quality": "standard"
}
\`\`\`

### Batch Generation
\`\`\`
POST /api/batch-generate
\`\`\`

### List Models
\`\`\`
GET /api/models
\`\`\`

## Deployment

### Vercel

1. Install Vercel CLI:
\`\`\`bash
npm i -g vercel
\`\`\`

2. Deploy:
\`\`\`bash
vercel --prod
\`\`\`

3. Set environment variables in Vercel dashboard

### Docker

\`\`\`bash
# Build image
docker build -t blueprint-generator .

# Run container
docker run -p 8000:8000 --env-file .env blueprint-generator
\`\`\`

### AWS/GCP/Azure

Use the provided Dockerfile for container deployment on any cloud platform.

## Dataset Integration

Load Hugging Face floor plan dataset:

\`\`\`python
from blueprint_generator import BlueprintGenerator

generator = BlueprintGenerator(api_key="your-key")
generator.load_floor_plan_dataset("bankole/floor-plans-dataset")
\`\`\`

## Model Options

### DALL-E 3 (OpenAI)
- High quality architectural drawings
- Excellent prompt adherence
- Sizes: 1024x1024, 1792x1024, 1024x1792
- Quality: standard, hd

### Imagen 4 (Google)
- Photorealistic rendering
- Fast generation
- Multiple image outputs

## Project Structure

\`\`\`
.
├── blueprint_generator.py   # Core ML model
├── api_server.py            # FastAPI server
├── requirements.txt         # Dependencies
├── .env.example            # Environment template
├── vercel.json             # Vercel config
├── Dockerfile              # Docker config
└── README.md               # Documentation
\`\`\`

## Development

Run with auto-reload:
\`\`\`bash
uvicorn api_server:app --reload
\`\`\`

## Testing

\`\`\`bash
# Test health endpoint
curl http://localhost:8000/health

# Test generation
curl -X POST http://localhost:8000/api/generate \\
  -H "Content-Type: application/json" \\
  -d '{
    "room_types": ["bedroom", "bathroom"],
    "style": "modern"
  }'
\`\`\`

## License

MIT License

## Support

For issues and questions, please open a GitHub issue.
'''

with open('README.md', 'w') as f:
    f.write(readme)

print("✅ Created: README.md")
print("\n" + "="*60)
print("✅ ALL FILES CREATED SUCCESSFULLY!")
print("="*60)
