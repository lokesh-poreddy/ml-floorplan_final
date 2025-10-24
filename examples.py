"""
Example Usage Script - AI Blueprint Generator
==============================================
This script demonstrates how to use the blueprint generator
"""

import os
from blueprint_generator import BlueprintGenerator, BlueprintConfig

def example_1_basic_generation():
    """Example 1: Basic blueprint generation"""
    print("\n" + "="*60)
    print("Example 1: Basic Blueprint Generation")
    print("="*60)

    # Initialize generator
    api_key = os.getenv("OPENAI_API_KEY", "your-api-key-here")
    generator = BlueprintGenerator(api_key=api_key, model_type="dalle")

    # Generate a simple floor plan
    result = generator.generate_blueprint(
        room_types=["living room", "bedroom", "kitchen"],
        style="modern"
    )

    print(f"Success: {result['success']}")
    if result['success']:
        print(f"Image URL: {result['image_url']}")
        print(f"Model: {result['model']}")

def example_2_detailed_generation():
    """Example 2: Detailed blueprint with dimensions"""
    print("\n" + "="*60)
    print("Example 2: Detailed Blueprint with Dimensions")
    print("="*60)

    api_key = os.getenv("OPENAI_API_KEY", "your-api-key-here")
    config = BlueprintConfig(
        model_type="dalle",
        quality="hd",
        image_size="1792x1024",
        style="blueprint"
    )

    generator = BlueprintGenerator(api_key=api_key, config=config)

    # Generate detailed floor plan
    result = generator.generate_blueprint(
        room_types=["master bedroom", "bedroom 2", "bedroom 3", 
                   "living room", "dining room", "kitchen", 
                   "bathroom 1", "bathroom 2"],
        dimensions={
            "master bedroom": 25.0,
            "living room": 30.0,
            "kitchen": 15.0
        },
        style="contemporary",
        additional_features=["balcony", "walk-in closet", "open concept"]
    )

    print(f"Success: {result['success']}")
    if result['success']:
        # Save the image
        generator.save_image(result['image_url'], "detailed_blueprint.png")

def example_3_dataset_integration():
    """Example 3: Using Hugging Face dataset"""
    print("\n" + "="*60)
    print("Example 3: Dataset Integration")
    print("="*60)

    api_key = os.getenv("OPENAI_API_KEY", "your-api-key-here")
    generator = BlueprintGenerator(api_key=api_key)

    # Load dataset
    dataset = generator.load_floor_plan_dataset("bankole/floor-plans-dataset")

    if dataset:
        print(f"Dataset loaded: {dataset}")
        print("You can now use this dataset for training or reference")

def example_4_multiple_styles():
    """Example 4: Generate multiple style variations"""
    print("\n" + "="*60)
    print("Example 4: Multiple Style Variations")
    print("="*60)

    api_key = os.getenv("OPENAI_API_KEY", "your-api-key-here")
    generator = BlueprintGenerator(api_key=api_key)

    styles = ["modern", "traditional", "minimalist", "industrial"]
    room_types = ["living room", "bedroom", "kitchen", "bathroom"]

    for style in styles:
        print(f"\nGenerating {style} style...")
        result = generator.generate_blueprint(
            room_types=room_types,
            style=style
        )

        if result['success']:
            generator.save_image(result['image_url'], f"blueprint_{style}.png")
            print(f"✅ Saved: blueprint_{style}.png")

def example_5_imagen_generation():
    """Example 5: Using Google Imagen instead of DALL-E"""
    print("\n" + "="*60)
    print("Example 5: Google Imagen Generation")
    print("="*60)

    api_key = os.getenv("GOOGLE_API_KEY", "your-google-api-key-here")
    generator = BlueprintGenerator(api_key=api_key, model_type="imagen")

    result = generator.generate_blueprint(
        room_types=["office", "conference room", "break room"],
        style="corporate"
    )

    print(f"Success: {result['success']}")
    if result['success']:
        print(f"Generated {len(result.get('images', []))} image(s)")

def test_api_endpoints():
    """Test API endpoints using requests"""
    print("\n" + "="*60)
    print("Testing API Endpoints")
    print("="*60)

    import requests

    base_url = "http://localhost:8000"

    # Test health check
    print("\n1. Testing health endpoint...")
    response = requests.get(f"{base_url}/health")
    print(f"Status: {response.status_code}")
    print(f"Response: {response.json()}")

    # Test generation
    print("\n2. Testing generation endpoint...")
    payload = {
        "room_types": ["bedroom", "bathroom"],
        "style": "modern",
        "model_type": "dalle",
        "quality": "standard"
    }

    response = requests.post(f"{base_url}/api/generate", json=payload)
    print(f"Status: {response.status_code}")
    result = response.json()
    print(f"Success: {result.get('success')}")

    # Test models list
    print("\n3. Testing models endpoint...")
    response = requests.get(f"{base_url}/api/models")
    print(f"Available models: {response.json()}")

if __name__ == "__main__":
    print("\n" + "="*60)
    print("AI Blueprint Generator - Usage Examples")
    print("="*60)

    # Run examples
    try:
        example_1_basic_generation()
        example_2_detailed_generation()
        example_3_dataset_integration()
        # example_4_multiple_styles()  # Uncomment to generate multiple styles
        # example_5_imagen_generation()  # Uncomment if you have Google API

        # To test API endpoints, first start the server:
        # python api_server.py
        # Then uncomment the line below:
        # test_api_endpoints()

    except Exception as e:
        print(f"\n❌ Error: {e}")
        print("\nMake sure to:")
        print("1. Set your API key in environment variables")
        print("2. Install all dependencies: pip install -r requirements.txt")

    print("\n" + "="*60)
    print("Examples completed!")
    print("="*60)
