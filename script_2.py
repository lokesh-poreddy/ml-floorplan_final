# Create FastAPI version (alternative to Flask, better for ML serving)
fastapi_code = '''
"""
FastAPI Blueprint Generator API
================================
Production-ready API server for blueprint generation
Optimized for ML model serving and Vercel deployment
"""

from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, FileResponse
from pydantic import BaseModel, Field
from typing import List, Optional, Dict
import uvicorn
import os
from blueprint_generator import BlueprintGenerator, BlueprintConfig

# Initialize FastAPI app
app = FastAPI(
    title="AI Blueprint Generator API",
    description="Generate architectural blueprints using AI",
    version="1.0.0"
)

# Add CORS middleware for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Update with your frontend URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for request/response validation
class BlueprintRequest(BaseModel):
    room_types: List[str] = Field(..., description="List of room types", example=["living room", "bedroom", "kitchen"])
    dimensions: Optional[Dict[str, float]] = Field(None, description="Room dimensions in square meters")
    style: str = Field(default="modern", description="Architectural style")
    features: Optional[List[str]] = Field(None, description="Additional features")
    model_type: str = Field(default="dalle", description="AI model to use: dalle or imagen")
    image_size: str = Field(default="1024x1024", description="Output image size")
    quality: str = Field(default="standard", description="Image quality: standard or hd")

class BlueprintResponse(BaseModel):
    success: bool
    image_url: Optional[str] = None
    revised_prompt: Optional[str] = None
    model: str
    error: Optional[str] = None

class BatchBlueprintRequest(BaseModel):
    requests: List[BlueprintRequest]

class HealthResponse(BaseModel):
    status: str
    version: str
    available_models: List[str]

# Initialize generator (will be configured on startup)
generator = None

@app.on_event("startup")
async def startup_event():
    """Initialize the blueprint generator on startup"""
    global generator
    
    # Get API keys from environment
    api_key = os.getenv("OPENAI_API_KEY") or os.getenv("GOOGLE_API_KEY")
    
    if not api_key:
        print("Warning: No API key found. Please set OPENAI_API_KEY or GOOGLE_API_KEY")
    
    # Initialize with default configuration
    config = BlueprintConfig()
    generator = BlueprintGenerator(
        api_key=api_key,
        model_type="dalle",
        config=config
    )
    
    print("✅ Blueprint Generator initialized")

@app.get("/", response_model=HealthResponse)
async def root():
    """Root endpoint - API information"""
    return {
        "status": "running",
        "version": "1.0.0",
        "available_models": ["dalle", "imagen"]
    }

@app.get("/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "version": "1.0.0",
        "available_models": ["dalle", "imagen"]
    }

@app.post("/api/generate", response_model=BlueprintResponse)
async def generate_blueprint(request: BlueprintRequest):
    """
    Generate a single blueprint
    
    Args:
        request: BlueprintRequest with generation parameters
        
    Returns:
        BlueprintResponse with generated image data
    """
    try:
        # Update generator configuration
        generator.config.image_size = request.image_size
        generator.config.quality = request.quality
        generator.model_type = request.model_type
        
        # Generate blueprint
        result = generator.generate_blueprint(
            room_types=request.room_types,
            dimensions=request.dimensions,
            style=request.style,
            additional_features=request.features
        )
        
        return BlueprintResponse(**result)
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/batch-generate")
async def batch_generate_blueprints(request: BatchBlueprintRequest):
    """
    Generate multiple blueprints in batch
    
    Args:
        request: BatchBlueprintRequest with multiple generation requests
        
    Returns:
        List of BlueprintResponse objects
    """
    try:
        results = []
        
        for req in request.requests:
            # Update configuration
            generator.config.image_size = req.image_size
            generator.config.quality = req.quality
            generator.model_type = req.model_type
            
            # Generate
            result = generator.generate_blueprint(
                room_types=req.room_types,
                dimensions=req.dimensions,
                style=req.style,
                additional_features=req.features
            )
            
            results.append(result)
        
        return {
            "success": True,
            "count": len(results),
            "results": results
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/models")
async def list_models():
    """List available AI models"""
    return {
        "models": [
            {
                "name": "dalle",
                "version": "dall-e-3",
                "description": "OpenAI DALL-E 3 for high-quality image generation"
            },
            {
                "name": "imagen",
                "version": "imagen-4.0",
                "description": "Google Imagen for photorealistic generation"
            }
        ]
    }

@app.post("/api/load-dataset")
async def load_dataset(dataset_name: str = "bankole/floor-plans-dataset"):
    """
    Load Hugging Face dataset for training/reference
    
    Args:
        dataset_name: Name of the dataset on Hugging Face Hub
    """
    try:
        result = generator.load_floor_plan_dataset(dataset_name)
        
        if result:
            return {
                "success": True,
                "message": f"Dataset '{dataset_name}' loaded successfully",
                "dataset_info": str(result)
            }
        else:
            raise HTTPException(status_code=500, detail="Failed to load dataset")
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Error handlers
@app.exception_handler(HTTPException)
async def http_exception_handler(request, exc):
    return JSONResponse(
        status_code=exc.status_code,
        content={"error": exc.detail, "success": False}
    )

@app.exception_handler(Exception)
async def general_exception_handler(request, exc):
    return JSONResponse(
        status_code=500,
        content={"error": str(exc), "success": False}
    )

# Run the application
if __name__ == "__main__":
    uvicorn.run(
        "api_server:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
'''

with open('api_server.py', 'w') as f:
    f.write(fastapi_code)

print("✅ Created: api_server.py (FastAPI version)")
print("\nThis FastAPI server is production-ready and optimized for:")
print("- ML model serving")
print("- Vercel deployment")
print("- High performance")
print("- Automatic API documentation")
