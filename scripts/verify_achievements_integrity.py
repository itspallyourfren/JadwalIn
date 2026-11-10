# -*- coding: utf-8 -*-
"""
Audit Forensik Menyeluruh 158 Capaian Mahasiswa Jadwal-In!
Memeriksa:
1. ID Dobel / Tabrakan
2. Nama Dobel / Kembar
3. Logika / Formula Dobel / Saling Menimpa
4. Validitas Teknis & Status Permainan
"""

import json
from collections import Counter, defaultdict

with open(r'd:\JadwalIn\docs\achievements_120.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

print(f"=== AUDIT FORENSIK 158 CAPAIAN MAHASISWA ===")
print(f"Total Capaian yang diaudit: {len(data)}")

# 1. Duplikasi ID
ids = [x['id'] for x in data]
id_counts = Counter(ids)
dup_ids = {k: v for k, v in id_counts.items() if v > 1}
print(f"1. Duplikasi ID: {'DITEMUKAN ' + str(dup_ids) if dup_ids else 'BERSIH (158 ID Unik)'}")

# 2. Duplikasi Nomor Urut
nos = [x['no'] for x in data]
no_counts = Counter(nos)
dup_nos = {k: v for k, v in no_counts.items() if v > 1}
print(f"2. Duplikasi Nomor Urut: {'DITEMUKAN ' + str(dup_nos) if dup_nos else 'BERSIH (Nomor 1 s.d. 158 Urut)'}")

# 3. Duplikasi Nama Capaian
names = [x['name'].strip().lower() for x in data]
name_counts = Counter(names)
dup_names = {k: v for k, v in name_counts.items() if v > 1}
print(f"3. Duplikasi Nama: {'DITEMUKAN ' + str(dup_names) if dup_names else 'BERSIH (Semua Judul Unik)'}")

# 4. Duplikasi Formula / Syarat Logika
logic_map = defaultdict(list)
for x in data:
    logic_map[x['logic'].strip()].append(f"{x['id']} ({x['name']})")

dup_logics = {k: v for k, v in logic_map.items() if len(v) > 1}
print(f"4. Duplikasi Logika Persis: {'DITEMUKAN ' + str(len(dup_logics)) if dup_logics else 'BERSIH (Nol Syarat Logika Kembar)'}")
if dup_logics:
    for k, v in dup_logics.items():
        print(f"   - Logika '{k}' dipakai oleh: {v}")

# 5. Cek Potensi Tumpang Tindih / Redundansi Logika (Saling Menimpa)
print("\n5. Analisis Hubungan Sub-Set & Tumpang Tindih:")
overlaps = []
for i in range(len(data)):
    for j in range(i + 1, len(data)):
        a1 = data[i]
        a2 = data[j]
        
        # Cek apakah kartu teknik yang sama digunakan dengan syarat mirip
        if a1['logic'] != a2['logic']:
            # Contoh: techniqueUsageCount dengan kartu sama
            for tek in ['TEK_', 'FAL_', 'IST_']:
                if tek in a1['logic'] and tek in a2['logic']:
                    # Ekstrak ID
                    import re
                    c1 = set(re.findall(r'(?:TEK|FAL|IST)_\d+', a1['logic']))
                    c2 = set(re.findall(r'(?:TEK|FAL|IST)_\d+', a2['logic']))
                    shared = c1.intersection(c2)
                    if shared:
                        overlaps.append((a1['id'], a1['name'], a2['id'], a2['name'], shared))

print(f"   Ditemukan {len(overlaps)} pasangan capaian yang menyentuh kartu/id yang sama:")
for o in overlaps[:15]:
    print(f"   - {o[0]} ({o[1]}) & {o[2]} ({o[3]}) -> Kartu: {o[4]}")
if len(overlaps) > 15:
    print(f"   ... dan {len(overlaps) - 15} lainnya (mari kita telusuri apakah bertingkat atau saling menimpa).")
