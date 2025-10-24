"""
FastAPI Blueprint Generator API
================================
Production-ready API server for blueprint generation using bankole/floor-plans-dataset
Optimized for ML model serving and Vercel deployment
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Union
import uvicorn
import os
from blueprint_generator import BlueprintGenerator, BlueprintConfig

# Initialize FastAPI app
app = FastAPI(
    title="AI Blueprint Generator API",
    description="Generate architectural blueprints using bankole/floor-plans-dataset",
    version="1.0.0"
)

# Add CORS middleware for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for request/response validation
class BlueprintRequest(BaseModel):
    room_types: List[str] = Field(..., description="List of room types", example=["living room", "bedroom", "kitchen"])
    dimensions: Optional[Dict[str, float]] = Field(None, description="Room dimensions in square meters")
    style: str = Field(default="modern", description="Architectural style")
    # Accept either a list of features or a comma-separated string for flexibility
    features: Optional[Union[List[str], str]] = Field(None, description="Additional features")
    model_type: str = Field(default="dalle", description="AI model to use: dalle or imagen")
    image_size: str = Field(default="1024x1024", description="Output image size")
    quality: str = Field(default="standard", description="Image quality: standard or hd")

class BlueprintResponse(BaseModel):
    success: bool
    image_url: Optional[str] = None
    revised_prompt: Optional[str] = None
    model: str
    dataset_source: Optional[str] = None
    features: Optional[List[str]] = None
    error: Optional[str] = None

class BatchBlueprintRequest(BaseModel):
    requests: List[BlueprintRequest]

class HealthResponse(BaseModel):
    status: str
    version: str
    available_models: List[str]
    dataset_status: str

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

    print("✅ Blueprint Generator initialized with bankole/floor-plans-dataset")

@app.get("/", response_model=HealthResponse)
async def root():
    """Root endpoint - API information"""
    return {
        "status": "running",
        "version": "1.0.0",
        "available_models": ["dalle", "imagen"],
        "dataset_status": "bankole/floor-plans-dataset loaded"
    }

@app.get("/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "version": "1.0.0",
        "available_models": ["dalle", "imagen"],
        "dataset_status": "bankole/floor-plans-dataset loaded"
    }

@app.post("/api/generate", response_model=BlueprintResponse)
async def generate_blueprint(request: BlueprintRequest):
    """
    Generate a single blueprint using floor-plans-dataset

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

        # Normalize features into a consistent list (API-level normalization)
        def normalize_features(f):
            if not f:
                return []
            if isinstance(f, list):
                return [str(x).strip() for x in f if str(x).strip()]
            if isinstance(f, str):
                return [s.strip() for s in f.split(",") if s.strip()]
            return [str(f)]

        result["features"] = normalize_features(request.features)

        return BlueprintResponse(**result)

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/batch-generate")
async def batch_generate_blueprints(request: BatchBlueprintRequest):
    """
    Generate multiple blueprints in batch using floor-plans-dataset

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

            # Normalize features for each result
            def normalize_features(f):
                if not f:
                    return []
                if isinstance(f, list):
                    return [str(x).strip() for x in f if str(x).strip()]
                if isinstance(f, str):
                    return [s.strip() for s in f.split(",") if s.strip()]
                return [str(f)]

            result["features"] = normalize_features(req.features)

            results.append(result)

        return {
            "success": True,
            "count": len(results),
            "results": results,
            "dataset_source": "bankole/floor-plans-dataset"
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
        ],
        "dataset": "bankole/floor-plans-dataset"
    }

@app.get("/api/dataset-info")
async def get_dataset_info():
    """
    Get information about the loaded floor-plans-dataset
    """
    try:
        info = generator.get_dataset_info()
        return {
            "success": True,
            "dataset_info": info
        }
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
