# -*- coding: utf-8 -*-
"""
Script Generator 120 Capaian Mahasiswa (Achievements) Jadwal-In!
Menghasilkan:
1. d:\JadwalIn\docs\ACHIEVEMENT_120_JADWALIN.xlsx (File Excel resmi berformat tabel terstandar)
2. d:\JadwalIn\docs\achievements_120.json (Dump data terstruktur untuk integrasi engine & data pipeline)
"""

import json
import os
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

# Master 120 Capaian Mahasiswa Jadwal-In!
# 100 Capaian Diskrit (Milestone) + 20 Capaian Bertingkat (Continuous)
achievements = []

# ==============================================================================
# PILAR 1: REGULASI DIRI & STRATEGI BELAJAR (20 Capaian Diskrit)
# ==============================================================================
pilar_1 = [
    {
        "no": 1, "id": "ACH_001", "name": "Langkah Pertama Terencana",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Manajemen Tugas Awal",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Menyelesaikan dan mengumpulkan tugas kuliah pertama di semester aktif.",
        "hint": "Ambil satu berkas dari laci tugas dan tuntaskan progresnya sampai 100%.",
        "logic": "completedTasksCount >= 1", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 2, "id": "ACH_002", "name": "Ritme Fokus Pomodoro",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Teknik Manajemen Waktu",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu teknik Pomodoro Technique minimal 5 kali dalam satu semester.",
        "hint": "Gunakan ritme belajar 25 menit fokus dan 5 menit jeda secara konsisten.",
        "logic": "techniqueUsageCount['TEK_01'] >= 5", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 3, "id": "ACH_003", "name": "Pemecah Beban Raksasa",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Dekomposisi Tugas",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu teknik Task Chunking minimal 3 kali untuk memecah tugas skala besar.",
        "hint": "Urai proyek kuliah yang menakutkan menjadi potongan tugas kecil yang ramah dicerna.",
        "logic": "techniqueUsageCount['TEK_02'] >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 4, "id": "ACH_004", "name": "Prinsip Pemahaman Feynman",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Teknik Kognitif Mendalam",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu teknik Feynman Technique minimal 3 kali dalam satu semester.",
        "hint": "Jelaskan konsep kuliah rumit dengan bahasa sehari-hari seolah mengajari kawan awam.",
        "logic": "techniqueUsageCount['TEK_04'] >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 5, "id": "ACH_005", "name": "Uji Ingatan Mandiri (Active Recall)",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Teknik Kognitif Mendalam",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu teknik Active Recall minimal 3 kali untuk menguji daya ingat materi.",
        "hint": "Tutup catatan kuliahmu dan uji ingatan konsep secara aktif sebelum ujian tiba.",
        "logic": "techniqueUsageCount['TEK_03'] >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 6, "id": "ACH_006", "name": "Disiplin Blok Waktu (Timeboxing)",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Teknik Manajemen Waktu",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu teknik Timeboxing minimal 3 kali dalam satu semester.",
        "hint": "Kunci batas waktu pengerjaan tugas secara tegas agar tidak terdistraksi hal lain.",
        "logic": "techniqueUsageCount['TEK_05'] >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 7, "id": "ACH_007", "name": "Sistem Kotak Berulang (Leitner System)",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Teknik Kognitif Mendalam",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu teknik Leitner System minimal 3 kali dalam satu semester.",
        "hint": "Kelompokkan materi berdasarkan tingkat kesulitan dan ulangi dengan interval berkala.",
        "logic": "techniqueUsageCount['TEK_07'] >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 8, "id": "ACH_008", "name": "Peta Pikiran Menyeluruh (Mind Mapping)",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Teknik Pemetaan Konsep",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu teknik Mind Mapping minimal 3 kali dalam satu semester.",
        "hint": "Hubungkan benang merah antar bab kuliah ke dalam diagram peta konsep yang visual.",
        "logic": "techniqueUsageCount['TEK_08'] >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 9, "id": "ACH_009", "name": "Prinsip 80/20 Efisiensi Tinggi (Pareto)",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Prioritas Strategis",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu teknik Pareto Principle minimal 3 kali dalam satu semester.",
        "hint": "Fokuskan tenaga pada 20% materi paling berdampak yang menentukan 80% hasil ujian.",
        "logic": "techniqueUsageCount['TEK_09'] >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 10, "id": "ACH_010", "name": "Matriks Kuadran Penting (Eisenhower)",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Prioritas Strategis",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu teknik Eisenhower Matrix minimal 3 kali dalam satu semester.",
        "hint": "Pilah tugas mendesak dan penting sebelum tenggat waktu menenggelamkan harimu.",
        "logic": "techniqueUsageCount['TEK_10'] >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 11, "id": "ACH_011", "name": "Taklukkan Tugas Paling Sulit (Eat That Frog)",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Anti-Prokrastinasi Awal",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu teknik Eat That Frog di babak Pagi minimal 3 kali.",
        "hint": "Selesaikan tugas paling berat di awal pagi saat konsentrasi pikiran masih segar.",
        "logic": "morningFrogPlayedCount >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 12, "id": "ACH_012", "name": "Diskusi Bebek Karet (Rubber Duck)",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Pemecahan Masalah",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu teknik Rubber Duck Debugging minimal 3 kali dalam satu semester.",
        "hint": "Uraikan kendala pengerjaan tugas langkah demi langkah seolah berbicara pada benda mati.",
        "logic": "techniqueUsageCount['TEK_12'] >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 13, "id": "ACH_013", "name": "Aturan Dua Menit Langsung Gerak",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Anti-Prokrastinasi Awal",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu teknik 2-Minute Rule minimal 4 kali dalam satu semester.",
        "hint": "Jika sebuah tugas kecil butuh waktu sebentar, kerjakan sekarang juga tanpa menunda.",
        "logic": "techniqueUsageCount['TEK_13'] >= 4", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 14, "id": "ACH_014", "name": "Kolektor Wawasan Belajar",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Variasi Strategi",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Mengambil 3 kartu teknik baru lewat sesi Pilih Ide Belajar Baru (Drafting) dalam satu semester.",
        "hint": "Manfaatkan pergantian chapter untuk memperkaya pilihan catatan belajarmu.",
        "logic": "draftedTechniquesInRun >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 15, "id": "ACH_015", "name": "Kerapian Catatan Minimalis",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Optimasi Catatan",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memanfaatkan sesi Rapikan Catatan Belajar (Deck Thinning) minimal 2 kali dalam satu semester.",
        "hint": "Singkirkan kartu teknik yang kurang efektif agar tangan belajarmu lebih ramping.",
        "logic": "thinningUsedTotal >= 2", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 16, "id": "ACH_016", "name": "Bebas Sistem Kebut Semalam",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Penyelesaian Awal",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Menyelesaikan tugas skala Besar atau Tugas Akhir sebelum Cycle 14.",
        "hint": "Cicil tugas berat sejak awal semester tanpa menumpuknya di hari-hari mendekati sidang.",
        "logic": "largeTaskCompletedBeforeCycle14 == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 17, "id": "ACH_017", "name": "Kendali Beban Mental Maksimal",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Manajemen Beban Kerja",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Berhasil menuntaskan satu babak belajar saat Beban Mental berada di batas bahaya (≥ 6).",
        "hint": "Tetap fokus menyelesaikan target meski meja belajarmu dipenuhi tumpukan tugas aktif.",
        "logic": "actionResolvedWithBurdenGte6 == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 18, "id": "ACH_018", "name": "Perencana Meja Tertib",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Manajemen Tugas",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Menempatkan 3 tugas kuliah secara bersamaan di meja belajar aktif.",
        "hint": "Ambil tugas dari laci dan susun prioritas pengerjaan di atas mejhamu.",
        "logic": "pinnedTasksCount >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 19, "id": "ACH_019", "name": "Kombinasi Ritme & Uji Ingatan",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Sinergi Teknik",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Memainkan Pomodoro Technique dan Active Recall secara berturut-turut dalam satu babak belajar.",
        "hint": "Padukan ritme fokus waktu dengan pengujian ingatan aktif dalam satu sesi belajar.",
        "logic": "synergyComboPlayed == 'POMODORO_RECALL'", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 20, "id": "ACH_020", "name": "Master Regulasi Diri (MAPS-15)",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Evaluasi Psikologis",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Paripurna", "rarity": "Paripurna",
        "desc": "Meraih kategori 'Tinggi / Mandiri' pada lembar evaluasi akhir regulasi diri MAPS-15.",
        "hint": "Tunjukkan keseimbangan antara penetapan target mandiri, manajemen stres, dan refleksi.",
        "logic": "maps15Category == 'Tinggi / Mandiri'", "trigger": "Run-End (KHS)"
    }
]
achievements.extend(pilar_1)

# ==============================================================================
# PILAR 2: KESEHATAN MENTAL & DINAMIKA KAMPUS (20 Capaian Diskrit)
# ==============================================================================
pilar_2 = [
    {
        "no": 21, "id": "ACH_021", "name": "Bangkit dari Krisis Stres",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Regulasi Stres",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Berhasil menurunkan Stres dari level genting (≥ 8) kembali ke zona tenang (≤ 3).",
        "hint": "Saat beban pikiran mendekati batas ambang, prioritaskan istirahat dan redam ketegangan.",
        "logic": "peakStressGte8 && stressLte3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 22, "id": "ACH_022", "name": "Hanyut dalam Konsentrasi (The Zone)",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Keadaan Optimal",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Mengaktifkan dan menikmati kondisi fokus mendalam The Zone selama babak belajar.",
        "hint": "Padukan energi prima dan ketenangan batin untuk mencapai konsentrasi tanpa distraksi.",
        "logic": "theZoneActivatedCount >= 1", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 23, "id": "ACH_023", "name": "Rehat Penuh Kesadaran",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Variasi Istirahat",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Memanfaatkan 4 variasi jenis istirahat yang berbeda dalam satu semester.",
        "hint": "Pikiran butuh pemulihan beragam: dari jalan santai, tidur siang, hingga mendengarkan musik.",
        "logic": "uniqueRestCount >= 4", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 24, "id": "ACH_024", "name": "Keberanian Aturan 85% (Kumpul Nekat)",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Keberanian Pragmatis",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Berhasil meluluskan Tugas Akhir menggunakan mekanisme Aturan 85% (Kumpul Nekat).",
        "hint": "Terkadang selesai lebih baik daripada sempurna saat tenggat waktu telah mengetuk pintu.",
        "logic": "clutchSubmitSuccess == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 25, "id": "ACH_025", "name": "Tangguh Hadapi Dinamika Kampus",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Event Kampus",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Mengambil keputusan pada 3 Event Kampus tak terduga dan menjaga semester tetap aman.",
        "hint": "Hadapi kejutan pergaulan, kegiatan himpunan, dan dinamika kampus dengan kepala dingin.",
        "logic": "resolvedEventsCount >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 26, "id": "ACH_026", "name": "Keseimbangan Hidup Semester",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Keseimbangan Vitalitas",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Menuntaskan satu semester tanpa pernah terkena Burnout Total (Stres ≥ 10) atau Apatis (Joy = 0).",
        "hint": "Jaga suasana hati dan tingkat ketegangan pikiran tetap dalam rentang stabil sepanjang waktu.",
        "logic": "neverBurnout && neverApathy", "trigger": "Run-End (KHS)"
    },
    {
        "no": 27, "id": "ACH_027", "name": "Relaksasi Sore Hari yang Teduh",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Ritme Harian",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Mengambil waktu istirahat di babak Sore pada 3 cycle yang berbeda.",
        "hint": "Luangkan waktu sejenak di senja hari untuk memulihkan tenaga sebelum sesi malam tiba.",
        "logic": "afternoonRestCount >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 28, "id": "ACH_028", "name": "Tidur Berkualitas Tanpa Beban",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Istirahat Optimal",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Menggunakan aksi Istirahat Tidur Cukup saat Beban Mental bernilai 0.",
        "hint": "Rasakan tidur paling nyenyak saat seluruh tugas di meja telah selesai dikumpulkan.",
        "logic": "sleepWithZeroBurden == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 29, "id": "ACH_029", "name": "Pereda Kepanikan Menjelang Ujian",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Regulasi Stres",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memanfaatkan teknik relaksasi saat Stres bernilai 7 untuk mencegah ambang bahaya Stres 8.",
        "hint": "Kenali tanda peringatan dini kecemasan sebelum pikiran masuk fase panik akut.",
        "logic": "stressIntervenedAt7 == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 30, "id": "ACH_030", "name": "Pelindung Semangat Belajar (Joy Guard)",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Pemeliharaan Motivasi",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Menaikkan nilai Joy dari level kritis (≤ 2) kembali ke zona ceria (≥ 7).",
        "hint": "Temukan kembali kebahagiaan belajar lewat hobi dan interaksi suportif dengan kawan.",
        "logic": "joyRecoveredFromLow == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 31, "id": "ACH_031", "name": "Tidur Siang Penyegar Pikiran (Power Nap)",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Istirahat Mikro",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Mengambil istirahat tidur siang singkat di babak Siang sebanyak 3 kali.",
        "hint": "Rehat 15–20 menit di tengah hari mampu menyegarkan kembali daya serap otak.",
        "logic": "powerNapCount >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 32, "id": "ACH_032", "name": "Obrolan Suportif Teman Kos",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Dukungan Sosial",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Menggunakan aksi istirahat ngobrol santai minimal 3 kali dalam satu semester.",
        "hint": "Jangan pendam beban sendirian; berbagi tawa sejenak dengan teman bisa mengusir jenuh.",
        "logic": "socialRestCount >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 33, "id": "ACH_033", "name": "Jalan Santai Menyegarkan Raga",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Aktivitas Fisik Ringan",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Menggunakan aksi istirahat jalan kaki santai minimal 3 kali dalam satu semester.",
        "hint": "Tinggalkan kursi belajar sejenak untuk menghirup udara segar dan melenturkan otot.",
        "logic": "walkingRestCount >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 34, "id": "ACH_034", "name": "Anti-FOMO Acara Himpunan",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Ketegasan Sikap",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memilih opsi fokus belajar saat muncul event ajakan nongkrong mendadak di malam hari.",
        "hint": "Tegas berkata tidak pada ajakan nongkrong impulsif demi target akademik esok hari.",
        "logic": "declinedSocialEventForStudy == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 35, "id": "ACH_035", "name": "Solusi Damai Konflik Kelompok",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Resolusi Konflik",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Menyelesaikan event friksi kerja kelompok tanpa mengalami kenaikan Stres.",
        "hint": "Ambil peran penengah yang tenang saat kawan kelompokmu berselisih paham.",
        "logic": "groupWorkConflictResolvedClean == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 36, "id": "ACH_036", "name": "Ketenangan di Tengah Badai Ujian",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Ketahanan Tekanan",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Menjaga nilai Stres tetap di bawah 5 sepanjang Chapter 4 (Cycle 13 s.d. 16).",
        "hint": "Tetap berkepala dingin di pekan penutupan semester yang penuh deadline tugas.",
        "logic": "stressBelow5InChapter4 == true", "trigger": "Run-End (KHS)"
    },
    {
        "no": 37, "id": "ACH_037", "name": "Pemulihan Energi Penuh (Max Energy)",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Manajemen Stamina",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Memulihkan Energi hingga mencapai batas maksimal 10 poin.",
        "hint": "Istirahat yang tepat dan pola tidur teratur akan mengembalikan energimu ke puncaknya.",
        "logic": "energyReached10 == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 38, "id": "ACH_038", "name": "Kebahagiaan Penuh (Max Joy)",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Kesejahteraan Batin",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Mencapai nilai Joy maksimal 10 poin di tengah semester.",
        "hint": "Nikmati proses belajar dan luangkan waktu untuk hal-hal yang membuatmu tersenyum.",
        "logic": "joyReached10 == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 39, "id": "ACH_039", "name": "Pikiran Sejernih Embun (Zero Stress)",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Ketenangan Mutlak",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Mencapai nilai Stres tepat 0 poin setelah menyelesaikan sesi istirahat.",
        "hint": "Hapus seluruh beban pikiran dan nikmati ketenangan tanpa rasa cemas sedikit pun.",
        "logic": "stressReached0 == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 40, "id": "ACH_040", "name": "Penyintas Tekanan Semester",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Ketahanan Krisis",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Menyelesaikan semester setelah sempat mengalami Stres 9 selama 2 babak berturut-turut.",
        "hint": "Buktikan bahwa situasi yang nyaris membakar semangat tetap bisa kamu balikkan.",
        "logic": "survivedStress9Streak >= 2", "trigger": "Run-End (KHS)"
    }
]
achievements.extend(pilar_2)

# ==============================================================================
# PILAR 3: PRESTASI AKADEMIK & TRANSKRIP NILAI (20 Capaian Diskrit)
# ==============================================================================
pilar_3 = [
    {
        "no": 41, "id": "ACH_041", "name": "Presensi Paripurna (100% Hadir)",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Disiplin Presensi",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Menghadiri seluruh sesi perkuliahan tanpa pernah bolos sekalipun (0 absensi).",
        "hint": "Disiplin hadir di kelas tatap muka sepanjang 16 hari kalender perkuliahan.",
        "logic": "absenceCount === 0", "trigger": "Run-End (KHS)"
    },
    {
        "no": 42, "id": "ACH_042", "name": "Pemahaman Menyeluruh (Cap 120)",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Penguasaan Materi",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Mencapai batas maksimal 120 Poin Pemahaman pada salah satu mata kuliah.",
        "hint": "Dalami materi kuliah melampaui tuntutan standar ujian hingga memahami konsep dasarnya.",
        "logic": "maxCourseUnderstanding >= 120", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 43, "id": "ACH_043", "name": "Transkrip Idaman (Minimal Serba B+)",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Mutu Nilai",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Meraih nilai akhir minimal B+ di seluruh mata kuliah tanpa ada nilai C, D, atau E.",
        "hint": "Pertahankan kualitas pengerjaan tugas dan penguasaan materi merata di setiap kelas.",
        "logic": "allCoursesAtLeastBPlus == true", "trigger": "Run-End (KHS)"
    },
    {
        "no": 44, "id": "ACH_044", "name": "Lulusan Terbaik (Predikat Tier S)",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Gelar Kelulusan",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Menyelesaikan semester dengan meraih Gelar Kelulusan Tertinggi Tier S.",
        "hint": "Tunjukkan dedikasi terbaik lewat IPK tinggi, minim absensi, dan tugas terselesaikan.",
        "logic": "tierRank === 'S'", "trigger": "Run-End (KHS)"
    },
    {
        "no": 45, "id": "ACH_045", "name": "Kesempurnaan Mutlak (IPK 4.00 Bulat)",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Gelar Akademik",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Paripurna", "rarity": "Paripurna",
        "desc": "Meraih Indeks Prestasi Kumulatif sempurna 4.00 bulat tanpa satu pun nilai di bawah A.",
        "hint": "Raih nilai A mutlak di seluruh mata kuliah semester aktif tanpa celah.",
        "logic": "finalGpa >= 4.00", "trigger": "Run-End (KHS)"
    },
    {
        "no": 46, "id": "ACH_046", "name": "Juara Bertahan Beban Berat (100% Tugas)",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Ketuntasan Tugas",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Menyelesaikan seluruh tugas perkuliahan aktif tanpa meninggalkan satu pun di laci tugas.",
        "hint": "Kumpulkan seluruh tugas kuliah dari skala kecil hingga tugas akhir tepat pada waktunya.",
        "logic": "completedTasksRatio === 1.0", "trigger": "Run-End (KHS)"
    },
    {
        "no": 47, "id": "ACH_047", "name": "Master Mata Kuliah Pertama",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Penguasaan Materi",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Mencapai nilai akhir A pada mata kuliah dengan bobot SKS terbesar di semester aktif.",
        "hint": "Prioritaskan pemahaman pada mata kuliah penentu bobot indeks prestasimu.",
        "logic": "topSksCourseGrade === 'A'", "trigger": "Run-End (KHS)"
    },
    {
        "no": 48, "id": "ACH_048", "name": "Lulusan Sangat Memuaskan (Tier A)",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Gelar Kelulusan",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Menyelesaikan semester dengan meraih predikat kelulusan Tier A.",
        "hint": "Jaga stabilitas nilai dan kehadiran kuliah untuk memastikan kelulusan memuaskan.",
        "logic": "tierRank === 'A'", "trigger": "Run-End (KHS)"
    },
    {
        "no": 49, "id": "ACH_049", "name": "Penuntas Sidang Tugas Akhir",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Tugas Akhir",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Menuntaskan Tugas Akhir hingga progres 100% dan mengumpulkannya secara sah.",
        "hint": "Buktikan hasil riset dan tulisan tugas akhirmu tuntas sempurna sebelum sidang akhir.",
        "logic": "finalProjectCompleted == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 50, "id": "ACH_050", "name": "Pemahaman Rata Menyeluruh",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Penguasaan Materi",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Mencapai minimal 80 Poin Pemahaman di seluruh mata kuliah yang diambil.",
        "hint": "Jangan hanya unggul di satu kelas favorit; bagikan waktu belajar secara berimbang.",
        "logic": "allCoursesUnderstandingGte80 == true", "trigger": "Run-End (KHS)"
    },
    {
        "no": 51, "id": "ACH_051", "name": "Penyelamat Nilai Kritis",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Perbaikan Nilai",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Menaikkan poin pemahaman matkul dari bawah 30 poin menjadi di atas 75 poin sebelum ujian.",
        "hint": "Kejar ketertinggalan materi kuliah yang sempat terabaikan di awal semester.",
        "logic": "courseTurnaroundSuccess == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 52, "id": "ACH_052", "name": "Pilar Kehadiran Tatap Muka",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Disiplin Presensi",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Menghadiri 8 sesi kuliah tatap muka berturut-turut tanpa pernah absen.",
        "hint": "Bangun pagi dan masuki ruang kelas tepat waktu pada paruh pertama semester.",
        "logic": "consecutiveLectureStreak >= 8", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 53, "id": "ACH_053", "name": "Penuntas Tugas Skala Sedang",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Ketuntasan Tugas",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Menyelesaikan minimal 3 tugas skala Sedang dalam satu semester.",
        "hint": "Selesaikan laporan praktikum dan makalah semesteran tepat pada waktunya.",
        "logic": "mediumTasksCompleted >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 54, "id": "ACH_054", "name": "Pakar Proyek Skala Besar",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Ketuntasan Tugas",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Menyelesaikan 2 tugas kuliah skala Besar dengan progres 100% penuh.",
        "hint": "Tuntaskan proyek besar dengan perencanaan matang tanpa tergesa-gesa.",
        "logic": "largeTasksCompleted >= 2", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 55, "id": "ACH_055", "name": "Kelulusan Bebas Remedial",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Kualitas Nilai",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Menuntaskan semester tanpa satupun nilai akhir C, D, atau E.",
        "hint": "Pastikan semua mata kuliah lulus bersih tanpa perlu ujian perbaikan semester.",
        "logic": "noRemedialGrades == true", "trigger": "Run-End (KHS)"
    },
    {
        "no": 56, "id": "ACH_056", "name": "Koleksi Empat Nilai A",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Koleksi Nilai",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Meraih nilai A mutlak pada minimal 4 mata kuliah dalam satu transkrip semester.",
        "hint": "Dominasi transkrip nilaimu dengan capaian huruf A terbanyak.",
        "logic": "gradeACount >= 4", "trigger": "Run-End (KHS)"
    },
    {
        "no": 57, "id": "ACH_057", "name": "Ketuntasan Mandiri Tugas Kecil",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Ketuntasan Tugas",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Menyelesaikan seluruh tugas skala Kecil yang tersedia dalam semester aktif.",
        "hint": "Tuntaskan latihan mingguan dan kuis kecil agar tidak menjadi beban di akhir.",
        "logic": "allSmallTasksCompleted == true", "trigger": "Run-End (KHS)"
    },
    {
        "no": 58, "id": "ACH_058", "name": "Strategi Belajar Tepat Sasaran",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Efisiensi Belajar",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Mencapai IPK minimal 3.75 dengan total waktu bermain kurang dari 12 menit.",
        "hint": "Buktikan pemahaman taktik belajar efektif tanpa bertele-tele dalam mengambil keputusan.",
        "logic": "gpaGte375 && runDurationMs <= 720000", "trigger": "Run-End (KHS)"
    },
    {
        "no": 59, "id": "ACH_059", "name": "Koleksi Lengkap Lembar Akademik",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Pencatatan",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Membuka laci lembar akademik dan memeriksa seluruh rincian silabus matkul di Chapter 1.",
        "hint": "Periksa silabus dan target pemahaman setiap kelas sejak hari-hari awal kuliah.",
        "logic": "inspectedAcademicDrawerInChapter1 == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 60, "id": "ACH_060", "name": "Wisudawan Teladan Kampus",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Puncak Prestasi",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Paripurna", "rarity": "Paripurna",
        "desc": "Meraih kombinasi Tier S, IPK 4.00, 0 Absensi, dan 100% Tugas terselesaikan dalam satu semester.",
        "hint": "Standar kelulusan tanpa tanding: hadir penuh, tugas bersih, dan nilai sempurna di semua lini.",
        "logic": "tierRank === 'S' && finalGpa >= 4.00 && absenceCount === 0 && completedTasksRatio === 1.0",
        "trigger": "Run-End (KHS)"
    }
]
achievements.extend(pilar_3)

# ==============================================================================
# PILAR 4: EKSPLORASI 12 KARAKTER & MEKANIK UNIK (24 Capaian Diskrit)
# 12 Capaian Kelulusan Karakter + 12 Capaian Feat/Mekanik Eksklusif
# ==============================================================================
pilar_4 = [
    # 12 Capaian Kelulusan per Karakter
    {
        "no": 61, "id": "ACH_061", "name": "Langkah Awal Raden (CHR-01)",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Kelulusan Karakter",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Menyelesaikan satu semester kelulusan bersama Raden.",
        "hint": "Bimbing mahasiswa teknik yang rajin ini melewati semester pertamanya.",
        "logic": "completedCharacterIds.includes('CHR-01')", "trigger": "Run-End (KHS)"
    },
    {
        "no": 62, "id": "ACH_062", "name": "Dedikasi Nirmala (CHR-02)",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Kelulusan Karakter",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Menyelesaikan satu semester kelulusan bersama Nirmala.",
        "hint": "Temani mahasiswi sastra yang perfeksionis ini meraih hasil akademik terbaiknya.",
        "logic": "completedCharacterIds.includes('CHR-02')", "trigger": "Run-End (KHS)"
    },
    {
        "no": 63, "id": "ACH_063", "name": "Keceriaan Celyn (CHR-03)",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Kelulusan Karakter",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Menyelesaikan satu semester kelulusan bersama Celyn.",
        "hint": "Bantu mahasiswi seni yang ceria ini menjaga motivasi belajar tetap menyala.",
        "logic": "completedCharacterIds.includes('CHR-03')", "trigger": "Run-End (KHS)"
    },
    {
        "no": 64, "id": "ACH_064", "name": "Ketangguhan Fabian (CHR-04)",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Kelulusan Karakter",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Menyelesaikan satu semester kelulusan bersama Fabian.",
        "hint": "Bimbing aktivis organisasi kampus ini menyeimbangkan rapat dan tugas kuliah.",
        "logic": "completedCharacterIds.includes('CHR-04')", "trigger": "Run-End (KHS)"
    },
    {
        "no": 65, "id": "ACH_065", "name": "Kerja Keras Divan (CHR-05)",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Kelulusan Karakter",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Menyelesaikan satu semester kelulusan bersama Divan.",
        "hint": "Dukung mahasiswa pekerja paruh waktu ini menggapai mimpi sarjananya.",
        "logic": "completedCharacterIds.includes('CHR-05')", "trigger": "Run-End (KHS)"
    },
    {
        "no": 66, "id": "ACH_066", "name": "Kreativitas Sheva (CHR-06)",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Kelulusan Karakter",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Menyelesaikan satu semester kelulusan bersama Sheva.",
        "hint": "Arahkan rasa ingin tahu mahasiswi riset ini menjadi karya akademik yang solid.",
        "logic": "completedCharacterIds.includes('CHR-06')", "trigger": "Run-End (KHS)"
    },
    {
        "no": 67, "id": "ACH_067", "name": "Ketenangan Bhumi (CHR-07)",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Kelulusan Karakter",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Menyelesaikan satu semester kelulusan bersama Bhumi di jalur tingkat Mahir.",
        "hint": "Taklukkan dinamika emosional dan stabilitas belajar bersama mahasiswa senior ini.",
        "logic": "completedCharacterIds.includes('CHR-07')", "trigger": "Run-End (KHS)"
    },
    {
        "no": 68, "id": "ACH_068", "name": "Resusitasi Mahika (CHR-08)",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Kelulusan Karakter",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Menyelesaikan satu semester kelulusan bersama Mahika di jalur tingkat Mahir.",
        "hint": "Bimbing mahasiswi kedokteran ini melewati shift jaga malam dan ujian klinis.",
        "logic": "completedCharacterIds.includes('CHR-08')", "trigger": "Run-End (KHS)"
    },
    {
        "no": 69, "id": "ACH_069", "name": "Sidang Malam Rendra (CHR-09)",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Kelulusan Karakter",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Menyelesaikan satu semester kelulusan bersama Rendra di jalur tingkat Mahir.",
        "hint": "Hadapi pengadilan nasib kartu Tarot bersama mahasiswa filsafat ini.",
        "logic": "completedCharacterIds.includes('CHR-09')", "trigger": "Run-End (KHS)"
    },
    {
        "no": 70, "id": "ACH_070", "name": "Algoritma Rasheed (CHR-10)",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Kelulusan Karakter",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Menyelesaikan satu semester kelulusan bersama Rasheed di jalur tingkat Mahir.",
        "hint": "Kendalikan drift kecerdasan buatan dan raih kelulusan bersama mahasiswa informatika ini.",
        "logic": "completedCharacterIds.includes('CHR-10')", "trigger": "Run-End (KHS)"
    },
    {
        "no": 71, "id": "ACH_071", "name": "Audit Ketat Nindya (CHR-11)",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Kelulusan Karakter",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Menyelesaikan satu semester kelulusan bersama Nindya di jalur tingkat Mahir.",
        "hint": "Kelola skala tugas terkunci dan tuntaskan semester akuntansi tanpa selisih.",
        "logic": "completedCharacterIds.includes('CHR-11')", "trigger": "Run-End (KHS)"
    },
    {
        "no": 72, "id": "ACH_072", "name": "Sintesis Presisi Pia (CHR-12)",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Kelulusan Karakter",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Menyelesaikan satu semester kelulusan bersama Pia di jalur tingkat Mahir.",
        "hint": "Racik formula reagen kimia di laboratorium dan antarkan Pia meraih gelar sarjananya.",
        "logic": "completedCharacterIds.includes('CHR-12')", "trigger": "Run-End (KHS)"
    },

    # 12 Capaian Feat/Mekanik Eksklusif
    {
        "no": 73, "id": "ACH_073", "name": "Stabilitas Belajar Raden",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Feat Eksklusif",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu teknik eksklusif Raden sebanyak 3 kali dalam satu semester.",
        "hint": "Manfaatkan ketekunan khas Raden untuk menstabilkan ritme belajar harianmu.",
        "logic": "radenExclusivePlayed >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 74, "id": "ACH_074", "name": "Sentuhan Sempurna Nirmala",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Feat Eksklusif",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Menuntaskan tugas skala Besar bersama Nirmala dengan pemahaman tepat 100%.",
        "hint": "Terapkan ketelitian ekstra Nirmala agar mutu laporanmu tidak memiliki cela.",
        "logic": "nirmalaPerfectTaskCompleted == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 75, "id": "ACH_075", "name": "Sorak Semangat Celyn",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Feat Eksklusif",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Mempertahankan nilai Joy minimal 8 selama 4 cycle berturut-turut bersama Celyn.",
        "hint": "Sebarkan aura positif Celyn untuk menjaga suasana hati selalu ceria.",
        "logic": "celynJoyStreakGte8 >= 4", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 76, "id": "ACH_076", "name": "Negosiasi Waktu Fabian",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Feat Eksklusif",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Berhasil menyelesaikan 2 tugas kuliah di tengah babak padat organisasi bersama Fabian.",
        "hint": "Terapkan kepemimpinan Fabian untuk mendelegasikan waktu secara efektif.",
        "logic": "fabianOrgTasksCompleted >= 2", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 77, "id": "ACH_077", "name": "Nafas Panjang Divan",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Feat Eksklusif",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Menyelesaikan semester bersama Divan tanpa pernah pingsan akibat kehabisan Energi.",
        "hint": "Kelola stamina fisik Divan di antara shift kerja sampingan dan jadwal kuliah.",
        "logic": "divanNeverExhausted == true", "trigger": "Run-End (KHS)"
    },
    {
        "no": 78, "id": "ACH_078", "name": "Eksperimen Tak Terduga Sheva",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Feat Eksklusif",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan 4 variasi kartu teknik berbeda dalam 2 cycle bersama Sheva.",
        "hint": "Biarkan rasa ingin tahu Sheva mencoba berbagai strategi baru di meja belajar.",
        "logic": "shevaVariedTechniquesCount >= 4", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 79, "id": "ACH_079", "name": "Ketenangan Batin Bhumi",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Feat Eksklusif",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Menjaga nilai Stres Bhumi di bawah 6 sepanjang 16 cycle penuh.",
        "hint": "Buktikan kedewasaan sikap Bhumi dalam meredam kecemasan sebelum membesar.",
        "logic": "bhumiStressStayedBelow6 == true", "trigger": "Run-End (KHS)"
    },
    {
        "no": 80, "id": "ACH_080", "name": "Penyintas Darurat Medis (Code Blue)",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Mekanik Mahir",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Mengalami fase darurat medis Code Blue bersama Mahika dan selamat memakai protokol Revival.",
        "hint": "Bangkit dari ambang kolaps fisik dengan protokol resusitasi tepat waktu.",
        "logic": "mahikaCodeBlueRevived == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 81, "id": "ACH_081", "name": "Hakim Takdir Pengadilan (The Court)",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Mekanik Mahir",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Menghadapi sidang kartu malam The Court bersama Rendra dan memenangkan pertaruhan nasib.",
        "hint": "Taklukkan varian kartu Tarot misterius di malam hari tanpa dijatuhi hukuman peradilan.",
        "logic": "rendraWonCourtCount >= 1", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 82, "id": "ACH_082", "name": "Master Perbaikan Debugging AI",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Mekanik Mahir",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Menyelesaikan puzzle Sudoku 6x6 untuk membersihkan seluruh galat dan drift AI bersama Rasheed.",
        "hint": "Pulihkan performa asisten kecerdasan buatanmu lewat pemecahan kode logika tanpa cacat.",
        "logic": "rasheedSolvedSudokuClean == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 83, "id": "ACH_083", "name": "Disiplin Pembukuan Nindya",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Mekanik Mahir",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Menuntaskan seluruh tugas skala terkunci Nindya tanpa membiarkan ada tugas yang gugur.",
        "hint": "Kunci urutan pengerjaan tugas akuntansi dan selesaikan satu demi satu secara tertib.",
        "logic": "nindyaLockedTasksAllDone == true", "trigger": "Run-End (KHS)"
    },
    {
        "no": 84, "id": "ACH_084", "name": "Alkemis Formula Laboratorium",
        "category": "Eksplorasi 12 Karakter & Mekanik Unik", "sub_category": "Mekanik Mahir",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Berhasil melakukan 3 sintesis ramuan kimia tingkat tinggi di laboratorium bersama Pia.",
        "hint": "Racik reagen kimia dengan presisi demi menghasilkan formula penguat konsentrasi.",
        "logic": "piaSynthesizedPotionsCount >= 3", "trigger": "Runtime (In-Game)"
    }
]
achievements.extend(pilar_4)

# ==============================================================================
# PILAR 5: KOLEKSI, ARSIP & MOMEN UNIK KAMPUS (16 Capaian Diskrit)
# ==============================================================================
pilar_5 = [
    {
        "no": 85, "id": "ACH_085", "name": "Sahabat Enam Mahasiswa (Reguler)",
        "category": "Koleksi, Arsip & Momen Unik Kampus", "sub_category": "Koleksi Karakter",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Menyelesaikan semester kelulusan dengan ke-6 karakter mahasiswa reguler.",
        "hint": "Luluskan Raden, Nirmala, Celyn, Fabian, Divan, dan Sheva ke gerbang sarjana.",
        "logic": "all6RegularCharactersCompleted == true", "trigger": "Run-End (KHS)"
    },
    {
        "no": 86, "id": "ACH_086", "name": "Kolektif Mahasiswa Tingkat Atas (Expert)",
        "category": "Koleksi, Arsip & Momen Unik Kampus", "sub_category": "Koleksi Karakter",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Menyelesaikan semester kelulusan dengan ke-6 karakter tingkat Mahir/Expert.",
        "hint": "Buktikan ketangguhanmu menuntaskan semester bersama Bhumi, Mahika, Rendra, Rasheed, Nindya, dan Pia.",
        "logic": "all6ExpertCharactersCompleted == true", "trigger": "Run-End (KHS)"
    },
    {
        "no": 87, "id": "ACH_087", "name": "Alumni Paripurna Kampus (12 Karakter)",
        "category": "Koleksi, Arsip & Momen Unik Kampus", "sub_category": "Koleksi Karakter",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Paripurna", "rarity": "Paripurna",
        "desc": "Menuntaskan semester kelulusan dengan seluruh 12 mahasiswa Jadwal-In! tanpa terkecuali.",
        "hint": "Raih pengakuan tertinggi sebagai saksi perjalanan seluruh mahasiswa kampus.",
        "logic": "all12CharactersCompleted == true", "trigger": "Run-End (KHS)"
    },
    {
        "no": 88, "id": "ACH_088", "name": "Penjelajah Koleksi Catatan (25 Teknik)",
        "category": "Koleksi, Arsip & Momen Unik Kampus", "sub_category": "Ensiklopedia Kartu",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Pernah memainkan minimal 25 variasi kartu teknik belajar yang berbeda di arsip pemain.",
        "hint": "Perluas wawasan teknik belajarmu di setiap sesi penyusunan catatan baru.",
        "logic": "lifetimeTechniquesUsedCount >= 25", "trigger": "Arsip Global"
    },
    {
        "no": 89, "id": "ACH_089", "name": "Pustakawan Catatan Lengkap (39 Teknik)",
        "category": "Koleksi, Arsip & Momen Unik Kampus", "sub_category": "Ensiklopedia Kartu",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Paripurna", "rarity": "Paripurna",
        "desc": "Membuka dan pernah memainkan seluruh 39 variasi kartu teknik belajar di Jadwal-In!.",
        "hint": "Lengkapi buku catatan belajarmu hingga seluruh kartu teknik berhasil kamu mainkan.",
        "logic": "lifetimeTechniquesUsedCount >= 39", "trigger": "Arsip Global"
    },
    {
        "no": 90, "id": "ACH_090", "name": "Sejarawan Kelulusan (10 Ending)",
        "category": "Koleksi, Arsip & Momen Unik Kampus", "sub_category": "Ensiklopedia Ending",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Paripurna", "rarity": "Paripurna",
        "desc": "Membuka seluruh 10 kartu variasi Ending di Galeri Capaian Mahasiswa.",
        "hint": "Telusuri setiap kemungkinan akhir semester: dari kelulusan gilang-gemilang hingga pelajaran hidup saat gagal.",
        "logic": "unlockedEndingsCount >= 10", "trigger": "Arsip Global"
    },
    {
        "no": 91, "id": "ACH_091", "name": "Kolektor Ending Kemenangan",
        "category": "Koleksi, Arsip & Momen Unik Kampus", "sub_category": "Ensiklopedia Ending",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Membuka seluruh Ending kategori Kemenangan (Ending 1 s.d. Ending 6).",
        "hint": "Raih berbagai spektrum kelulusan sarjana dari yang sempurna hingga lulus bersyarat.",
        "logic": "unlockedVictoryEndingsCount >= 6", "trigger": "Arsip Global"
    },
    {
        "no": 92, "id": "ACH_092", "name": "Pemetik Hikmah Kegagalan",
        "category": "Koleksi, Arsip & Momen Unik Kampus", "sub_category": "Ensiklopedia Ending",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Pernah mengalami dan merefleksikan setidaknya satu Ending kegagalan semester.",
        "hint": "Kegagalan adalah guru terbaik; pelajari sebabnya dan bangkit kembali di semester baru.",
        "logic": "unlockedDefeatEndingsCount >= 1", "trigger": "Arsip Global"
    },
    {
        "no": 93, "id": "ACH_093", "name": "Anak Kalong Kampus",
        "category": "Koleksi, Arsip & Momen Unik Kampus", "sub_category": "Momen Unik",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Mengeksekusi aksi belajar di babak Malam sebanyak 5 cycle berturut-turut.",
        "hint": "Biasakan menyalakan lampu meja belajar saat keheningan malam menyelimuti kosan.",
        "logic": "nightStudyStreak >= 5", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 94, "id": "ACH_094", "name": "Pelanggan Setia Kantin Kampus",
        "category": "Koleksi, Arsip & Momen Unik Kampus", "sub_category": "Momen Unik",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Memilih istirahat ngopi di kantin minimal 1 kali di setiap Chapter (Chapter 1 s.d. 4).",
        "hint": "Jadikan warkop dan kantin kampus sebagai tempat persinggahan rutin di tiap fase semester.",
        "logic": "canteenRestInAllChapters == true", "trigger": "Run-End (KHS)"
    },
    {
        "no": 95, "id": "ACH_095", "name": "Keajaiban Menit Terakhir",
        "category": "Koleksi, Arsip & Momen Unik Kampus", "sub_category": "Momen Unik",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Mengumpulkan tugas kuliah terakhir tepat di babak Malam Cycle 16 sebelum sidang dimulai.",
        "hint": "Kirimkan berkas tugas tepat sebelum lonceng penutupan semester berdentang.",
        "logic": "finalTaskTurnedInCycle16Night == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 96, "id": "ACH_096", "name": "Sahabat Konsultasi Dosen",
        "category": "Koleksi, Arsip & Momen Unik Kampus", "sub_category": "Momen Unik",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Memanfaatkan fasilitas Bantuan Dosen Pembimbing minimal 2 kali dalam satu semester.",
        "hint": "Jangan ragu mengetuk pintu dosen pengampu saat menemui jalan buntu dalam pengerjaan tugas.",
        "logic": "lecturerAssistanceUsed >= 2", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 97, "id": "ACH_097", "name": "Peminjam Meja Kosong Perpus",
        "category": "Koleksi, Arsip & Momen Unik Kampus", "sub_category": "Momen Unik",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Memilih preset audio suasana Hujan & Perpustakaan saat menjalankan babak belajar.",
        "hint": "Hadirkan atmosfer hening perpustakaan dan gemercik hujan di telingamu.",
        "logic": "ambienceUsed == 'Hujan & Perpustakaan'", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 98, "id": "ACH_098", "name": "Pemberani Pilihan Acak (Reroll Master)",
        "category": "Koleksi, Arsip & Momen Unik Kampus", "sub_category": "Eksplorasi Kartu",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Menggunakan fasilitas Cari Ide Lain [R] hingga kuota habis dalam satu cycle.",
        "hint": "Jangan ragu merombak kartu tanganmu saat mencari ide belajar yang lebih pas.",
        "logic": "rerollsUsedInCycle >= 2", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 99, "id": "ACH_099", "name": "Refleksi Komitmen Terpatri",
        "category": "Koleksi, Arsip & Momen Unik Kampus", "sub_category": "Evaluasi Psikologis",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Mengisi dan mengunci lembar rencana komitmen niat (Implementation Intentions) di akhir semester.",
        "hint": "Tuliskan komitmen konkrit pencegahan prokrastinasi untuk semester kehidupan nyatamu.",
        "logic": "commitmentPlanSubmitted == true", "trigger": "Run-End (KHS)"
    },
    {
        "no": 100, "id": "ACH_100", "name": "Mahasiswa Legendaris Kampus",
        "category": "Koleksi, Arsip & Momen Unik Kampus", "sub_category": "Pencapaian Puncak",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Paripurna", "rarity": "Paripurna",
        "desc": "Membuka seluruh 99 capaian diskrit lainnya di Buku Rekor Mahasiswa Jadwal-In!.",
        "hint": "Jelajahi setiap sudut kampus, teknik belajar, dan perjalanan 12 mahasiswa hingga tuntas.",
        "logic": "unlockedDiscreteAchievementsCount >= 99", "trigger": "Arsip Global"
    }
]
achievements.extend(pilar_5)

# ==============================================================================
# PILAR 6: PRESTASI BERTINGKAT & KETAHANAN BERKELANJUTAN (20 Capaian Kontinu)
# 5 Seri x 4 Tingkat (Perunggu, Perak, Emas, Paripurna)
# Nilai Rasional:
# - Speedrun Umum: <= 15 mnt, <= 10 mnt, <= 7 mnt, <= 5 mnt
# - Speedrun Tier S: <= 15 mnt, <= 10 mnt, <= 7 mnt, <= 5 mnt
# - Jam Terbang Akademik: 5 run, 15 run, 30 run, 50 run
# - Konsistensi Kelulusan Terbaik: 2 run, 3 run, 4 run, 5 run berturut-turut
# - Presensi Teladan Berkelanjutan: 2 run, 3 run, 4 run, 5 run berturut-turut
# ==============================================================================
pilar_6 = [
    # Seri 1: Efisiensi Waktu Kelulusan (Speedrun Umum)
    {
        "no": 101, "id": "ACH_101", "name": "Kelulusan Sigap (15 Menit)",
        "category": "Prestasi Bertingkat & Ketahanan Berkelanjutan", "sub_category": "Efisiensi Waktu Kelulusan",
        "type": "Bertingkat (Continuous)", "series": "Efisiensi Waktu Kelulusan", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Menyelesaikan 1 semester penuh dan dinyatakan lulus dalam durasi waktu nyata maksimal 15 menit.",
        "hint": "Tuntaskan 16 cycle kuliah dengan tempo terarah tanpa berlama-lama di setiap babak.",
        "logic": "isVictory && runDurationMs <= 900000", "trigger": "Run-End (KHS)"
    },
    {
        "no": 102, "id": "ACH_102", "name": "Kelulusan Gesit (10 Menit)",
        "category": "Prestasi Bertingkat & Ketahanan Berkelanjutan", "sub_category": "Efisiensi Waktu Kelulusan",
        "type": "Bertingkat (Continuous)", "series": "Efisiensi Waktu Kelulusan", "tier": "Perak", "rarity": "Langka",
        "desc": "Menyelesaikan 1 semester penuh dan dinyatakan lulus dalam durasi waktu nyata maksimal 10 menit.",
        "hint": "Hafalkan sinergi kartu belajarmu dan tentukan aksi dengan cekatan (~9 detik per babak).",
        "logic": "isVictory && runDurationMs <= 600000", "trigger": "Run-End (KHS)"
    },
    {
        "no": 103, "id": "ACH_103", "name": "Kelulusan Kilat (7 Menit)",
        "category": "Prestasi Bertingkat & Ketahanan Berkelanjutan", "sub_category": "Efisiensi Waktu Kelulusan",
        "type": "Bertingkat (Continuous)", "series": "Efisiensi Waktu Kelulusan", "tier": "Emas", "rarity": "Epik",
        "desc": "Menyelesaikan 1 semester penuh dan dinyatakan lulus dalam durasi waktu nyata maksimal 7 menit.",
        "hint": "Ambil keputusan intuitif tanpa ragu di setiap transisi babak (~6.5 detik per babak).",
        "logic": "isVictory && runDurationMs <= 420000", "trigger": "Run-End (KHS)"
    },
    {
        "no": 104, "id": "ACH_104", "name": "Kelulusan Secepat Kilat (5 Menit)",
        "category": "Prestasi Bertingkat & Ketahanan Berkelanjutan", "sub_category": "Efisiensi Waktu Kelulusan",
        "type": "Bertingkat (Continuous)", "series": "Efisiensi Waktu Kelulusan", "tier": "Paripurna", "rarity": "Paripurna",
        "desc": "Menyelesaikan 1 semester penuh dan dinyatakan lulus dalam durasi waktu nyata maksimal 5 menit.",
        "hint": "Batas ketangkasan reflek kognitif manusia: eksekusi kartu secara presisi dalam tempo puncak (~4.6 detik per babak).",
        "logic": "isVictory && runDurationMs <= 300000", "trigger": "Run-End (KHS)"
    },

    # Seri 2: Cepat & Gemilang (Speedrun Tier S)
    {
        "no": 105, "id": "ACH_105", "name": "Lulusan Terbaik Sigap (Tier S - 15 Menit)",
        "category": "Prestasi Bertingkat & Ketahanan Berkelanjutan", "sub_category": "Cepat & Gemilang",
        "type": "Bertingkat (Continuous)", "series": "Cepat & Gemilang", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Meraih predikat Lulusan Terbaik (Tier S) dalam durasi waktu nyata maksimal 15 menit.",
        "hint": "Raih kelulusan predikat puncak dengan manajemen waktu yang terencana dan efektif.",
        "logic": "tierRank === 'S' && runDurationMs <= 900000", "trigger": "Run-End (KHS)"
    },
    {
        "no": 106, "id": "ACH_106", "name": "Lulusan Terbaik Gesit (Tier S - 10 Menit)",
        "category": "Prestasi Bertingkat & Ketahanan Berkelanjutan", "sub_category": "Cepat & Gemilang",
        "type": "Bertingkat (Continuous)", "series": "Cepat & Gemilang", "tier": "Perak", "rarity": "Langka",
        "desc": "Meraih predikat Lulusan Terbaik (Tier S) dalam durasi waktu nyata maksimal 10 menit.",
        "hint": "Kombinasikan penguasaan materi tinggi dan kecepatan pengambilan keputusan di meja belajar.",
        "logic": "tierRank === 'S' && runDurationMs <= 600000", "trigger": "Run-End (KHS)"
    },
    {
        "no": 107, "id": "ACH_107", "name": "Lulusan Terbaik Kilat (Tier S - 7 Menit)",
        "category": "Prestasi Bertingkat & Ketahanan Berkelanjutan", "sub_category": "Cepat & Gemilang",
        "type": "Bertingkat (Continuous)", "series": "Cepat & Gemilang", "tier": "Emas", "rarity": "Epik",
        "desc": "Meraih predikat Lulusan Terbaik (Tier S) dalam durasi waktu nyata maksimal 7 menit.",
        "hint": "Ciptakan transkrip nilai sempurna dalam ritme permainan cepat tanpa kesalahan taktik.",
        "logic": "tierRank === 'S' && runDurationMs <= 420000", "trigger": "Run-End (KHS)"
    },
    {
        "no": 108, "id": "ACH_108", "name": "Lulusan Terbaik Sempurna Kilat (Tier S - 5 Menit)",
        "category": "Prestasi Bertingkat & Ketahanan Berkelanjutan", "sub_category": "Cepat & Gemilang",
        "type": "Bertingkat (Continuous)", "series": "Cepat & Gemilang", "tier": "Paripurna", "rarity": "Paripurna",
        "desc": "Meraih predikat Lulusan Terbaik (Tier S) dalam durasi waktu nyata maksimal 5 menit.",
        "hint": "Karya agung pemain mahir: nilai gemilang dan kecepatan eksekusi di batas kemampuan rasional.",
        "logic": "tierRank === 'S' && runDurationMs <= 300000", "trigger": "Run-End (KHS)"
    },

    # Seri 3: Jam Terbang Akademik (Total Semester Diselesaikan)
    {
        "no": 109, "id": "ACH_109", "name": "Mahasiswa Berpengalaman (5 Semester)",
        "category": "Prestasi Bertingkat & Ketahanan Berkelanjutan", "sub_category": "Jam Terbang Akademik",
        "type": "Bertingkat (Continuous)", "series": "Jam Terbang Akademik", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Menyelesaikan total 5 semester kelulusan di riwayat akun pemain.",
        "hint": "Terus latih kemampuan regulasi dirimu melewati 5 perjalanan kuliah berbeda.",
        "logic": "totalCompletedRunsCount >= 5", "trigger": "Arsip Global"
    },
    {
        "no": 110, "id": "ACH_110", "name": "Sarjana Senior Kampus (15 Semester)",
        "category": "Prestasi Bertingkat & Ketahanan Berkelanjutan", "sub_category": "Jam Terbang Akademik",
        "type": "Bertingkat (Continuous)", "series": "Jam Terbang Akademik", "tier": "Perak", "rarity": "Langka",
        "desc": "Menyelesaikan total 15 semester kelulusan di riwayat akun pemain.",
        "hint": "Buktikan dedikasi belajar konsisten melintasi berbagai semester dan karakter.",
        "logic": "totalCompletedRunsCount >= 15", "trigger": "Arsip Global"
    },
    {
        "no": 111, "id": "ACH_111", "name": "Tokoh Akademik Teladan (30 Semester)",
        "category": "Prestasi Bertingkat & Ketahanan Berkelanjutan", "sub_category": "Jam Terbang Akademik",
        "type": "Bertingkat (Continuous)", "series": "Jam Terbang Akademik", "tier": "Emas", "rarity": "Epik",
        "desc": "Menyelesaikan total 30 semester kelulusan di riwayat akun pemain.",
        "hint": "Bangun reputasi keunggulan manajemen waktu di kampus dengan 30 semester gemilang.",
        "logic": "totalCompletedRunsCount >= 30", "trigger": "Arsip Global"
    },
    {
        "no": 112, "id": "ACH_112", "name": "Legenda Hidup Sivitas Akademika (50 Semester)",
        "category": "Prestasi Bertingkat & Ketahanan Berkelanjutan", "sub_category": "Jam Terbang Akademik",
        "type": "Bertingkat (Continuous)", "series": "Jam Terbang Akademik", "tier": "Paripurna", "rarity": "Paripurna",
        "desc": "Menyelesaikan total 50 semester kelulusan di riwayat akun pemain.",
        "hint": "Puncak ketekunan sejati: 50 kali mengarungi dinamika perkuliahan dari awal hingga wisuda.",
        "logic": "totalCompletedRunsCount >= 50", "trigger": "Arsip Global"
    },

    # Seri 4: Konsistensi Kelulusan Terbaik (Streak Tier S Berturut-turut)
    {
        "no": 113, "id": "ACH_113", "name": "Predikat Unggul Ganda (Streak 2 Tier S)",
        "category": "Prestasi Bertingkat & Ketahanan Berkelanjutan", "sub_category": "Konsistensi Kelulusan Terbaik",
        "type": "Bertingkat (Continuous)", "series": "Konsistensi Kelulusan Terbaik", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Meraih predikat Lulusan Terbaik (Tier S) dalam 2 semester secara berturut-turut.",
        "hint": "Buktikan bahwa capaian lulusan terbaikmu bukan sekadar keberuntungan satu kali.",
        "logic": "consecutiveTierSStreak >= 2", "trigger": "Run-End (KHS)"
    },
    {
        "no": 114, "id": "ACH_114", "name": "Trisula Lulusan Terbaik (Streak 3 Tier S)",
        "category": "Prestasi Bertingkat & Ketahanan Berkelanjutan", "sub_category": "Konsistensi Kelulusan Terbaik",
        "type": "Bertingkat (Continuous)", "series": "Konsistensi Kelulusan Terbaik", "tier": "Perak", "rarity": "Langka",
        "desc": "Meraih predikat Lulusan Terbaik (Tier S) dalam 3 semester secara berturut-turut.",
        "hint": "Pertahankan mutu transkrip nilai puncak melewati tiga pergantian semester berturut-turut.",
        "logic": "consecutiveTierSStreak >= 3", "trigger": "Run-End (KHS)"
    },
    {
        "no": 115, "id": "ACH_115", "name": "Kuartet Prestasi Emas (Streak 4 Tier S)",
        "category": "Prestasi Bertingkat & Ketahanan Berkelanjutan", "sub_category": "Konsistensi Kelulusan Terbaik",
        "type": "Bertingkat (Continuous)", "series": "Konsistensi Kelulusan Terbaik", "tier": "Emas", "rarity": "Epik",
        "desc": "Meraih predikat Lulusan Terbaik (Tier S) dalam 4 semester secara berturut-turut.",
        "hint": "Tunjukkan konsistensi kepemimpinan akademik tingkat tinggi tanpa pernah terpeleset.",
        "logic": "consecutiveTierSStreak >= 4", "trigger": "Run-End (KHS)"
    },
    {
        "no": 116, "id": "ACH_116", "name": "Dinasti Keunggulan Abadi (Streak 5 Tier S)",
        "category": "Prestasi Bertingkat & Ketahanan Berkelanjutan", "sub_category": "Konsistensi Kelulusan Terbaik",
        "type": "Bertingkat (Continuous)", "series": "Konsistensi Kelulusan Terbaik", "tier": "Paripurna", "rarity": "Paripurna",
        "desc": "Meraih predikat Lulusan Terbaik (Tier S) dalam 5 semester secara berturut-turut.",
        "hint": "Dominasi mutlak: 5 kali berturut-turut dinobatkan sebagai lulusan terbaik kampus.",
        "logic": "consecutiveTierSStreak >= 5", "trigger": "Run-End (KHS)"
    },

    # Seri 5: Presensi Teladan Berkelanjutan (Streak 0 Bolos Berturut-turut)
    {
        "no": 117, "id": "ACH_117", "name": "Presensi Disiplin Ganda (Streak 2 Semester)",
        "category": "Prestasi Bertingkat & Ketahanan Berkelanjutan", "sub_category": "Presensi Teladan Berkelanjutan",
        "type": "Bertingkat (Continuous)", "series": "Presensi Teladan Berkelanjutan", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Menuntaskan 2 semester berturut-turut dengan kehadiran kelas 100% penuh (0 bolos).",
        "hint": "Jaga bangku kelasmu tidak pernah kosong selama 2 periode perkuliahan berturut-turut.",
        "logic": "consecutiveZeroAbsenceStreak >= 2", "trigger": "Run-End (KHS)"
    },
    {
        "no": 118, "id": "ACH_118", "name": "Teladan Kehadiran Kampus (Streak 3 Semester)",
        "category": "Prestasi Bertingkat & Ketahanan Berkelanjutan", "sub_category": "Presensi Teladan Berkelanjutan",
        "type": "Bertingkat (Continuous)", "series": "Presensi Teladan Berkelanjutan", "tier": "Perak", "rarity": "Langka",
        "desc": "Menuntaskan 3 semester berturut-turut dengan kehadiran kelas 100% penuh (0 bolos).",
        "hint": "Buktikan komitmen tinggi menghadiri tatap muka dosen dalam 3 semester tanpa absen.",
        "logic": "consecutiveZeroAbsenceStreak >= 3", "trigger": "Run-End (KHS)"
    },
    {
        "no": 119, "id": "ACH_119", "name": "Benteng Disiplin Sivitas (Streak 4 Semester)",
        "category": "Prestasi Bertingkat & Ketahanan Berkelanjutan", "sub_category": "Presensi Teladan Berkelanjutan",
        "type": "Bertingkat (Continuous)", "series": "Presensi Teladan Berkelanjutan", "tier": "Emas", "rarity": "Epik",
        "desc": "Menuntaskan 4 semester berturut-turut dengan kehadiran kelas 100% penuh (0 bolos).",
        "hint": "Disiplin baja mahasiswa teladan: 64 pertemuan kuliah berturut-turut selalu hadir di kelas.",
        "logic": "consecutiveZeroAbsenceStreak >= 4", "trigger": "Run-End (KHS)"
    },
    {
        "no": 120, "id": "ACH_120", "name": "Integritas Presensi Paripurna (Streak 5 Semester)",
        "category": "Prestasi Bertingkat & Ketahanan Berkelanjutan", "sub_category": "Presensi Teladan Berkelanjutan",
        "type": "Bertingkat (Continuous)", "series": "Presensi Teladan Berkelanjutan", "tier": "Paripurna", "rarity": "Paripurna",
        "desc": "Menuntaskan 5 semester berturut-turut dengan kehadiran kelas 100% penuh (0 bolos).",
        "hint": "Rekor tertinggi integritas kehadiran mahasiswa: 80 sesi kuliah hadir tanpa pernah terlewat sekalipun.",
        "logic": "consecutiveZeroAbsenceStreak >= 5", "trigger": "Run-End (KHS)"
    }
]
achievements.extend(pilar_6)

print(f"Total Capaian yang dirancang: {len(achievements)}")
assert len(achievements) == 120, f"Expected 120 achievements, got {len(achievements)}"

discrete_count = sum(1 for a in achievements if a['type'] == 'Milestone (Diskrit)')
continuous_count = sum(1 for a in achievements if a['type'] == 'Bertingkat (Continuous)')
print(f"Diskrit: {discrete_count}, Bertingkat: {continuous_count}")
assert discrete_count == 100, f"Expected 100 discrete, got {discrete_count}"
assert continuous_count == 20, f"Expected 20 continuous, got {continuous_count}"

# Simpan ke JSON
json_path = os.path.join(r"d:\JadwalIn\docs", "achievements_120.json")
with open(json_path, "w", encoding="utf-8") as f:
    json.dump(achievements, f, indent=2, ensure_ascii=False)
print(f"JSON dump tersimpan di: {json_path}")

# ==============================================================================
# PEMBUATAN EXCEL BERGAYA TABLE SHEET RESMI
# ==============================================================================
wb = openpyxl.Workbook()

# Sheet 1: 120 Capaian Mahasiswa (Tabel Utama)
ws = wb.active
ws.title = "120 Capaian Mahasiswa"
ws.views.sheetView[0].showGridLines = True

# Palet Warna Student Notebook & Game UI
HEADER_BG = "3D2614"       # Cokelat Kopi Tua (Tinta Utama)
HEADER_FG = "FFFFFF"       # Putih Bersih
ZEBRA_BG = "FAF6EE"        # Paper Cream Lembut
BORDER_COLOR = "D4C3A3"    # Garis Kertas Cokelat Lembut

TIER_COLORS = {
    "Perunggu": ("D97706", "FEF3C7"),  # Orange/Bronze
    "Perak": ("4B5563", "F3F4F6"),     # Gray/Silver
    "Emas": ("B45309", "FEF9C3"),      # Gold Amber
    "Paripurna": ("6B21A8", "F3E8FF")  # Purple Master
}

header_font = Font(name="Calibri", size=11, bold=True, color=HEADER_FG)
header_fill = PatternFill(start_color=HEADER_BG, end_color=HEADER_BG, fill_type="solid")
header_align = Alignment(horizontal="center", vertical="center", wrap_text=True)

thin_border = Border(
    left=Side(style="thin", color=BORDER_COLOR),
    right=Side(style="thin", color=BORDER_COLOR),
    top=Side(style="thin", color=BORDER_COLOR),
    bottom=Side(style="thin", color=BORDER_COLOR)
)

headers = [
    "No", "ID Capaian", "Nama Capaian (Piagam)", "Kategori Utama",
    "Sub-Kategori", "Tipe Capaian", "Seri Kontinu", "Tier Tingkat",
    "Rarity Sistem", "Deskripsi Capaian Mahasiswa", "Petunjuk Terkunci (Hint)",
    "Syarat Logika / Formula Engine", "Pemicu (Trigger)"
]

ws.append(headers)
ws.row_dimensions[1].height = 28

for col_num in range(1, len(headers) + 1):
    cell = ws.cell(row=1, column=col_num)
    cell.font = header_font
    cell.fill = header_fill
    cell.alignment = header_align
    cell.border = thin_border

# Isi Data
body_font = Font(name="Calibri", size=10)
bold_font = Font(name="Calibri", size=10, bold=True)
italic_font = Font(name="Calibri", size=9, italic=True)

for i, ach in enumerate(achievements, start=2):
    row_data = [
        ach["no"],
        ach["id"],
        ach["name"],
        ach["category"],
        ach["sub_category"],
        ach["type"],
        ach["series"],
        ach["tier"],
        ach["rarity"],
        ach["desc"],
        ach["hint"],
        ach["logic"],
        ach["trigger"]
    ]
    ws.append(row_data)
    ws.row_dimensions[i].height = 24
    
    is_zebra = (i % 2 == 1)
    row_bg = ZEBRA_BG if is_zebra else "FFFFFF"
    default_fill = PatternFill(start_color=row_bg, end_color=row_bg, fill_type="solid")
    
    for col_idx in range(1, len(headers) + 1):
        c = ws.cell(row=i, column=col_idx)
        c.font = body_font
        c.fill = default_fill
        c.border = thin_border
        
        # Alignment khusus per kolom
        if col_idx in [1, 2, 6, 7, 8, 9, 13]:
            c.alignment = Alignment(horizontal="center", vertical="center")
        elif col_idx in [3, 4, 5]:
            c.alignment = Alignment(horizontal="left", vertical="center")
            if col_idx == 3:
                c.font = bold_font
        else: # deskripsi, hint, logic
            c.alignment = Alignment(horizontal="left", vertical="center", wrap_text=True)
            if col_idx == 11:
                c.font = italic_font
            elif col_idx == 12:
                c.font = Font(name="Consolas", size=9)

# Auto-adjust column widths
col_widths = {
    1: 6,    # No
    2: 13,   # ID Capaian
    3: 34,   # Nama Capaian
    4: 32,   # Kategori Utama
    5: 26,   # Sub-Kategori
    6: 18,   # Tipe Capaian
    7: 26,   # Seri Kontinu
    8: 14,   # Tier Tingkat
    9: 14,   # Rarity Sistem
    10: 48,  # Deskripsi
    11: 44,  # Hint
    12: 36,  # Logic
    13: 18   # Trigger
}
for col_idx, width in col_widths.items():
    col_letter = get_column_letter(col_idx)
    ws.column_dimensions[col_letter].width = width

# Tambah Sheet 2: Ringkasan & Taksonomi (Summary)
ws2 = wb.create_sheet(title="Ringkasan & Taksonomi")
ws2.views.sheetView[0].showGridLines = True

ws2.append(["RINGKASAN TAKSONOMI 120 CAPAIAN PRESTASI MAHASISWA JADWAL-IN!"])
ws2.cell(row=1, column=1).font = Font(name="Calibri", size=14, bold=True, color="3D2614")
ws2.row_dimensions[1].height = 30

ws2.append([])
ws2.append(["Pilar Kategori", "Tipe Capaian", "Jumlah Kuota", "Fokus Utama & Implementasi"])
ws2.row_dimensions[3].height = 24
for col_idx in range(1, 5):
    c = ws2.cell(row=3, column=col_idx)
    c.font = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
    c.fill = PatternFill(start_color="3D2614", end_color="3D2614", fill_type="solid")
    c.alignment = Alignment(horizontal="center", vertical="center")
    c.border = thin_border

summary_data = [
    ("1. Regulasi Diri & Strategi Belajar", "Milestone (Diskrit)", 20, "Teknik manajemen waktu (Pomodoro, Feynman, Timeboxing), penguraian beban mental, dan MAPS-15."),
    ("2. Kesehatan Mental & Dinamika Kampus", "Milestone (Diskrit)", 20, "Manajemen stres, The Zone, 12 ragam istirahat, event kampus, dan aturan 85% kumpul nekat."),
    ("3. Prestasi Akademik & Transkrip Nilai", "Milestone (Diskrit)", 20, "IPK 4.00, Tier S kelulusan, 0 bolos presensi, pemahaman 120 cap, dan ketuntasan tugas 100%."),
    ("4. Eksplorasi 12 Karakter & Mekanik Unik", "Milestone (Diskrit)", 24, "12 kelulusan mahasiswa (6 reguler + 6 expert) dan 12 feat mekanik unik (Code Blue, Court, Sudoku, Lab Pia)."),
    ("5. Koleksi, Arsip & Momen Unik Kampus", "Milestone (Diskrit)", 16, "10 Ending ensiklopedia, 39 kartu teknik buku catatan, momen anak kalong, warkop, dan gelar mahasiswa legendaris."),
    ("6. Prestasi Bertingkat & Ketahanan Berkelanjutan", "Bertingkat (Continuous)", 20, "5 seri bertingkat rasional: Speedrun Umum (15, 10, 7, 5 mnt), Speedrun Tier S, Total Lulus, Streak Tier S, Streak Presensi."),
    ("TOTAL KESELURUHAN", "Lengkap & Seimbang", 120, "Katalog lengkap 100% completionist untuk seluruh aspek gameplay Jadwal-In!.")
]

for row_idx, (pilar, tipe, kuota, fokus) in enumerate(summary_data, start=4):
    ws2.append([pilar, tipe, kuota, fokus])
    ws2.row_dimensions[row_idx].height = 22
    is_total = (pilar == "TOTAL KESELURUHAN")
    for col_idx in range(1, 5):
        c = ws2.cell(row=row_idx, column=col_idx)
        c.border = thin_border
        if is_total:
            c.font = Font(name="Calibri", size=11, bold=True, color="3D2614")
            c.fill = PatternFill(start_color="FEF3C7", end_color="FEF3C7", fill_type="solid")
        else:
            c.font = Font(name="Calibri", size=10)
        if col_idx in [2, 3]:
            c.alignment = Alignment(horizontal="center", vertical="center")
        else:
            c.alignment = Alignment(horizontal="left", vertical="center")

ws2.column_dimensions["A"].width = 38
ws2.column_dimensions["B"].width = 24
ws2.column_dimensions["C"].width = 16
ws2.column_dimensions["D"].width = 65

# Simpan Workbook Excel
excel_path = os.path.join(r"d:\JadwalIn\docs", "ACHIEVEMENT_120_JADWALIN.xlsx")
wb.save(excel_path)
print(f"File Excel resmi berhasil dibuat di: {excel_path}")
