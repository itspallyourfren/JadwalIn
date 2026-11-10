# -*- coding: utf-8 -*-
"""
Deep Validation Report for all 158 achievements.
"""

import json

with open(r'd:\JadwalIn\docs\achievements_120.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

triggers = {}
tiers = {}
categories = {}

for x in data:
    triggers[x['trigger']] = triggers.get(x['trigger'], 0) + 1
    tiers[x['tier']] = tiers.get(x['tier'], 0) + 1
    categories[x['category']] = categories.get(x['category'], 0) + 1

print("=== DISTRIBUSI TRIGGER ===")
for k, v in triggers.items():
    print(f"  {k}: {v} capaian")

print("\n=== DISTRIBUSI TIER ===")
for k, v in tiers.items():
    print(f"  {k}: {v} capaian")

print("\n=== DISTRIBUSI KATEGORI ===")
for k, v in categories.items():
    print(f"  {k}: {v} capaian")

# Cek kelengkapan kolom
missing_fields = []
for x in data:
    for field in ['no', 'id', 'name', 'category', 'sub_category', 'type', 'series', 'tier', 'rarity', 'desc', 'hint', 'logic', 'trigger']:
        if field not in x or x[field] is None or str(x[field]).strip() == '':
            missing_fields.append((x['id'], field))

print(f"\nKolom Kosong/Hilang: {len(missing_fields)}")
if missing_fields:
    print("Ditemukan field kosong:", missing_fields)
else:
    print("Semua 158 baris memiliki 13 kolom lengkap 100% tanpa ada field kosong!")
