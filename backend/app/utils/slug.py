import re

def slugify(text: str):
    return re.sub(r"[^a-zA-Z0-9]+", "-", text.lower()).strip("-")