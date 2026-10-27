"""
Script untuk memformat seluruh 16 sheet di Google Spreadsheet online
agar memiliki visual UI yang elegan, terbaca jelas, rapi, dan nyaman untuk copywriter:
- Sticky frozen header
- Header bergaya Dark Coffee & Warm Roast
- Kolom 'Usulan Revisi Copywriter' di-highlight warna Soft Mint & Emerald
- Garis batas sel (grid borders) warna warm coffee line
- Text wrap & vertical top alignment
- Auto column width yang proporsional
"""

import json
import subprocess
import os
import openpyxl

SPREADSHEET_ID = '198cRraKuem-Q7-Ez2s6QnAg0jLqjTjWHc_UpwtU1qzo'
GSHEETS_CLI = r'C:\Users\itspallyourfren\.gemini\antigravity\plugin_data\gsheets\bin\gsheets-986250228.exe'
XLSX_PATH = r'd:\JadwalIn\COPYWRITING_MASTER_JADWALIN.xlsx'

SHEET_IDS = {
    '00_INDEX_DAN_PETUNJUK': 0,
    '01_MAIN_MENU': 62322286,
    '02_PILIH_KARAKTER': 2017398020,
    '03_KARTU_TEKNIK_35': 125051108,
    '04_TEKNIK_DUNIA_NYATA': 265568282,
    '05_TUGAS_MAHASISWA': 1671490532,
    '06_JADWAL_KULIAH': 1240960807,
    '07_ISTIRAHAT_REHAT': 557284333,
    '08_EVENT_KAMPUS': 1791356737,
    '09_KONDISI_BUFF_DEBUFF': 77088936,
    '10_HUD_MEJA_BELAJAR': 1562100010,
    '11_DOSSIER_AKADEMIK': 2126985589,
    '12_TUTORIAL_LENGKAP': 161136594,
    '13_ENDING_RAPOR_MAPS15': 2001274395,
    '14_SISTEM_MODAL_LOG': 1321182829,
    '15_GLOSARIUM_MEKANIK': 1698663993
}

def rgb(r, g, b):
    return {'red': r / 255.0, 'green': g / 255.0, 'blue': b / 255.0}

def build_sheet_requests(sheet_name, sheet_id, max_rows):
    requests = []
    
    # 1. Freeze Header (Row 1-3)
    requests.append({
        'updateSheetProperties': {
            'properties': {
                'sheetId': sheet_id,
                'gridProperties': {'frozenRowCount': 3}
            },
            'fields': 'gridProperties.frozenRowCount'
        }
    })
    
    is_index = (sheet_name == '00_INDEX_DAN_PETUNJUK')
    num_cols = 5 if is_index else 9

    # 2. Merge Title & Subtitle
    requests.append({
        'mergeCells': {
            'range': {'sheetId': sheet_id, 'startRowIndex': 0, 'endRowIndex': 1, 'startColumnIndex': 0, 'endColumnIndex': num_cols},
            'mergeType': 'MERGE_ALL'
        }
    })
    requests.append({
        'mergeCells': {
            'range': {'sheetId': sheet_id, 'startRowIndex': 1, 'endRowIndex': 2, 'startColumnIndex': 0, 'endColumnIndex': num_cols},
            'mergeType': 'MERGE_ALL'
        }
    })

    # 3. Format Title Banner (Row 0)
    requests.append({
        'repeatCell': {
            'range': {'sheetId': sheet_id, 'startRowIndex': 0, 'endRowIndex': 1, 'startColumnIndex': 0, 'endColumnIndex': num_cols},
            'cell': {
                'userEnteredFormat': {
                    'backgroundColor': rgb(61, 38, 20), # Dark Coffee #3D2614
                    'textFormat': {'bold': True, 'fontSize': 13, 'foregroundColor': rgb(255, 255, 255)},
                    'verticalAlignment': 'MIDDLE',
                    'horizontalAlignment': 'LEFT'
                }
            },
            'fields': 'userEnteredFormat(backgroundColor,textFormat,verticalAlignment,horizontalAlignment)'
        }
    })

    # 4. Format Subtitle / Info (Row 1)
    requests.append({
        'repeatCell': {
            'range': {'sheetId': sheet_id, 'startRowIndex': 1, 'endRowIndex': 2, 'startColumnIndex': 0, 'endColumnIndex': num_cols},
            'cell': {
                'userEnteredFormat': {
                    'backgroundColor': rgb(250, 246, 238), # Warm Paper Cream #FAF6EE
                    'textFormat': {'italic': True, 'fontSize': 10, 'foregroundColor': rgb(122, 88, 58)},
                    'verticalAlignment': 'MIDDLE',
                    'horizontalAlignment': 'LEFT'
                }
            },
            'fields': 'userEnteredFormat(backgroundColor,textFormat,verticalAlignment,horizontalAlignment)'
        }
    })

    # 5. Format Column Headers (Row 2)
    requests.append({
        'repeatCell': {
            'range': {'sheetId': sheet_id, 'startRowIndex': 2, 'endRowIndex': 3, 'startColumnIndex': 0, 'endColumnIndex': num_cols},
            'cell': {
                'userEnteredFormat': {
                    'backgroundColor': rgb(92, 61, 36), # Coffee Roast #5C3D24
                    'textFormat': {'bold': True, 'fontSize': 10, 'foregroundColor': rgb(255, 255, 255)},
                    'verticalAlignment': 'MIDDLE',
                    'horizontalAlignment': 'CENTER',
                    'wrapStrategy': 'WRAP'
                }
            },
            'fields': 'userEnteredFormat(backgroundColor,textFormat,verticalAlignment,horizontalAlignment,wrapStrategy)'
        }
    })

    # If content sheet, highlight Column G Header (Usulan Revisi)
    if not is_index:
        requests.append({
            'repeatCell': {
                'range': {'sheetId': sheet_id, 'startRowIndex': 2, 'endRowIndex': 3, 'startColumnIndex': 6, 'endColumnIndex': 7},
                'cell': {
                    'userEnteredFormat': {
                        'backgroundColor': rgb(6, 95, 70), # Dark Emerald #065F46
                        'textFormat': {'bold': True, 'fontSize': 10, 'foregroundColor': rgb(255, 255, 255)},
                        'verticalAlignment': 'MIDDLE',
                        'horizontalAlignment': 'CENTER'
                    }
                },
                'fields': 'userEnteredFormat(backgroundColor,textFormat,verticalAlignment,horizontalAlignment)'
            }
        })

    # 6. Data Rows Formatting (Row 3 onwards)
    requests.append({
        'repeatCell': {
            'range': {'sheetId': sheet_id, 'startRowIndex': 3, 'endRowIndex': max_rows, 'startColumnIndex': 0, 'endColumnIndex': num_cols},
            'cell': {
                'userEnteredFormat': {
                    'verticalAlignment': 'TOP',
                    'wrapStrategy': 'WRAP',
                    'textFormat': {'fontSize': 10}
                }
            },
            'fields': 'userEnteredFormat(verticalAlignment,wrapStrategy,textFormat)'
        }
    })

    # Alternating soft zebra rows
    for r in range(3, max_rows):
        if r % 2 == 1: # Odd row soft paper tint
            requests.append({
                'repeatCell': {
                    'range': {'sheetId': sheet_id, 'startRowIndex': r, 'endRowIndex': r + 1, 'startColumnIndex': 0, 'endColumnIndex': num_cols},
                    'cell': {
                        'userEnteredFormat': {
                            'backgroundColor': rgb(250, 247, 242)
                        }
                    },
                    'fields': 'userEnteredFormat.backgroundColor'
                }
            })

    # If content sheet, highlight Column G Data Cells with Soft Mint
    if not is_index:
        requests.append({
            'repeatCell': {
                'range': {'sheetId': sheet_id, 'startRowIndex': 3, 'endRowIndex': max_rows, 'startColumnIndex': 6, 'endColumnIndex': 7},
                'cell': {
                    'userEnteredFormat': {
                        'backgroundColor': rgb(240, 253, 244) # Soft Emerald Tint #F0FDF4
                    }
                },
                'fields': 'userEnteredFormat.backgroundColor'
            }
        })

    # 7. Grid Borders
    requests.append({
        'updateBorders': {
            'range': {'sheetId': sheet_id, 'startRowIndex': 2, 'endRowIndex': max_rows, 'startColumnIndex': 0, 'endColumnIndex': num_cols},
            'top': {'style': 'SOLID', 'color': rgb(212, 195, 163)},
            'bottom': {'style': 'SOLID', 'color': rgb(212, 195, 163)},
            'left': {'style': 'SOLID', 'color': rgb(212, 195, 163)},
            'right': {'style': 'SOLID', 'color': rgb(212, 195, 163)},
            'innerHorizontal': {'style': 'SOLID', 'color': rgb(212, 195, 163)},
            'innerVertical': {'style': 'SOLID', 'color': rgb(212, 195, 163)}
        }
    })

    # 8. Column Widths
    if is_index:
        col_widths = [55, 180, 260, 110, 520]
    else:
        col_widths = [55, 140, 130, 220, 260, 420, 420, 110, 280]

    for idx, w in enumerate(col_widths):
        requests.append({
            'updateDimensionProperties': {
                'range': {'sheetId': sheet_id, 'dimension': 'COLUMNS', 'startIndex': idx, 'endIndex': idx + 1},
                'properties': {'pixelSize': w},
                'fields': 'pixelSize'
            }
        })

    # 9. Header Row Heights
    requests.append({
        'updateDimensionProperties': {
            'range': {'sheetId': sheet_id, 'dimension': 'ROWS', 'startIndex': 0, 'endIndex': 1},
            'properties': {'pixelSize': 42},
            'fields': 'pixelSize'
        }
    })
    requests.append({
        'updateDimensionProperties': {
            'range': {'sheetId': sheet_id, 'dimension': 'ROWS', 'startIndex': 1, 'endIndex': 2},
            'properties': {'pixelSize': 30},
            'fields': 'pixelSize'
        }
    })
    requests.append({
        'updateDimensionProperties': {
            'range': {'sheetId': sheet_id, 'dimension': 'ROWS', 'startIndex': 2, 'endIndex': 3},
            'properties': {'pixelSize': 36},
            'fields': 'pixelSize'
        }
    })

    return requests

def main():
    wb = openpyxl.load_workbook(XLSX_PATH, data_only=True)
    temp_json = r'd:\JadwalIn\temp_format_batch.json'

    for name in wb.sheetnames:
        if name not in SHEET_IDS:
            continue
        ws = wb[name]
        max_rows = ws.max_row
        sheet_id = SHEET_IDS[name]
        print(f'Menerapkan format visual untuk [{name}] ({max_rows} baris)...')
        
        reqs = build_sheet_requests(name, sheet_id, max_rows)
        payload = {'requests': reqs}
        
        with open(temp_json, 'w', encoding='utf-8') as f:
            json.dump(payload, f)
        
        res = subprocess.run([GSHEETS_CLI, 'mutate', 'raw-batch', SPREADSHEET_ID, '-f', temp_json], capture_output=True, text=True)
        if res.returncode != 0:
            print(f' - Error pada {name}: {res.stderr}')
        else:
            print(f' - Berhasil!')

    if os.path.exists(temp_json):
        os.remove(temp_json)
    print('\nSeluruh 16 sheet berhasil diformat rapi & bergaris batas!')

if __name__ == '__main__':
    main()
