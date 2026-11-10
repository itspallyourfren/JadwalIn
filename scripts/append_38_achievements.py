# -*- coding: utf-8 -*-
"""
Script untuk memasukkan 38 capaian baru (ACH_121 s.d. ACH_158)
ke dalam master JSON dan master Excel (total 158 Capaian Mahasiswa).
"""

import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
import json
import os
import shutil

json_path = r'd:\JadwalIn\docs\achievements_120.json'
with open(json_path, 'r', encoding='utf-8') as f:
    achievements = json.load(f)

print(f"Jumlah awal capaian: {len(achievements)}")

new_38 = [
    # =========================================================================
    # KLUSTER A: PENAKLUK KESESATAN LOGIKA (FALLACY MASTERY) — 8 Capaian
    # =========================================================================
    {
        "no": 121, "id": "ACH_121", "name": "Pikiran Kritis Bebas Distorsi",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Imunitas Kesesatan Logika",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Menuntaskan satu semester penuh tanpa membiarkan satu pun kartu Kesesatan Logika menyusup ke catatan belajarmu.",
        "hint": "Jaga kesehatan mental dan jangan biarkan tugas kuliah terlantar berhari-hari agar prasangka buruk tidak merayapi pikiran.",
        "logic": "fallaciesInflowCount === 0 && isVictory", "trigger": "Run-End (KHS)"
    },
    {
        "no": 122, "id": "ACH_122", "name": "Pembersih Racun Pikiran",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Detoksifikasi Nalar",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Berhasil membuang kartu Kesesatan Logika dari catatan belajar melalui sesi Rapikan Catatan Belajar (Deck Thinning).",
        "hint": "Evaluasi pola pikirmu di akhir chapter dan buang alasan-alasan yang menghambat belajarmu.",
        "logic": "thinnedFallacyCount >= 1", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 123, "id": "ACH_123", "name": "Tangguh Melawan Ad Hominem",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Ketahanan Kesesatan Logika",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Berhasil menyelesaikan dan mengumpulkan tugas kuliah saat kartu Ad Hominem (FAL_01) sedang bercokol di tanganmu.",
        "hint": "Jangan biarkan rasa kesal pada dosen membuatmu berhenti menyelesaikan kewajiban akademik.",
        "logic": "completedTaskWithFallacyInHand['FAL_01'] == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 124, "id": "ACH_124", "name": "Kebal Bias Kesintasan",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Ketahanan Kesesatan Logika",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Berhasil menuntaskan progres tugas hingga 100% saat kartu Survivorship Bias (FAL_03) aktif memotong progres belajarmu.",
        "hint": "Abaikan cerita kawan yang mengaku tidak belajar tapi tetap dapat nilai bagus; fokus selesaikan bagianmu.",
        "logic": "taskReached100WithFallacy['FAL_03'] == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 125, "id": "ACH_125", "name": "Penakluk Dilema Hitam-Putih",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Ketahanan Kesesatan Logika",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Mempertahankan nilai Joy minimal 6 poin saat kartu False Dilemma (FAL_05) berada di tangan belajar.",
        "hint": "Hidup perkuliahan tidak selalu soal 'sempurna atau gagal total'; rawat suasana hatimu di tengah ketidakpastian.",
        "logic": "joyGte6WithFallacyInHand['FAL_05'] == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 126, "id": "ACH_126", "name": "Detoks Nalar Ganda",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Detoksifikasi Nalar",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Berhasil membersihkan minimal 2 kartu Kesesatan Logika yang berbeda dalam satu semester yang sama.",
        "hint": "Jangan simpan prasangka dan pembenaran semu; rapikan berkas catatanmu di setiap kesempatan thinning.",
        "logic": "thinnedUniqueFallacyCount >= 2", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 127, "id": "ACH_127", "name": "Kemenangan Melawan Keraguan",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Kelulusan Berbeban",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Meraih predikat kelulusan minimal Tier A meskipun masih ada minimal 1 kartu Kesesatan Logika tersisa di dalam deck akhir.",
        "hint": "Buktikan bahwa kamu tetap bisa lulus dengan gemilang meski sempat diganggu bisikan pesimis di kepala.",
        "logic": "tierRank in ['S','A'] && deckContainsFallacyAtRunEnd", "trigger": "Run-End (KHS)"
    },
    {
        "no": 128, "id": "ACH_128", "name": "Ensiklopedia Kesesatan Berpikir",
        "category": "Koleksi, Arsip & Momen Unik Kampus", "sub_category": "Koleksi Fallacy",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Paripurna", "rarity": "Paripurna",
        "desc": "Pernah mengalami dan merefleksikan seluruh 5 jenis kartu Kesesatan Logika sepanjang riwayat akun bermain.",
        "hint": "Kenali seluruh jebakan pikiran mahasiswa: dari menyalahkan orang lain, menyederhanakan masalah, hingga bias sukses semu.",
        "logic": "lifetimeUniqueFallaciesExperienced >= 5", "trigger": "Arsip Global"
    },

    # =========================================================================
    # KLUSTER B: INTERAKSI POP-UP PILIHAN & KOMITMEN NYATA — 8 Capaian
    # =========================================================================
    {
        "no": 129, "id": "ACH_129", "name": "Janji Komitmen Ditepati",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Niat Implementasi",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Mengikat janji belajar di babak Pagi lewat kartu If-Then Plan (TEK_49) dan sukses menepatinya di babak yang ditentukan.",
        "hint": "Buat rencana konkret: 'Jika waktu belajar tiba, maka aku akan langsung membuka berkas tugas tanpa menunda.'",
        "logic": "ifThenPlanFulfilledCount >= 1", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 130, "id": "ACH_130", "name": "Integritas Janji Tiga Babak",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Niat Implementasi",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Berhasil menepati janji komitmen If-Then Plan (TEK_49) sebanyak 3 kali dalam satu semester tanpa pernah ingkar.",
        "hint": "Jadikan niat implementasi sebagai kebiasaan baku; apa yang kamu rencanakan di pagi hari, tuntaskan saat itu juga.",
        "logic": "ifThenPlanFulfilledCount >= 3 && failedIfThenCount === 0", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 131, "id": "ACH_131", "name": "Metakognisi Tepat Sasaran",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Evaluasi Metakognitif",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Berhasil menebak prediksi pemahaman materi secara akurat pada pop-up interaktif kartu Judgment of Learning (TEK_48).",
        "hint": "Ukur kapasitas pemahamanmu dengan jujur; jangan terlalu percaya diri dan jangan terlalu meremehkan diri.",
        "logic": "judgmentOfLearningAccurateCount >= 1", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 132, "id": "ACH_132", "name": "Pakar Kalibrasi Diri",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Evaluasi Metakognitif",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Meraih hasil prediksi akurat pada kartu Judgment of Learning (TEK_48) sebanyak 3 kali dalam satu semester.",
        "hint": "Ketepatan menilai kemampuan diri adalah tanda kematangan seorang pembelajar mandiri.",
        "logic": "judgmentOfLearningAccurateCount >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 133, "id": "ACH_133", "name": "Penakluk Uji Mandiri Sulit",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Uji Mandiri Kuis",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memilih tingkat kesulitan 'Tinggi / Sulit' pada kartu Practice Test (TEK_47) dan berhasil menjawab seluruh soal kuis.",
        "hint": "Tantang dirimu dengan simulasi ujian terberat untuk melatih kesiapan mental menghadapi ujian sesungguhnya.",
        "logic": "practiceTestHardSuccess == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 134, "id": "ACH_134", "name": "Simulasi Mandiri Beruntun",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Uji Mandiri Kuis",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu Practice Test (TEK_47) minimal 3 kali dalam satu semester untuk menguji kesiapan materi.",
        "hint": "Biasakan menguji pemahaman lewat simulasi soal sebelum duduk di ruang ujian kampus.",
        "logic": "techniqueUsageCount['TEK_47'] >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 135, "id": "ACH_135", "name": "Konsolidasi Memori Malam",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Konsolidasi Belajar",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu Sleep Consolidation (TEK_39) di babak Malam dan menikmati pencairan bonus pemahaman di pagi hari.",
        "hint": "Tidur cukup setelah belajar membantu otak mengendapkan dan merapikan materi kuliah ke memori permanen.",
        "logic": "sleepConsolidationPayoutReceived >= 1", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 136, "id": "ACH_136", "name": "Panen Pagi Terencana",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Konsolidasi Belajar",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Berhasil mencairkan bonus pemahaman tertunda dari Sleep Consolidation (TEK_39) sebanyak 3 kali dalam satu semester.",
        "hint": "Bangun pagi dengan rasa tenang karena materi belajar semalam telah tertanam kokoh di ingatan.",
        "logic": "sleepConsolidationPayoutReceived >= 3", "trigger": "Runtime (In-Game)"
    },

    # =========================================================================
    # KLUSTER C: PENGUASAAN 20 TEKNIK BELAJAR KONTEMPORER (V2) — 14 Capaian
    # =========================================================================
    {
        "no": 137, "id": "ACH_137", "name": "Segar Tanpa Lembam (NSDR)",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Istirahat Non-Tidur",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Memainkan kartu Power Nap (NSDR) (TEK_40) di babak Siang dan bangun segar tanpa mengalami kelembaman fisik (sleep inertia).",
        "hint": "Istirahat tanpa tidur lelap selama 20 menit di tengah hari mampu mengembalikan fokus tanpa rasa pusing.",
        "logic": "powerNapNsdrSuccess == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 138, "id": "ACH_138", "name": "Gerak Singkat Pengusir Kantuk",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Aktivitas Fisik Mikro",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Memainkan kartu Exercise Snack (TEK_41) minimal 3 kali untuk memulihkan stamina di sela-sela waktu belajar.",
        "hint": "Regangkan tubuh dan lakukan jalan cepat beberapa menit untuk melancarkan aliran darah ke kepala.",
        "logic": "techniqueUsageCount['TEK_41'] >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 139, "id": "ACH_139", "name": "Udara Segar Penenang Pikiran",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Penyegaran Alam",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Memainkan kartu Nature Break (TEK_42) saat Stres berada di atas 6 dan berhasil meredakannya kembali ke zona aman.",
        "hint": "Berjalanlah di taman kampus atau tatap pepohonan hijau untuk menurunkan ketegangan saraf belajarmu.",
        "logic": "natureBreakStressRelieved == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 140, "id": "ACH_140", "name": "Tutor Sebaya Kampus",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Pembelajaran Sosial",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu Peer Teaching (TEK_43) minimal 3 kali untuk menguji penguasaan konsep lewat mengajari teman.",
        "hint": "Cara terbaik menguji pemahaman sendiri adalah dengan mengajarkannya kepada kawan kuliahmu.",
        "logic": "techniqueUsageCount['TEK_43'] >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 141, "id": "ACH_141", "name": "Belajar Kelompok Produktif",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Pembelajaran Sosial",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu Study Group (TEK_44) dan berhasil memicu sesi belajar produktif tanpa tergelincir menjadi acara gosip.",
        "hint": "Satukan fokus kelompok belajarmu agar tugas kuliah selesai bersama tanpa membuang waktu percuma.",
        "logic": "studyGroupProductiveSuccess == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 142, "id": "ACH_142", "name": "Pemanfaat Jam Kantor Dosen",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Konsultasi Akademik",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu Office Hours (TEK_45) di babak Siang minimal 2 kali untuk berkonsultasi langsung dengan dosen pengampu.",
        "hint": "Manfaatkan jam konsultasi resmi dosen untuk meluruskan materi perkuliahan yang masih membingungkan.",
        "logic": "techniqueUsageCount['TEK_45'] >= 2", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 143, "id": "ACH_143", "name": "Buku Catatan Kesalahan (Error Log)",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Analisis Kesalahan",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu Error Log (TEK_46) minimal 3 kali untuk mencatat dan mengevaluasi kekeliruan pengerjaan tugas.",
        "hint": "Jangan buang tugas lamamu yang salah; catat bagian yang keliru agar tidak terulang pada ujian berikutnya.",
        "logic": "techniqueUsageCount['TEK_46'] >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 144, "id": "ACH_144", "name": "Arsitek Meja Belajar",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Manajemen Lingkungan",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perunggu", "rarity": "Biasa",
        "desc": "Memainkan kartu Environment Design (TEK_50) untuk menyingkirkan benda-benda pengganggu dari meja belajarmu.",
        "hint": "Singkirkan notifikasi ponsel dan tumpukan barang yang tidak perlu agar konsentrasimu tidak terbelah.",
        "logic": "techniqueUsageCount['TEK_50'] >= 2", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 145, "id": "ACH_145", "name": "Sistem Catatan Rapi Cornell",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Teknik Pencatatan",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu Cornell Notes (TEK_51) minimal 3 kali untuk merapikan catatan kuliah menjadi kolom kata kunci dan rangkuman.",
        "hint": "Bagi kertas catatanmu menjadi area kata kunci, catatan utama, dan ringkasan ringkas di bagian bawah.",
        "logic": "techniqueUsageCount['TEK_51'] >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 146, "id": "ACH_146", "name": "Pendobrak Buntu Pikir (Freewriting)",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Pemecah Kebuntuan",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu Freewriting Sprint (TEK_52) untuk mendobrak kebuntuan saat tugas kuliahmu sedang membeku (Task Freeze).",
        "hint": "Ketik apa saja yang ada di kepalamu tanpa mengoreksi tata bahasa untuk meruntuhkan tembok kebuntuan ide.",
        "logic": "freewritingBrokeTaskFreeze == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 147, "id": "ACH_147", "name": "Welas Asih pada Diri Sendiri",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Regulasi Emosi",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu Self-Compassion Break (TEK_53) saat merasa bersalah akibat menunda-nunda pengerjaan tugas.",
        "hint": "Memaafkan diri sendiri atas penundaan yang lalu adalah langkah pertama untuk kembali mulai bekerja hari ini.",
        "logic": "selfCompassionUsedAfterStall == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 148, "id": "ACH_148", "name": "Gema Belajar Berulang (Spaced Echo)",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Pengulangan Berjarak",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu Spaced Echo (TEK_54) pada chapter yang berbeda untuk mengulang kembali materi yang pernah dipelajari.",
        "hint": "Ulangi materi kuliah dengan jeda beberapa hari agar ingatanmu tidak lapuk dimakan waktu.",
        "logic": "spacedEchoPlayedAcrossChapters == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 149, "id": "ACH_149", "name": "Rintangan Berbuah Manis",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Tantangan Kognitif",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Memainkan kartu Desirable Difficulty (TEK_55) dan sukses menyelesaikan tugas kuliah tanpa bantuan jalan pintas.",
        "hint": "Memilih metode belajar yang sengaja menuntut kerja keras otak akan menghasilkan pemahaman yang jauh lebih kokoh.",
        "logic": "techniqueUsageCount['TEK_55'] >= 2", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 150, "id": "ACH_150", "name": "Ilham Berjalan Senja (Incubation)",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Kreativitas Bawah Sadar",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu Incubation Walk (TEK_56) di babak Sore dan berhasil memicu lonjakan ide mendadak (Eureka Insight).",
        "hint": "Saat pikiran mentok mencari solusi tugas, tinggalkan mejamu dan berjalanlah santai di sore hari.",
        "logic": "incubationEurekaTriggered == true", "trigger": "Runtime (In-Game)"
    },

    # =========================================================================
    # KLUSTER D: KETAHANAN KOGNITIF & MOMEN SPESIAL — 8 Capaian
    # =========================================================================
    {
        "no": 151, "id": "ACH_151", "name": "Penelusuran Akar Mengapa",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Interogasi Konsep",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu Elaborative Interrogation (TEK_57) minimal 3 kali untuk membedah alasan mendasar dari konsep kuliah.",
        "hint": "Jangan hanya menghafal definisi; tanyakan 'mengapa fakta ini benar' hingga ke akar-akarnya.",
        "logic": "techniqueUsageCount['TEK_57'] >= 3", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 152, "id": "ACH_152", "name": "Latihan Terarah Titik Lemah",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Latihan Terarah",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Memainkan kartu Deliberate Practice (TEK_58) pada mata kuliah yang memiliki Poin Pemahaman terendah hingga nilainya naik.",
        "hint": "Pusatkan latihanmu pada bab kuliah yang paling kamu hindari sampai kamu benar-benar menguasainya.",
        "logic": "deliberatePracticeRaisedLowestCourse == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 153, "id": "ACH_153", "name": "Lingkaran Belajar Kolaboratif",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Sinergi Sosial",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memainkan kartu Peer Teaching (TEK_43) dan Study Group (TEK_44) dalam satu semester yang sama.",
        "hint": "Kombinasikan belajar mandiri dengan diskusi aktif bersama teman kelompok untuk saling menguatkan.",
        "logic": "techniqueUsageCount['TEK_43'] >= 1 && techniqueUsageCount['TEK_44'] >= 1", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 154, "id": "ACH_154", "name": "Tritunggal Kebugaran Otak",
        "category": "Kesehatan Mental & Dinamika Kampus", "sub_category": "Sinergi Kebugaran",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Memainkan Exercise Snack (TEK_41), Nature Break (TEK_42), dan Incubation Walk (TEK_56) dalam satu semester.",
        "hint": "Jaga kebugaran jasmani dan kesejukan pikiran sebagai fondasi utama ketahanan belajar jangka panjang.",
        "logic": "hasPlayedBrainFitnessTrio == true", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 155, "id": "ACH_155", "name": "Koleksi Catatan Paripurna (58 Kartu)",
        "category": "Koleksi, Arsip & Momen Unik Kampus", "sub_category": "Ensiklopedia Kartu V2",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Paripurna", "rarity": "Paripurna",
        "desc": "Membuka dan pernah mencoba memainkan seluruh 58 variasi kartu teknik belajar yang ada di buku catatan Jadwal-In!.",
        "hint": "Jelajahi seluruh perbendaharaan strategi manajemen waktu: dari Pomodoro klasik hingga Deliberate Practice.",
        "logic": "lifetimeTechniquesUsedCount >= 58", "trigger": "Arsip Global"
    },
    {
        "no": 156, "id": "ACH_156", "name": "Kapasitas Tangan Penuh (5 Kartu)",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Ekspansi Meja",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Perak", "rarity": "Langka",
        "desc": "Memiliki dan memegang 5 kartu teknik belajar di tangan secara bersamaan di tengah babak perkuliahan.",
        "hint": "Perluas kapasitas pilihan strategimu hingga meja belajarmu dipenuhi variasi catatan lengkap.",
        "logic": "currentHandSize >= 5", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 157, "id": "ACH_157", "name": "Penyimpan Memori Jangka Panjang",
        "category": "Regulasi Diri & Strategi Belajar", "sub_category": "Retensi Memori",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Emas", "rarity": "Epik",
        "desc": "Berhasil memindahkan minimal 2 kartu teknik ke dalam slot Long-Term Memory (LTM) agar tidak ikut terbuang ke discard pile.",
        "hint": "Amankan strategi belajar andalanmu ke tempat khusus agar selalu siap digunakan kapan pun dibutuhkan.",
        "logic": "ltmCardsCount >= 2", "trigger": "Runtime (In-Game)"
    },
    {
        "no": 158, "id": "ACH_158", "name": "Wisudawan Nalar Murni",
        "category": "Prestasi Akademik & Transkrip Nilai", "sub_category": "Integritas Puncak",
        "type": "Milestone (Diskrit)", "series": "-", "tier": "Paripurna", "rarity": "Paripurna",
        "desc": "Meraih predikat Lulusan Terbaik (Tier S) dengan catatan 100% bebas dari segala bentuk Kesesatan Logika sepanjang 16 cycle.",
        "hint": "Puncak integritas berpikir: lulus dengan prestasi tertinggi tanpa sekalipun membiarkan pikiran disesatkan alasan semu.",
        "logic": "tierRank === 'S' && fallaciesInflowCount === 0", "trigger": "Run-End (KHS)"
    }
]

# Tambahkan ke daftar
achievements.extend(new_38)
print(f"Total akhir capaian: {len(achievements)}")
assert len(achievements) == 158, f"Expected 158 achievements, got {len(achievements)}"

# Simpan ke JSON
with open(json_path, 'w', encoding='utf-8') as f:
    json.dump(achievements, f, indent=2, ensure_ascii=False)
print(f"File JSON tersimpan: {json_path}")

# =========================================================================
# REGENERASI EXCEL BERFORMAT TABEL RESMI
# =========================================================================
wb = openpyxl.Workbook()
ws = wb.active
ws.title = "158 Capaian Mahasiswa"
ws.views.sheetView[0].showGridLines = True

HEADER_BG = "3D2614"
HEADER_FG = "FFFFFF"
ZEBRA_BG = "FAF6EE"
BORDER_COLOR = "D4C3A3"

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
        
        if col_idx in [1, 2, 6, 7, 8, 9, 13]:
            c.alignment = Alignment(horizontal="center", vertical="center")
        elif col_idx in [3, 4, 5]:
            c.alignment = Alignment(horizontal="left", vertical="center")
            if col_idx == 3:
                c.font = bold_font
        else:
            c.alignment = Alignment(horizontal="left", vertical="center", wrap_text=True)
            if col_idx == 11:
                c.font = italic_font
            elif col_idx == 12:
                c.font = Font(name="Consolas", size=9)

col_widths = {
    1: 6, 2: 13, 3: 38, 4: 34, 5: 30, 6: 18, 7: 26,
    8: 14, 9: 14, 10: 52, 11: 46, 12: 38, 13: 18
}
for col_idx, width in col_widths.items():
    col_letter = get_column_letter(col_idx)
    ws.column_dimensions[col_letter].width = width

# Sheet 2: Ringkasan & Taksonomi Master
ws2 = wb.create_sheet(title="Ringkasan & Taksonomi")
ws2.views.sheetView[0].showGridLines = True
ws2.append(["RINGKASAN TAKSONOMI 158 CAPAIAN PRESTASI MAHASISWA JADWAL-IN! (V2 & FALLACY INTEGRATED)"])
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
    ("1. Regulasi Diri & Strategi Belajar", "Milestone (Diskrit)", 36, "39 teknik belajar klasik + 20 teknik kontemporer V2 (Practice Test, Judgment of Learning, If-Then Plan, Cornell, Freewriting), penguraian beban mental, dan MAPS-15."),
    ("2. Kesehatan Mental & Dinamika Kampus", "Milestone (Diskrit)", 34, "Regulasi stres, The Zone, 8 ragam istirahat, penakluk 5 Kesesatan Logika (Ad Hominem, Straw Man, Survivorship Bias, Appeal to Authority, False Dilemma), Sleep Consolidation, NSDR, dan Nature Break."),
    ("3. Prestasi Akademik & Transkrip Nilai", "Milestone (Diskrit)", 22, "IPK 4.00, Tier S kelulusan, 0 bolos presensi, pemahaman 120 cap, ketuntasan 100% tugas, panen 400 pemahaman, Office Hours, dan wisudawan nalar murni."),
    ("4. Eksplorasi 12 Karakter & Mekanik Unik", "Milestone (Diskrit)", 24, "12 kelulusan mahasiswa (6 reguler + 6 expert) dan 12 feat mekanik unik (Raden, Fabian Joki, Divan Reflektif, Bhumi Konversi Stres, Mahika Revival, Rendra Carpe Diem, Rasheed Sudoku 4x4, Pia 5 Reaksi, Nindya)."),
    ("5. Koleksi, Arsip & Momen Unik Kampus", "Milestone (Diskrit)", 22, "10 Ending ensiklopedia, 58 kartu teknik catatan lengkap, ensiklopedia kesesatan logika, perpustakaan, tanpa reroll, kapasitas tangan 5, LTM memory, dan mahasiswa legendaris."),
    ("6. Prestasi Bertingkat & Ketahanan Berkelanjutan", "Bertingkat (Continuous)", 20, "5 seri bertingkat rasional: Speedrun Umum (15, 10, 7, 5 mnt), Speedrun Tier S, Total Lulus (5, 15, 30, 50), Streak Tier S (2, 3, 4, 5), Streak Presensi (2, 3, 4, 5)."),
    ("TOTAL KESELURUHAN", "Lengkap & Disetujui Penuh", 158, "158 Capaian Mahasiswa resmi mencakup 100% seluruh fitur, karakter, kartu V2, dan kesesatan logika Jadwal-In!.")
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
ws2.column_dimensions["D"].width = 75

excel_path = r'd:\JadwalIn\docs\ACHIEVEMENT_120_JADWALIN.xlsx'
wb.save(excel_path)
print(f'Excel master saved to: {excel_path}')

# Copy to Downloads
downloads_excel = r'C:\Users\itspallyourfren\Downloads\ACHIEVEMENT_120_JADWALIN.xlsx'
shutil.copyfile(excel_path, downloads_excel)
print(f'Copied updated Excel to Downloads: {downloads_excel}')
