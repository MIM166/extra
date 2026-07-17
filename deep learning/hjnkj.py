import requests

def get_express_versions():
    # Correct API endpoint for npm registry to fetch package details
    url = "https://registry.npmjs.org/express"
    response = requests.get(url)
    
    if response.status_code == 200:
        data = response.json()
        # Extracting all version numbers
        versions = list(data['versions'].keys())
        return versions
    else:
        print(f"Failed to fetch data. Status code: {response.status_code}")
        return []

express_versions = get_express_versions()
if express_versions:
    print(", ".join(express_versions))
