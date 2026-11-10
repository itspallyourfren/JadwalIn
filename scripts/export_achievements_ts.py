# -*- coding: utf-8 -*-
import json

with open(r'd:\JadwalIn\docs\achievements_120.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

lines = []
lines.append("// src/data/achievementsData.ts - Master Katalog 158 Capaian Mahasiswa Jadwal-In!")
lines.append("import type { AchievementData, AchievementId } from './types'")
lines.append("")
lines.append("export const ACHIEVEMENTS_DATA: readonly AchievementData[] = [")

for item in data:
    lines.append("  {")
    lines.append(f"    no: {item['no']},")
    lines.append(f"    id: '{item['id']}',")
    lines.append(f"    name: {json.dumps(item['name'], ensure_ascii=False)},")
    lines.append(f"    category: {json.dumps(item['category'], ensure_ascii=False)},")
    lines.append(f"    sub_category: {json.dumps(item['sub_category'], ensure_ascii=False)},")
    lines.append(f"    type: {json.dumps(item['type'], ensure_ascii=False)},")
    lines.append(f"    series: {json.dumps(item['series'], ensure_ascii=False)},")
    lines.append(f"    tier: {json.dumps(item['tier'], ensure_ascii=False)},")
    lines.append(f"    rarity: {json.dumps(item['rarity'], ensure_ascii=False)},")
    lines.append(f"    desc: {json.dumps(item['desc'], ensure_ascii=False)},")
    lines.append(f"    hint: {json.dumps(item['hint'], ensure_ascii=False)},")
    lines.append(f"    logic: {json.dumps(item['logic'], ensure_ascii=False)},")
    lines.append(f"    trigger: {json.dumps(item['trigger'], ensure_ascii=False)},")
    lines.append("  },")

lines.append("] as const")
lines.append("")
lines.append("export const ACHIEVEMENTS_MAP: Record<AchievementId, AchievementData> = Object.fromEntries(")
lines.append("  ACHIEVEMENTS_DATA.map((a) => [a.id, a])")
lines.append(") as Record<AchievementId, AchievementData>")
lines.append("")
lines.append("export const getAchievementById = (id: AchievementId): AchievementData | undefined => ACHIEVEMENTS_MAP[id]")
lines.append("")

output_path = r'd:\JadwalIn\game\src\data\achievementsData.ts'
with open(output_path, 'w', encoding='utf-8') as f:
    f.write('\n'.join(lines))

print(f"Generated {output_path} with {len(data)} achievements.")
