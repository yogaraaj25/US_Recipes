import json
from database import SessionLocal
from models import Recipe

def clean_int(value):
    return None if value in ["NaN", None, ""] else int(value)

def clean_float(value):
    return None if value in ["NaN", None, ""] else float(value)

db = SessionLocal()

with open("recipes.json", "r", encoding="utf-8") as f:
    raw = json.load(f)
    data = raw.values()   # ✅ THIS IS THE KEY LINE

for item in data:
    recipe = Recipe(
        cuisine=item.get("cuisine") or item.get("Continent"),
        title=item.get("title"),
        rating=clean_float(item.get("rating")),
        prep_time=clean_int(item.get("prep_time")),
        cook_time=clean_int(item.get("cook_time")),
        total_time=clean_int(item.get("total_time")),
        description=item.get("description"),
        nutrients=item.get("nutrients"),
        serves=item.get("serves"),
    )
    db.add(recipe)

db.commit()
db.close()

print("✅ JSON data loaded successfully")

