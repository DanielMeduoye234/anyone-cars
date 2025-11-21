import os
import urllib.request

videos = [
    {
        "url": "https://assets.mixkit.co/videos/preview/mixkit-man-walking-in-a-modern-building-4055-large.mp4",
        "filename": "public/videos/scene1.mp4"
    },
    {
        "url": "https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-person-holding-car-keys-4004-large.mp4",
        "filename": "public/videos/scene2.mp4"
    },
    {
        "url": "https://assets.mixkit.co/videos/preview/mixkit-man-driving-a-car-on-a-highway-4002-large.mp4",
        "filename": "public/videos/scene3.mp4"
    }
]

headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
    "Referer": "https://mixkit.co/"
}

os.makedirs("public/videos", exist_ok=True)

for video in videos:
    print(f"Downloading {video['filename']}...")
    try:
        req = urllib.request.Request(video["url"], headers=headers)
        with urllib.request.urlopen(req) as response, open(video["filename"], "wb") as out_file:
            out_file.write(response.read())
        print(f"Successfully downloaded {video['filename']}")
    except Exception as e:
        print(f"Failed to download {video['filename']}: {e}")
