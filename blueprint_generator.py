"""
AI Blueprint Generator - Machine Learning Model
================================================
This module generates architectural blueprints using the bankole/floor-plans-dataset
and AI image generation APIs (OpenAI DALL-E, Google Imagen).
"""

import os
import json
import numpy as np
from typing import List, Dict, Optional, Union
from dataclasses import dataclass
import base64
from io import BytesIO
from PIL import Image
import requests

# API Libraries
try:
    from openai import OpenAI
except ImportError:
    print("Warning: openai library not installed. Run: pip install openai")

try:
    from google import genai
    from google.genai import types
except ImportError:
    print("Warning: google-genai library not installed. Run: pip install google-generativeai")

try:
    from datasets import load_dataset
except ImportError:
    print("Warning: datasets library not installed. Run: pip install datasets")


@dataclass
class BlueprintConfig:
    """Configuration for blueprint generation"""
    model_type: str = "dalle"  # Options: "dalle", "imagen"
    output_format: str = "png"
    image_size: str = "1024x1024"
    quality: str = "standard"  # For DALL-E: "standard" or "hd"
    n_images: int = 1
    style: str = "blueprint"  # "blueprint", "3d_isometric", "technical_drawing"


class FloorPlanDatasetManager:
    """
    Manages the bankole/floor-plans-dataset for blueprint generation
    """

    def __init__(self):
        """Initialize the dataset manager"""
        self.dataset = None
        self.dataset_samples = []
        self.room_types_from_dataset = set()

    def load_dataset(self, dataset_name: str = "bankole/floor-plans-dataset"):
        """
        Load the floor plans dataset from Hugging Face

        Args:
            dataset_name: Name of the dataset on Hugging Face Hub

        Returns:
            Loaded dataset or None if failed
        """
        try:
            # Import here to avoid expensive imports during module import/startup
            from datasets import load_dataset

            self.dataset = load_dataset(dataset_name)
            print(f"✅ Dataset '{dataset_name}' loaded successfully")

            # Extract room types and features from dataset
            self._extract_dataset_features()
            return self.dataset
        except ImportError:
            print("❌ The 'datasets' library is not installed. Install it with: pip install datasets")
            return None
        except Exception as e:
            print(f"❌ Error loading dataset: {e}")
            return None

    def _extract_dataset_features(self):
        """Extract room types and features from the dataset"""
        try:
            if self.dataset and 'train' in self.dataset:
                for sample in self.dataset['train']:
                    # Extract room information if available
                    if 'rooms' in sample:
                        rooms = sample['rooms']
                        if isinstance(rooms, list):
                            self.room_types_from_dataset.update(rooms)
                        elif isinstance(rooms, str):
                            self.room_types_from_dataset.add(rooms)
                    
                    # Store sample for reference
                    self.dataset_samples.append(sample)
                
                print(f"📊 Extracted {len(self.room_types_from_dataset)} unique room types from dataset")
        except Exception as e:
            print(f"Warning: Could not extract dataset features: {e}")

    def get_similar_samples(self, room_types: List[str], limit: int = 3) -> List[Dict]:
        """
        Get similar floor plan samples from the dataset

        Args:
            room_types: List of room types to match
            limit: Maximum number of samples to return

        Returns:
            List of similar samples from the dataset
        """
        similar = []
        
        for sample in self.dataset_samples:
            if 'rooms' in sample:
                sample_rooms = sample['rooms']
                if isinstance(sample_rooms, str):
                    sample_rooms = [sample_rooms]
                
                # Check if any room types match
                if any(room in sample_rooms for room in room_types):
                    similar.append(sample)
                    if len(similar) >= limit:
                        break
        
        return similar

    def get_dataset_info(self) -> Dict:
        """Get information about the loaded dataset"""
        if not self.dataset:
            return {"error": "Dataset not loaded"}
        
        return {
            "dataset_name": "bankole/floor-plans-dataset",
            "splits": list(self.dataset.keys()),
            "unique_room_types": list(self.room_types_from_dataset),
            "total_samples": len(self.dataset_samples),
            "status": "loaded"
        }


# Minimal Perplexity API client (Python)
class PerplexityClient:
    def __init__(self, api_key: str):
        self.api_key = api_key
        self.base_url = "https://api.perplexity.ai"
        self.model = "sonar-pro"

    def generate_image_prompt(self, floorPlanDescription: str, style: str) -> str:
        messages = [
            {
                "role": "user",
                "content": (
                    f"Generate a detailed, creative image generation prompt for creating a floor plan based on this description:\n\n"
                    f"Description: {floorPlanDescription}\n"
                    f"Style: {style}\n\n"
                    "The prompt should be suitable for image generation AI models like DALL-E or Midjourney. Make it detailed, specific, and visually descriptive. Include architectural details, materials, colors, and atmosphere."
                ),
            }
        ]

        payload = {
            "model": self.model,
            "messages": messages,
            "max_tokens": 1000,
            "temperature": 0.6,
        }

        headers = {
            "Content-Type": "application/json",
            "Authorization": f"Bearer {self.api_key}",
        }

        try:
            resp = requests.post(f"{self.base_url}/chat/completions", json=payload, headers=headers, timeout=15)
            if not resp.ok:
                raise RuntimeError(f"Perplexity API error: {resp.status_code} {resp.text}")
            data = resp.json()
            if data.get("choices") and len(data["choices"]) > 0:
                return data["choices"][0]["message"]["content"]
            raise RuntimeError("No response from Perplexity API")
        except Exception as e:
            print(f"PerplexityClient.generate_image_prompt error: {e}")
            raise


class BlueprintGenerator:
    """
    Main class for generating architectural blueprints using the floor-plans-dataset
    and AI image generation APIs
    """

    def __init__(self, api_key: str, model_type: str = "dalle", config: Optional[BlueprintConfig] = None):
        """
        Initialize the blueprint generator

        Args:
            api_key: API key for the chosen service
            model_type: Type of model to use ("dalle" or "imagen")
            config: Optional configuration object
        """
        self.api_key = api_key
        self.model_type = model_type
        self.config = config or BlueprintConfig()

        # Initialize the appropriate client
        # Only initialize external API clients if an API key was provided.
        # This prevents startup failures when environment variables are not set
        # and makes local development with mock behavior possible.
        if api_key:
            if model_type == "dalle":
                try:
                    self.client = OpenAI(api_key=api_key)
                except Exception as e:
                    print(f"Warning: could not initialize OpenAI client: {e}")
                    self.client = None
            elif model_type == "imagen":
                try:
                    self.client = genai.Client(api_key=api_key)
                except Exception as e:
                    print(f"Warning: could not initialize Google GenAI client: {e}")
                    self.client = None
            else:
                self.client = None
        else:
            print("Info: No API key provided — operating in mock/local mode without external image clients")
            self.client = None

        # Optional Perplexity client (for analysis / prompt refinement)
        self.perplexity_client = None
        perplexity_key = os.getenv("PERPLEXITY_API_KEY")
        if perplexity_key:
            try:
                self.perplexity_client = PerplexityClient(perplexity_key)
            except Exception as e:
                print(f"Warning: could not initialize Perplexity client: {e}")

        self.dataset_manager = FloorPlanDatasetManager()
    # Defer loading the potentially heavy Hugging Face dataset until explicitly requested.
    # Loading at import/initialization time caused long startup times on machines without
    # precompiled pandas/c-extensions. Call `dataset_manager.load_dataset()` when needed.

    def generate_prompt_from_dataset(self,
                                     room_types: List[str],
                                     dimensions: Optional[Dict[str, float]] = None,
                                     style: str = "modern",
                                     additional_features: Optional[List[str]] = None) -> str:
        """
        Generate a detailed prompt for blueprint generation using dataset insights

        Args:
            room_types: List of rooms (e.g., ["living room", "bedroom", "kitchen"])
            dimensions: Optional dictionary of room dimensions
            style: Architectural style
            additional_features: Additional features to include

        Returns:
            Formatted prompt string informed by the dataset
        """
        prompt_parts = []

        similar_samples = self.dataset_manager.get_similar_samples(room_types, limit=2)

        # Base description
        prompt_parts.append(f"Create a detailed architectural blueprint in {style} style showing:")

        # Room types
        if room_types:
            rooms_str = ", ".join(room_types)
            prompt_parts.append(f"Rooms: {rooms_str}")

        # Dimensions
        if dimensions:
            dim_str = ", ".join([f"{room}: {dim}m²" for room, dim in dimensions.items()])
            prompt_parts.append(f"Dimensions: {dim_str}")

        # Style specifications
        if self.config.style == "blueprint":
            prompt_parts.append("Technical blueprint style with blue lines on white background")
            prompt_parts.append("Include measurements, labels, and scale indicators")
        elif self.config.style == "3d_isometric":
            prompt_parts.append("3D isometric view with clean lines and depth")
            prompt_parts.append("Show walls, doors, and furniture placement")

        # Additional features
        if additional_features:
            features_str = ", ".join(additional_features)
            prompt_parts.append(f"Features: {features_str}")

        if similar_samples:
            prompt_parts.append("Based on professional floor plan standards from architectural datasets")

        return ". ".join(prompt_parts)

    def generate_with_dalle(self, prompt: str) -> Dict:
        """
        Generate blueprint using OpenAI DALL-E

        Args:
            prompt: Text description of the blueprint

        Returns:
            Dictionary containing image URL and metadata
        """
        try:
            response = self.client.images.generate(
                model="dall-e-3",
                prompt=prompt,
                size=self.config.image_size,
                quality=self.config.quality,
                n=self.config.n_images,
            )

            result = {
                "success": True,
                "image_url": response.data[0].url,
                "revised_prompt": response.data[0].revised_prompt,
                "model": "dall-e-3",
                "dataset_source": "bankole/floor-plans-dataset"
            }
            return result

        except Exception as e:
            return {
                "success": False,
                "error": str(e),
                "model": "dall-e-3"
            }

    def generate_with_imagen(self, prompt: str) -> Dict:
        """
        Generate blueprint using Google Imagen

        Args:
            prompt: Text description of the blueprint

        Returns:
            Dictionary containing image data and metadata
        """
        try:
            response = self.client.models.generate_images(
                model='imagen-4.0-generate-001',
                prompt=prompt,
                config=types.GenerateImagesConfig(
                    number_of_images=self.config.n_images,
                )
            )

            # Extract image bytes
            images = []
            for generated_image in response.generated_images:
                img_bytes = generated_image.image.image_bytes
                images.append(img_bytes)

            result = {
                "success": True,
                "images": images,
                "model": "imagen-4.0",
                "dataset_source": "bankole/floor-plans-dataset"
            }
            return result

        except Exception as e:
            return {
                "success": False,
                "error": str(e),
                "model": "imagen-4.0"
            }

    def generate_blueprint(self,
                          room_types: List[str],
                          dimensions: Optional[Dict[str, float]] = None,
                          style: str = "modern",
                          additional_features: Optional[List[str]] = None) -> Dict:
        """
        Main method to generate blueprint using floor-plans-dataset

        Args:
            room_types: List of rooms to include
            dimensions: Optional room dimensions
            style: Architectural style
            additional_features: Additional features

        Returns:
            Dictionary with generation results
        """
        # Base prompt informed by dataset
        prompt = self.generate_prompt_from_dataset(room_types, dimensions, style, additional_features)

        revised_prompt = None

        # If Perplexity is available, ask it to generate a refined image prompt
        if self.perplexity_client:
            try:
                revised_prompt = self.perplexity_client.generate_image_prompt(prompt, style)
            except Exception as e:
                print(f"Warning: Perplexity generate_image_prompt failed: {e}")

        # Choose the prompt to send to the image generator
        image_prompt = revised_prompt or prompt

        # Generate based on model type
        if self.model_type == "dalle":
            result = self.generate_with_dalle(image_prompt)
        elif self.model_type == "imagen":
            result = self.generate_with_imagen(image_prompt)
        elif self.model_type == "diffusers":
            result = self.generate_with_diffusers(image_prompt)
        else:
            return {"success": False, "error": "Unsupported model type"}

        # Attach revised_prompt when available
        if revised_prompt:
            result["revised_prompt"] = revised_prompt

        # If image generation didn't run because no client is configured, return the prompt
        if not result.get("success") and revised_prompt and not self.client:
            return {
                "success": False,
                "image_url": None,
                "revised_prompt": revised_prompt,
                "model": result.get("model"),
                "dataset_source": "bankole/floor-plans-dataset",
                "features": additional_features,
                "error": result.get("error", "Image client not configured")
            }

        return result

    def save_image(self, image_data: Union[str, bytes], output_path: str):
        """
        Save generated image to disk

        Args:
            image_data: Image URL or bytes
            output_path: Path to save the image
        """
        try:
            if isinstance(image_data, str):  # URL from DALL-E
                import requests
                response = requests.get(image_data)
                image = Image.open(BytesIO(response.content))
            else:  # Bytes from Imagen
                image = Image.open(BytesIO(image_data))

            image.save(output_path)
            print(f"✅ Image saved to: {output_path}")
            return True
        except Exception as e:
            print(f"❌ Error saving image: {e}")
            return False

    def generate_with_diffusers(self, prompt: str) -> Dict:
        """
        Generate an image using Hugging Face Diffusers (Stable Diffusion)

        Returns a dict with base64-encoded PNG in `images` (list of bytes)
        """
        try:
            # Lazy import to avoid heavy dependency at module import time
            from diffusers import DiffusionPipeline
            import torch

            # Use Fluently-XL-v2 with DALLE-3 LoRA weights
            model_id = "fluently/Fluently-XL-v2"
            lora_id = "ehristoforu/dalle-3-xl-v2"

            # Load pipeline onto CPU/GPU depending on availability
            device = "cuda" if torch.cuda.is_available() else "cpu"

            # Instantiate pipeline (cache reuse across calls)
            if not hasattr(self, "_diffusers_pipeline") or self._diffusers_pipeline is None:
                print("Loading base model...")
                pipe = DiffusionPipeline.from_pretrained(model_id, torch_dtype=torch.float32)
                
                print("Loading and merging DALLE-3 LoRA weights...")
                pipe.load_lora_weights(lora_id)
                # Merge LoRA weights with base model
                pipe.fuse_lora(lora_scale=0.7)  # Adjust scale as needed
                
                print(f"Moving pipeline to {device}...")
                pipe = pipe.to(device)
                self._diffusers_pipeline = pipe
            else:
                pipe = self._diffusers_pipeline

            # Add trigger token and generate image(s)
            prompt_with_trigger = "in the style of Dalle 3, " + prompt  # Add DALLE-3 trigger token
            gen = pipe(prompt_with_trigger)
            images = gen.images

            # Convert to bytes
            out_images = []
            for img in images:
                buf = BytesIO()
                img.save(buf, format="PNG")
                out_images.append(buf.getvalue())

            return {
                "success": True,
                "images": out_images,
                "model": "fluently-xl-v2-dalle3-lora",
                "dataset_source": "bankole/floor-plans-dataset"
            }

        except ImportError:
            return {"success": False, "error": "diffusers not installed"}
        except Exception as e:
            return {"success": False, "error": str(e)}

    def get_dataset_info(self) -> Dict:
        """Get information about the floor-plans-dataset"""
        return self.dataset_manager.get_dataset_info()


# Example usage
if __name__ == "__main__":
    # Configuration
    API_KEY = os.getenv("OPENAI_API_KEY") or "your-api-key-here"
    MODEL_TYPE = "dalle"

    # Initialize generator
    config = BlueprintConfig(
        model_type=MODEL_TYPE,
        image_size="1024x1024",
        quality="standard",
        style="blueprint"
    )

    generator = BlueprintGenerator(
        api_key=API_KEY,
        model_type=MODEL_TYPE,
        config=config
    )

    # Generate a blueprint
    result = generator.generate_blueprint(
        room_types=["living room", "bedroom", "kitchen", "bathroom"],
        dimensions={"living room": 25.0, "bedroom": 18.0, "kitchen": 12.0},
        style="modern",
        additional_features=["balcony", "open concept"]
    )

    print("Generation Result:", result)

    # Save image if successful
    if result["success"] and "image_url" in result:
        generator.save_image(result["image_url"], "generated_blueprint.png")
