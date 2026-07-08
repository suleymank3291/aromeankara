import json
import os
import urllib.request
import re

with open('/home/svleymank/Desktop/ccode projects/aromeankara/config/dataset_instagram-scraper_2026-07-07_13-11-25-510.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

out_dir = '/home/svleymank/Desktop/ccode projects/aromeankara/web/public/ig_temp'
os.makedirs(out_dir, exist_ok=True)

idx = 1
for item in data:
    if item.get('isVideo'):
        continue
    url = item.get('displayUrl') or item.get('url')
    if not url:
        continue
    
    caption = item.get('caption', '')
    if not caption:
        caption = 'no_caption'
    
    clean_caption = re.sub(r'[^a-zA-Z0-9]', '_', caption)[:30]
    filename = f"{idx:03d}_{clean_caption}.jpg"
    filepath = os.path.join(out_dir, filename)
    
    try:
        urllib.request.urlretrieve(url, filepath)
        print(f"Downloaded {filename}")
        idx += 1
    except Exception as e:
        print(f"Error downloading {filename}: {e}")

