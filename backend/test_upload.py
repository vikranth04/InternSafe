import requests

with open("test.txt", "w") as f:
    f.write("This is a test document saying that you are hired for a scam internship and need to pay $500.")

url = "http://127.0.0.1:8000/api/upload"
files = {'file': ('test.txt', open('test.txt', 'rb'), 'text/plain')}

try:
    response = requests.post(url, files=files)
    print("Status:", response.status_code)
    print("Response:", response.json())
except Exception as e:
    print("Error:", e)
