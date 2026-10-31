import subprocess
import json

SPREADSHEET_ID = "18N76pFnERLkq4fUCPT4KSuq6Mlcixu3K0qxO5-7kwyw"

def read_range(r):
    cmd = f"gsheets readonly read {SPREADSHEET_ID} \"{r}\" --json"
    res = subprocess.run(cmd, shell=True, capture_output=True, text=True)
    if res.returncode != 0:
        print("Error reading range:", r, res.stderr)
        return []
    return json.loads(res.stdout)

print("=== 1. AUDITING KARAKTER SHEET ===")
karakter_rows = read_range("Karakter!A2:N13")
print(f"Total Characters Read: {len(karakter_rows)}")
for r in karakter_rows:
    print(f" - {r[0]}: {r[1]} ({r[2]} · {r[3]}) | MBTI: {r[4]} | SKS: {r[5]} | Trait: {r[9]}")

print("\n=== 2. AUDITING TEKNIK SHEET ===")
teknik_rows = read_range("Teknik!A35:K40")
for r in teknik_rows:
    print(f" - {r[0]}: {r[1]} | Rarity: {r[3]} | E:{r[6]} J:{r[7]} S:{r[8]}")

print("\n=== 3. AUDITING JADWAL_KULIAH SHEET ===")
jadwal_rows = read_range("Jadwal_Kuliah!A2:L78")
print(f"Total Jadwal Rows Read: {len(jadwal_rows)}")
by_char = {}
for r in jadwal_rows[:73]:
    cid = r[0]
    by_char[cid] = by_char.get(cid, 0) + 1
for cid, cnt in sorted(by_char.items()):
    print(f" - {cid}: {cnt} courses")
print(f"Notes row 75: {jadwal_rows[73][0] if len(jadwal_rows) > 73 else 'None'}")

print("\n=== 4. AUDITING TUGAS_KARAKTER SHEET ===")
tasks_rows = read_range("Tugas_Karakter!A2:J256")
print(f"Total Tasks Read: {len(tasks_rows)}")
tasks_by_char = {}
for r in tasks_rows:
    cid = r[0]
    tasks_by_char[cid] = tasks_by_char.get(cid, 0) + 1
for cid, cnt in sorted(tasks_by_char.items()):
    print(f" - {cid}: {cnt} tasks")
print(f"First Task: {tasks_rows[0][3]} ({tasks_rows[0][4]})")
print(f"Last Task: {tasks_rows[-1][3]} ({tasks_rows[-1][4]})")
