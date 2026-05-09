import requests
import base64
from io import BytesIO
from PIL import Image

# Configuration for Stable Diffusion WebUI (Automatic1111)
# Launch with: python launch.py --nowebui --api

SD_API_URL = "http://127.0.0.1:7860/sdapi/v1/img2img"

def process_render(input_image_path: str, prompt: str):
    with open(input_image_path, "rb") as f:
        encoded_image = base64.b64encode(f.read()).decode('utf-8')

    payload = {
        "init_images": [encoded_image],
        "prompt": f"architectural render, {prompt}, masterpiece, 8k, photorealistic",
        "negative_prompt": "deformed geometry, warped lines, blurry, messy",
        "sampler_name": "Euler a",
        "steps": 20,
        "cfg_scale": 7,
        "width": 1024,
        "height": 768,
        "alwayson_scripts": {
            "ControlNet": {
                "args": [
                    {
                        "input_image": encoded_image,
                        "model": "control_v11p_sd15_mlsd [32a937a4]",  # MLSD for straight lines
                        "module": "mlsd",
                        "weight": 1.0,
                        "resize_mode": "Just Resize",
                        "lowvram": False,
                        "processor_res": 512,
                        "threshold_a": 0.1,
                        "threshold_b": 0.1,
                        "guidance_start": 0.0,
                        "guidance_end": 1.0,
                        "control_mode": "Balanced"
                    }
                ]
            }
        }
    }

    response = requests.post(SD_API_URL, json=payload)
    result = response.json()
    
    # Save output
    output_image = Image.open(BytesIO(base64.b64decode(result['images'][0])))
    output_image.save("output_render.png")
