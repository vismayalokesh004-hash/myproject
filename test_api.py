import requests
import json

url = "http://127.0.0.1:8000/predict"

with open("test.jpg", "rb") as f:
    files = {"file": f}
    response = requests.post(url, files=files)

# Pretty print JSON
data = response.json()
print(json.dumps(data, indent=4))