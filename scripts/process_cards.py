import json
import re
import os
import urllib.request
from PIL import Image

output_path = r"C:\Users\itspallyourfren\.gemini\antigravity\brain\70a06211-e99b-4c12-85a6-a5355b5dff19\.system_generated\steps\96\output.txt"
with open(output_path, "r", encoding="utf-8") as f:
    txt = f.read()

json_str = re.sub(r"\[Resource offloaded to .*?\]", "", txt).strip()
data = json.loads(json_str)

urls = data["job"]["urls"]
print(f"Total exported URLs: {len(urls)}")

# Mapping page number to asset filename
page_to_filename = {
    1: "tek_01_pomodoro.webp",
    2: "tek_02_task_chunking.webp",
    3: "tek_03_temptation_bundling.webp",
    4: "tek_04_zeigarnik.webp",
    5: "tek_05_seinfeld.webp",
    6: "tek_06_85_rule.webp",
    7: "tek_07_ulysses.webp",
    8: "tek_08_10_minute.webp",
    9: "tek_09_eat_that_frog.webp",
    10: "tek_10_pareto.webp",
    11: "tek_11_1_3_5.webp",
    12: "tek_12_time_blocking.webp",
    13: "tek_13_woop.webp",
    14: "tek_14_premortem.webp",
    15: "tek_15_feynman.webp",
    16: "tek_16_recall.webp",
    17: "tek_17_sq3r.webp",
    18: "tek_18_blurting.webp",
    19: "tek_19_interleaving.webp",
    20: "tek_20_leitner.webp",
    21: "tek_21_mind_mapping.webp",
    22: "tek_22_dual_coding.webp",
    23: "tek_23_side_hustle.webp",
    24: "tek_24_exhaust.webp",
    25: "tek_25_eisenhower_matrix.webp",
    26: "tek_26_structured_procrastination.webp",
    27: "tek_27_action_method_sprint.webp",
    28: "tek_28_ivy_lee_method.webp",
    29: "tek_29_flow_state_sprint.webp",
    30: "tek_30_kanban_focus.webp",
    31: "tek_31_5_second_rule.webp",
    32: "tek_32_rubber_duck_debugging.webp",
    33: "tek_33_biological_prime_time.webp",
    34: "tek_34_parkinson_law.webp",
    35: "tek_35_habit_stacking.webp",
}

target_dir = r"D:\JadwalIn\game\public\assets\cards"
temp_dir = r"D:\JadwalIn\scripts\temp_png"
os.makedirs(temp_dir, exist_ok=True)

processed_count = 0
for idx, url in enumerate(urls):
    # Match the page index from the URL path: e.g. /0005-7819894087083189183.png
    match = re.search(r"/(\d{4})-[^?]+\.png", url)
    if not match:
        print(f"URL {idx} no page pattern match: {url[:80]}")
        continue
    page_num = int(match.group(1))
    filename = page_to_filename.get(page_num)
    if not filename:
        print(f"Unknown page number {page_num}")
        continue

    temp_png = os.path.join(temp_dir, f"page_{page_num:02d}.png")
    final_webp = os.path.join(target_dir, filename)

    print(f"Downloading Page {page_num} -> {filename}...")
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req) as resp, open(temp_png, "wb") as out_f:
        out_f.write(resp.read())

    # Open with PIL and convert to WebP with transparency preserved and compressed
    with Image.open(temp_png) as img:
        img = img.convert("RGBA")
        # Save as optimized webp
        img.save(final_webp, "WEBP", quality=85, method=6)

    orig_size = os.path.getsize(temp_png)
    webp_size = os.path.getsize(final_webp)
    print(f"  Saved {filename}: {orig_size / 1024:.1f} KB PNG -> {webp_size / 1024:.1f} KB WebP")
    processed_count += 1

print(f"\nSuccessfully processed {processed_count} card assets!")
