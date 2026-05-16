import os
import google.generativeai as genai
from dotenv import load_dotenv

def main():
    load_dotenv()
    api_key = os.getenv("GEMINI_API_KEY")
    
    if not api_key or api_key == "your_actual_api_key_here":
        print("ERROR: API key not found in .env file.")
        return

    print("Checking API Key against Google servers...")
    genai.configure(api_key=api_key)

    try:
        models = genai.list_models()
        print("\nSUCCESS! Your API key is valid.")
        print("Here are the text generation models your key actually has access to:\n")
        
        found_any = False
        for m in models:
            if 'generateContent' in m.supported_generation_methods:
                print(f" - {m.name}")
                found_any = True
                
        if not found_any:
            print("Your key is valid, but it has ZERO access to any text generation models!")
            
    except Exception as e:
        print("\nFAILED TO CONNECT TO GOOGLE API:")
        print(e)

if __name__ == "__main__":
    main()
