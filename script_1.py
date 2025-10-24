# Create requirements.txt file
requirements = '''# AI Blueprint Generator - Requirements
# =====================================

# Core ML and API Libraries
openai>=1.12.0
google-generativeai>=0.3.0
datasets>=2.14.0
huggingface-hub>=0.19.0

# Image Processing
Pillow>=10.0.0
opencv-python>=4.8.0

# Web Framework
flask>=3.0.0
flask-cors>=4.0.0

# Data Processing
numpy>=1.24.0
pandas>=2.0.0

# HTTP Requests
requests>=2.31.0

# Environment Variables
python-dotenv>=1.0.0

# Optional: For FastAPI (alternative to Flask)
fastapi>=0.104.0
uvicorn>=0.24.0
pydantic>=2.5.0

# Optional: For advanced ML
scikit-learn>=1.3.0
torch>=2.0.0
transformers>=4.35.0
'''

with open('requirements.txt', 'w') as f:
    f.write(requirements)

print("✅ Created: requirements.txt")
print("\nContents:")
print("=" * 60)
print(requirements)
