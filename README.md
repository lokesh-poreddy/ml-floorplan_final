# AI Blueprint Generator

An intelligent architectural blueprint generation system that combines machine learning with professional architectural standards to create detailed floor plans.

## ✨ Features

- 🏗️ **Smart Blueprint Generation**
  - Generate architectural blueprints from text descriptions
  - Specify room types, dimensions, and style preferences
  - Add custom features like balconies or open concepts

- 🔍 **Floor Plan Analysis**
  - AI-powered analysis of space efficiency
  - Traffic flow evaluation
  - Room layout optimization suggestions

- 🎨 **Design Suggestions**
  - Get intelligent design recommendations
  - Style-specific interior design ideas
  - Material and color scheme suggestions

- 📊 **Dataset Integration**
  - Trained on professional architectural blueprints
  - Follows industry standard measurements
  - Maintains proper scale and proportions

## 🚀 Quick Start

### Prerequisites

- Python 3.10 or higher
- Node.js 18+ and pnpm
- Virtual environment (recommended)

### Backend Setup

1. Create and activate a virtual environment:
```bash
python -m venv .venv
source .venv/bin/activate  # Unix/macOS
# or
.venv\Scripts\activate  # Windows
```

2. Install Python dependencies:
```bash
pip install -r requirements.txt
```

3. Set up environment variables:
```bash
# Required for image generation
export OPENAI_API_KEY="your-key-here"
# or
export GOOGLE_API_KEY="your-key-here"

# Optional: For enhanced analysis
export PERPLEXITY_API_KEY="your-key-here"
```

4. Start the backend server:
```bash
python api_server.py
```

### Frontend Setup

1. Install frontend dependencies:
```bash
pnpm install
```

2. Start the development server:
```bash
pnpm run dev
```

The app will be available at `http://localhost:3000`

## 🛠️ API Endpoints

### Generate Blueprint
```http
POST /api/generate
Content-Type: application/json

{
  "room_types": ["living room", "kitchen"],
  "dimensions": {
    "living room": 25,
    "kitchen": 15
  },
  "style": "modern",
  "features": ["open concept", "large windows"]
}
```

### Analyze Floor Plan
```http
POST /api/analyze
Content-Type: application/json

{
  "image_url": "https://example.com/floor-plan.png",
  "requirements": "Check space efficiency and flow"
}
```

## 🔧 Configuration

### Supported Image Generation Models
- OpenAI DALL-E 3
- Google Imagen
- Local Diffusers (Stable Diffusion)
- Custom model integration support

### Transformer Diffusion Models

#### Small-Scale Usage (CPU/Small GPU)
```python
# Using transformers for lightweight generation
from transformers import eBart

model = eBart.from_pretrained("dalle-mini/dalle-mini", torch_dtype="auto")
```

#### Large-Scale Usage (GPU Recommended)
```python
# Using Diffusers pipeline with LoRA
from diffusers import DiffusionPipeline

# Load the base model
pipe = DiffusionPipeline.from_pretrained("fluently/Fluently-XL-v2")

# Load LoRA weights for enhanced generation
pipe.load_lora_weights("ehristoforu/dalle-3-xl-v2")

# Example prompt with LoRA parameters
prompt = """The image is a 3D render of a green dinosaur named Yoshi from the Mario series. 
Yoshi is standing on a brick street in a town and is holding a sign that says "Feed me please!" 
in capital white letters. Yoshi has a white belly, orange shoes, and a brown shell with orange spots. 
He is looking at the camera with a hopeful expression on his face. The background of the image is 
slightly blurred and shows a building with large windows behind Yoshi. The image is well-lit, 
and the colors are vibrant, <lora:dalle-3-xl-lora-v2:0.8>"""

# Generate image
image = pipe(prompt).images[0]
```

### Environment Variables
- `OPENAI_API_KEY`: OpenAI API key for DALL-E
- `GOOGLE_API_KEY`: Google API key for Imagen
- `PERPLEXITY_API_KEY`: Perplexity AI key for analysis
- `MODEL_TYPE`: Default model to use (dalle/imagen/diffusers)

## 📦 Project Structure

```
├── api_server.py          # FastAPI backend server
├── blueprint_generator.py  # Core ML model and generation logic
├── requirements.txt       # Python dependencies
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── blueprint-form.tsx    # Blueprint generation form
│   ├── blueprint-results.tsx # Results display
│   ├── floor-plan-analyzer.tsx # Analysis component
│   └── generator-form.tsx   # Main generation interface
├── app/                   # Next.js pages and API routes
│   ├── analyze/          # Floor plan analysis page
│   ├── api/             # Backend API routes
│   │   ├── analyze/     # Analysis endpoints
│   │   └── blueprints/  # Blueprint generation endpoints
│   ├── design-suggestions/ # Design suggestions page
│   └── generator/       # Main blueprint generator page
├── lib/                   # Shared utilities and clients
│   ├── analysis-client.ts  # Analysis API client
│   ├── api-client.ts      # Main API client
│   └── perplexity-client.ts # Perplexity API integration
└── public/               # Static assets and images
```

## 🔄 Application Workflow

### Blueprint Generation Flow
1. **User Input**
   - User fills out the blueprint form with requirements
   - Specifies room types, dimensions, and special features
   - Selects architectural style preferences

2. **Backend Processing**
   - Request validated by FastAPI backend
   - Blueprint generator processes requirements
   - AI model generates architectural design
   - Results optimized for accuracy and efficiency

3. **Result Delivery**
   - Generated blueprint returned to frontend
   - Results displayed with interactive controls
   - Option to refine or regenerate design

### Analysis Workflow
1. **Floor Plan Upload**
   - User uploads existing floor plan
   - Image preprocessed for analysis

2. **AI Analysis**
   - Space efficiency evaluation
   - Traffic flow analysis
   - Room layout optimization
   - Integration with Perplexity API for enhanced insights

3. **Recommendations**
   - Detailed analysis report generated
   - Specific improvement suggestions provided
   - Alternative layout options presented

### Design Suggestions Pipeline
1. **Context Collection**
   - Gathering user preferences
   - Analyzing existing design elements
   - Understanding space constraints

2. **AI Processing**
   - Style matching algorithm
   - Material and color scheme generation
   - Integration with design databases

3. **Presentation**
   - Visual presentation of suggestions
   - Interactive design elements
   - Customization options

## 🧪 Development

### Running Tests
```bash
# Backend tests
python -m pytest

# Frontend tests
pnpm test
```

### Local Development
1. Start backend in development mode:
```bash
python api_server.py --debug
```

2. Start frontend with hot reload:
```bash
pnpm run dev
```

## 📚 Documentation

- [Setup Guide](SETUP_GUIDE.md)
- [API Documentation](API.md)
- [Project Architecture](ARCHITECTURE.md)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.