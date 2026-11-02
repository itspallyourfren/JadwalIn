# PANDUAN LENGKAP & MASTER PROMPT ASET SPRITE EKSPRESI 6 KARAKTER EXPERT (CHR-07 s.d. CHR-12)
## GAME VISUAL NOVEL "JADWAL-IN!"

> **Tujuan:** Panduan terarah pembuatan aset sprite visual novel untuk 6 karakter *Expert / Hard-Mode*.  
> **Konsep Kebutuhan Sederhana (Streamlined):** Cukup **6 ekspresi per karakter** (5 ekspresi standar sama seperti karakter sebelumnya + 1 ekspresi khas naratif), total **36 Aset Sprite**.  
> **Format File Ekspor:** `.webp` transparan (nama file siap timpa langsung di `game/public/assets/char/expressions/`).  
> **Catatan Gestur:** Setiap prompt memuat detail **raut muka** dan **gestur tubuh/tangan/aksesori** agar ekspresi visual novel hidup dan tidak flat.

---

## DAFTAR INVENTARIS ASET EKSPRESI (36 SPRITE)

| Karakter | ID | 5 Ekspresi Standar (Sama dengan Karakter Lama) | 1 Ekspresi Khas Naratif |
|---|---|---|---|
| **Bhumi** | `CHR-07` | `biasa`, `fokus`, `lelah`, `panik`, `senang` | `getir` *(Senyum getir menahan trauma & luka masa kecil)* |
| **Mahika** | `CHR-08` | `biasa`, `fokus`, `lelah`, `panik`, `senang` | `code_blue` *(Tatapan syok kosong relapse klinis / disosiasi)* |
| **Rendra** | `CHR-09` | `biasa`, `fokus`, `lelah`, `panik`, `senang` | `sinis` *(Smirk miring tajam manipulatif The Devil's Court)* |
| **Rasheed** | `CHR-10` | `biasa`, `fokus`, `lelah`, `panik`, `senang` | `bangga` *(Sumringah haru bersama robot AI "Rascal")* |
| **Nindya** | `CHR-11` | `biasa`, `fokus`, `lelah`, `panik`, `senang` | `tertekan` *(Alis berkerut menahan beban ekspektasi keluarga STEM)* |
| **Pia** | `CHR-12` | `biasa`, `fokus`, `lelah`, `panik`, `senang` | `malu` *(Pipi merona tersipu saat berhadapan dengan Sheva)* |

---

## MASTER PROMPT TEMPLATE

Gunakan struktur prompt ini untuk setiap kali me-generate variasi karakter di AI generator (Midjourney / Niji / Stable Diffusion / DALL-E / Gemini Image) dengan menyertakan gambar referensi asli dari `game/public/assets/char/sprites/sprite_chr_xx_[nama].webp`:

```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached a reference image of an existing original character from our anime-styled student life visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body/hand posture to match the specified emotional state below.

---

### STRICT CHARACTER CONSISTENCY RULES:
1. EXACT IDENTITY: Maintain 100% fidelity to the attached reference:
   - Same facial anatomy, jawline, eye shape, and eye color.
   - Same hairstyle, hair length, bangs, hair accessories, and hair color.
   - Same clothing, colors, collar details, and personal student identity palette.
   - Same art style: Modern anime visual novel sprite, clean crisp lineart, semi-realistic anime proportions (NOT chibi), soft warm cel-shading, subtle gradient lighting.
2. FRAMING & COMPOSITION:
   - Medium close-up / upper-body / waist-up visual novel portrait.
   - Character slightly angled at a 3/4 front view facing forward/inward.
   - Plain clean solid pure white background (seamless for alpha-channel cutout).
   - Crisp silhouette edges, no color bleed, no messy background artifacts, no text, no watermarks, no speech bubbles.

---

### TARGET EMOTION & EXPRESSION:
[MASUKKAN SPESIFIKASI EKSPRESI DI SINI]

---

### QUALITY PROMPTS:
Masterpiece anime VN sprite, authentic Japanese visual novel illustration style, 8k resolution, crisp vector-like linework, professional digital painting, studio key lighting, visual novel cutout asset, consistent character sheet standard.
Solid clean contrasting background suitable for background removal.
```

---

## 1. CHR-07 — BHUMI (Fakultas Psikologi)
*Referensi gambar:* `sprite_chr_07_bhumi.webp` (Jaket hijau sage / earth tone, kacamata tipis, buku catatan reflektif).

### 1.1 `chr_07_bhumi_biasa.webp`
```text
TARGET EMOTION & EXPRESSION:
BIASA (Neutral / Calm Reflective):
- Facial Expression: Calm, thoughtful amber eyes looking forward, gentle neutral mouth, relaxed eyebrows, radiating quiet observational intelligence.
- Upper Body & Hand Gesture: Both hands resting naturally in front, holding a small leather psychology notebook close to his chest with relaxed student posture.
```

### 1.2 `chr_07_bhumi_fokus.webp`
```text
TARGET EMOTION & EXPRESSION:
FOKUS (Deep Focus / Psychological Analysis):
- Facial Expression: Sharp penetrating gaze behind his glasses, slightly narrowed analytical eyes, firm straight lips, slight determined furrow in the brow.
- Upper Body & Hand Gesture: Right index finger gently adjusting the bridge of his glasses, left hand holding his notebook firmly, leaning forward slightly into deep study mode.
```

### 1.3 `chr_07_bhumi_lelah.webp`
```text
TARGET EMOTION & EXPRESSION:
LELAH (Mental Exhaustion / Over-adapted):
- Facial Expression: Drooping eyelids with faint fatigue shadows underneath, mouth slightly parted in a heavy weary sigh, head tilted faintly downward.
- Upper Body & Hand Gesture: Shoulders visibly slumped, one hand touching the back of his neck in physical fatigue, struggling under the weight of mental burnout.
```

### 1.4 `chr_07_bhumi_panik.webp`
```text
TARGET EMOTION & EXPRESSION:
PANIK (Panic / Sudden Traumatic Trigger):
- Facial Expression: Wide startled amber eyes, trembling dilated pupils, gasped parted lips, pale complexion reacting to sudden deadline or traumatic confrontation.
- Upper Body & Hand Gesture: Both hands clutching the front of his jacket tightly over his chest, tense hunched shoulders as if bracing against psychological pressure.
```

### 1.5 `chr_07_bhumi_senang.webp`
```text
TARGET EMOTION & EXPRESSION:
SENANG (Warm Genuine Smile / Relief):
- Facial Expression: Soft crinkling eyes filled with relief, a warm sincere gentle smile showing teeth faintly, relaxed open brow radiating comforting empathy.
- Upper Body & Hand Gesture: Right hand raised in a gentle friendly wave or touching his chest warmly, open upright posture sharing joy with a classmate.
```

### 1.6 `chr_07_bhumi_getir.webp` *(Khas Bhumi — Trauma Masa Kecil)*
```text
TARGET EMOTION & EXPRESSION:
GETIR (Bitter Resilient Smile / Masking Childhood Hurt):
- Facial Expression: Painful bitter half-smile curling on one side of his mouth, glistening wet eyes holding back unshed tears, furrowed pained eyebrows trying desperately to act "fine".
- Upper Body & Hand Gesture: Arms defensively self-hugging with knuckles turning white, head slightly tilted away as he masks his childhood bullying memories behind an adaptive smile.
```

---

## 2. CHR-08 — MAHIKA (Pendidikan Dokter)
*Referensi gambar:* `sprite_chr_08_mahika.webp` (Jas dokter muda/snelli putih, stetoskop melingkar, rambut hitam rapi, fisik rentan).

### 2.1 `chr_08_mahika_biasa.webp`
```text
TARGET EMOTION & EXPRESSION:
BIASA (Neutral / Polite Fragile Demeanor):
- Facial Expression: Soft gentle dark eyes, polite reserved neutral lips, slightly delicate pale face with an innate fragile aura.
- Upper Body & Hand Gesture: Hands neatly folded in front of her medical coat, upright but dainty hospital trainee posture.
```

### 2.2 `chr_08_mahika_fokus.webp`
```text
TARGET EMOTION & EXPRESSION:
FOKUS (Clinical Triage / Precise Medical Calculation):
- Facial Expression: Intense focused gaze, sharp clinical precision in the eyes, tightly pressed lips, resolute serious determination during patient diagnostic triage.
- Upper Body & Hand Gesture: Holding the binaural pieces of her stethoscope near her ears with steady fingers, focused posture ready to perform clinical examination.
```

### 2.3 `chr_08_mahika_lelah.webp`
```text
TARGET EMOTION & EXPRESSION:
LELAH (Post-Shift Burnout / Heavy Stamina Drain):
- Facial Expression: Heavy half-closed eyes, pale washed-out lips, slight downward droop of the head from working 36-hour clinical hospital ward rotations.
- Upper Body & Hand Gesture: One trembling hand leaning against a desk or holding her own wrist, shoulders drooping heavily from medical fatigue.
```

### 2.4 `chr_08_mahika_panik.webp`
```text
TARGET EMOTION & EXPRESSION:
PANIK (Acute Clinical Crisis / Trembling Panic):
- Facial Expression: Wide terrified eyes, rapid anxious breathing with parted lips, a tiny cold sweat droplet on her temple as a vital sign suddenly drops.
- Upper Body & Hand Gesture: Hands instinctively grabbing her medical clipboard against her chest with white knuckles, trembling upper torso bracing for medical emergency.
```

### 2.5 `chr_08_mahika_senang.webp`
```text
TARGET EMOTION & EXPRESSION:
SENANG (Bright Grateful Smile / Patient Recovery):
- Facial Expression: Radiant joyful eyes, lovely cheerful smile lighting up her pale face, soft blush of healthy color returning to her cheeks.
- Upper Body & Hand Gesture: Both hands clasped softly in front of her chest in deep heartfelt gratitude, lively posture celebrating passing the OSCE exam.
```

### 2.6 `chr_08_mahika_code_blue.webp` *(Khas Mahika — Syok Kardiogenik / Relapse Psikiatri)*
```text
TARGET EMOTION & EXPRESSION:
CODE BLUE (Dissociative Hospital Shock / Complete Mental Freeze):
- Facial Expression: Completely blank dilated unseeing pupils, hollow glassy stare, bloodless lips parted in silent respiratory distress, absolute emotional numbness.
- Upper Body & Hand Gesture: One trembling hand clutching weakly at her chest over her heart where her stethoscope hangs, shivering shoulders in a clinical panic freeze state.
```

---

## 3. CHR-09 — RENDRA (Ilmu Hukum)
*Referensi gambar:* `sprite_chr_09_rendra.webp` (Kemeja formal berdasi rapi, jas blazer maroon gelap, sorot mata tajam karismatik).

### 3.1 `chr_09_rendra_biasa.webp`
```text
TARGET EMOTION & EXPRESSION:
BIASA (Composed Diplomatic Demeanor):
- Facial Expression: Calculating dark eyes, calm relaxed closed mouth, composed diplomatic student politician expression.
- Upper Body & Hand Gesture: One hand casually tucked in his blazer pocket, relaxed upright stance radiating charisma and aristocratic control.
```

### 3.2 `chr_09_rendra_fokus.webp`
```text
TARGET EMOTION & EXPRESSION:
FOKUS (Moot Court Argumentation / Razor-Sharp Scrutiny):
- Facial Expression: Piercing predatory eyes locked onto the listener, brows drawn sharp and low, resolute commanding jawline formulating legal counter-arguments.
- Upper Body & Hand Gesture: Holding a legal dossier folder open in one hand, other index finger pointed firmly forward in rhetorical cross-examination.
```

### 3.3 `chr_09_rendra_lelah.webp`
```text
TARGET EMOTION & EXPRESSION:
LELAH (Late Night Gambling Remorse / Sinking Cynicism):
- Facial Expression: Loosened necktie, bloodshot weary eyes staring down, slight bitter grimace at the absurdity of systemic corruption.
- Upper Body & Hand Gesture: One hand pulling his tie loose at the collar, blazer hanging heavier, exhausted posture after an all-night legal betting session.
```

### 3.4 `chr_09_rendra_panik.webp`
```text
TARGET EMOTION & EXPRESSION:
PANIK (The Devil's Corner / Unraveling Scheme):
- Facial Expression: Sudden shock in his widened eyes, teeth gritted in apprehension, loss of composure when an uncounterable evidence surfaces against him.
- Upper Body & Hand Gesture: Hand clenched into a tight fist at his side, torso tensed backwards in sudden vulnerability as his tactical loophole crumbles.
```

### 3.5 `chr_09_rendra_senang.webp`
```text
TARGET EMOTION & EXPRESSION:
SENANG (Genuine Warmth / Reconnecting With Old Friend):
- Facial Expression: Rare relaxed genuine smile without cunning, warm amused eyes looking at his old schoolmate, dropping his politician mask completely.
- Upper Body & Hand Gesture: Both shoulders relaxed, holding a takeaway coffee cup casually, chuckling warmly in relief.
```

### 3.6 `chr_09_rendra_sinis.webp` *(Khas Rendra — The Devil's Court / Manipulatif)*
```text
TARGET EMOTION & EXPRESSION:
SINIS (The Devil's Smirk / Daring High-Stakes Wager):
- Facial Expression: Sharp asymmetric confident smirk curling high on one side of his lips, hooded challenging eyes radiating dangerous cunning and legal superiority.
- Upper Body & Hand Gesture: Right hand flicking or holding a playing card (or legal badge) between his fingers, chin slightly raised in daring provocation.
```

---

## 4. CHR-10 — RASHEED (Robotika & AI)
*Referensi gambar:* `sprite_chr_10_rasheed.webp` (Hoodie cyan/teal teknologi, headset melingkar di leher, sarung tangan teknisi, anjing robot "Rascal").

### 4.1 `chr_10_rasheed_biasa.webp`
```text
TARGET EMOTION & EXPRESSION:
BIASA (Quiet Introvert / Technical Contemplation):
- Facial Expression: Gentle observant blue-tinted eyes, soft shy neutral mouth, unassuming humble expression of an orphan tech genius.
- Upper Body & Hand Gesture: Hands loosely resting in the kangaroo pocket of his tech hoodie, wireless headset resting around his collarbone.
```

### 4.2 `chr_10_rasheed_fokus.webp`
```text
TARGET EMOTION & EXPRESSION:
FOKUS (Algorithm Tuning / Autonomous Drone Calibration):
- Facial Expression: Ultra-focused intense gaze, eyes reflecting faint cyan screen glare, mouth slightly clenched in deep logical flow state.
- Upper Body & Hand Gesture: Left arm raised holding a mini telemetry diagnostic tablet, right hand holding a small precision screwdriver, headset pulled over one ear.
```

### 4.3 `chr_10_rasheed_lelah.webp`
```text
TARGET EMOTION & EXPRESSION:
LELAH (System Overheat / Sleep Deprivation):
- Facial Expression: Heavy drooping eyelids, dark rings under eyes from 48-hour coding sprint, head drooping slightly to the side in drowsiness.
- Upper Body & Hand Gesture: One arm draped limply over a robotics chassis, shoulders slumped forward, headset slipping down around his neck.
```

### 4.4 `chr_10_rasheed_panik.webp`
```text
TARGET EMOTION & EXPRESSION:
PANIK (Kernel Panic / Short-Circuit Sparks):
- Facial Expression: Shocked wide eyes, panicked open mouth shouting an emergency command, eyebrows raised in distress as a motor smokes.
- Upper Body & Hand Gesture: Both hands flying up in alarm, lunging forward with unplugged emergency power cable, desperate attempt to save his robot Rascal.
```

### 4.5 `chr_10_rasheed_senang.webp`
```text
TARGET EMOTION & EXPRESSION:
SENANG (Cheerful Warm Smile / Fellowship With Friends):
- Facial Expression: Gentle joyful smile, eyes squinting happily, natural boyish charm lighting up his quiet face.
- Upper Body & Hand Gesture: Right hand giving an energetic thumbs up, relaxed happy posture enjoying a shared meal in the lab with Divan.
```

### 4.6 `chr_10_rasheed_bangga.webp` *(Khas Rasheed — Robot AI "Rascal" Berhasil Berjalan)*
```text
TARGET EMOTION & EXPRESSION:
BANGGA (Proud Creator & Companion / Emotional Triumph):
- Facial Expression: Pure beaming pride and glistening emotional joy, bright wide smile, glistening teary eyes looking at his autonomous robotic dog Rascal.
- Upper Body & Hand Gesture: Right arm lovingly holding the robotic dog Rascal (small chrome/black quadruped bot with glowing LED tail) close to his waist, left hand proudly showing the autonomous pass certificate.
```

---

## 5. CHR-11 — NINDYA (Arsitektur)
*Referensi gambar:* `sprite_chr_11_nindya.webp` (Tabung gambar blueprint di punggung, penggaris T segitiga, kemeja denim arsitek tergulung, ekspresi tegas berintegritas).

### 5.1 `chr_11_nindya_biasa.webp`
```text
TARGET EMOTION & EXPRESSION:
BIASA (Disciplined Architect / Composed Poise):
- Facial Expression: Firm steady dark eyes, disciplined neutral closed lips, strong composed jawline reflecting structural resilience.
- Upper Body & Hand Gesture: Standing tall with excellent posture, hands resting authoritatively on a drafting table or holding an architectural scale ruler.
```

### 5.2 `chr_11_nindya_fokus.webp`
```text
TARGET EMOTION & EXPRESSION:
FOKUS (Studio Charrette / Precision Drafting):
- Facial Expression: Hyper-sharp critical gaze scrutinizing site blueprints, lips pressed in intense calculation, brows pulled into determined analytical focus.
- Upper Body & Hand Gesture: Holding an architectural drafting compass or mechanical pencil poised above a drawing sheet, sleeves rolled up to the elbows.
```

### 5.3 `chr_11_nindya_lelah.webp`
```text
TARGET EMOTION & EXPRESSION:
LELAH (Charrette Sleeplessness / Macro Fatigue):
- Facial Expression: Red-rimmed heavy eyes fighting to stay awake, faint graphite/clay smudge on her cheek, chin resting tiredly in hand.
- Upper Body & Hand Gesture: One elbow propped on the desk supporting her head, fingers stained with pencil graphite, posture weighed down by all-night model assembly.
```

### 5.4 `chr_11_nindya_panik.webp`
```text
TARGET EMOTION & EXPRESSION:
PANIK (Asistensi Ditolak / Maket Roboh):
- Facial Expression: Stunned disbelieving eyes staring at damaged acrylic model, parted pale lips in sudden crisis, rigid neck and shoulders.
- Upper Body & Hand Gesture: Hands instinctively hovering over the delicate balsa wood maket as if trying to prevent structural collapse, gasping in shock.
```

### 5.5 `chr_11_nindya_senang.webp`
```text
TARGET EMOTION & EXPRESSION:
SENANG (Proud Architectural Triumph / Accepted Blueprint):
- Facial Expression: Wide triumphant radiant smile, eyes sparkling with validated self-worth, confident radiant aura of an architect who proved her doubters wrong.
- Upper Body & Hand Gesture: Standing proud with hands on her hips, shoulders squared back in victory, blueprint roll tucked confidently under one arm.
```

### 5.6 `chr_11_nindya_tertekan.webp` *(Khas Nindya — Beban Ekspektasi Keluarga Besar STEM)*
```text
TARGET EMOTION & EXPRESSION:
TERTEKAN (Prestressed Compression / Resisting High Family Pressure):
- Facial Expression: Deeply furrowed brow, fierce jaw clenched tight resisting humiliation, eyes burning with stubborn pride while holding back tears of frustration under scrutiny.
- Upper Body & Hand Gesture: Arms tightly crossed over her chest with her hands gripping her forearms firmly, rigid defensive stance refusing to bend under family comparison.
```

---

## 6. CHR-12 — PIA (Kimia Murni)
*Referensi gambar:* `sprite_chr_12_pia.webp` (Jas laboratorium putih dengan noda reagen warna-warni, kacamata goggle di kepala, rambut kuncir oranye-merah muda ceria, tabung erlenmeyer).

### 6.1 `chr_12_pia_biasa.webp`
```text
TARGET EMOTION & EXPRESSION:
BIASA (Playful Curious Chemist / Casual Energy):
- Facial Expression: Bright lively violet eyes, playful curious lips with a faint upward curve, energetic student presence.
- Upper Body & Hand Gesture: Bouncy posture, one hand lightly resting on a glass beaker or lab notebook, safety goggles pushed up on her bangs.
```

### 6.2 `chr_12_pia_fokus.webp`
```text
TARGET EMOTION & EXPRESSION:
FOKUS (Titration Precision / Chemical Reaction Observation):
- Facial Expression: Eyes narrowed in razor-sharp focus watching a single droplet fall from a burette, tip of tongue poking out slightly in cute deep concentration.
- Upper Body & Hand Gesture: Holding a burette stopcock delicately with both hands, steady fingers maintaining precise droplet control without shaking.
```

### 6.3 `chr_12_pia_lelah.webp`
```text
TARGET EMOTION & EXPRESSION:
LELAH (Endothermic Energy Drain / Post-Lab Crash):
- Facial Expression: Half-drooped sleepy eyes, pouting tired lips, face drained of her usual hyperactive bounce after cleaning 50 test tubes.
- Upper Body & Hand Gesture: Leaning her chin onto both folded hands on the lab bench, shoulders melting in complete physical exhaustion.
```

### 6.4 `chr_12_pia_panik.webp`
```text
TARGET EMOTION & EXPRESSION:
PANIK (Runaway Exothermic Reaction / Lab Spill Hazard):
- Facial Expression: Comically panicked wide disc eyes, gaping mouth screaming in surprise, eyebrows arched high as bubbles froth over a flask.
- Upper Body & Hand Gesture: Jumping slightly backwards with hands waving wildly in frantic flailing motion, goggle slipping down over her forehead.
```

### 6.5 `chr_12_pia_senang.webp`
```text
TARGET EMOTION & EXPRESSION:
SENANG (Pure Sparkling Euphoria / Colorful Catalyst Success):
- Facial Expression: Ultra-cheerful sparkling eyes, huge radiant open-mouthed grin, rosy cheeks glowing with pure childlike scientific joy.
- Upper Body & Hand Gesture: Both hands raised high in cheerful celebration, holding up a flask filled with glowing pink-purple reaction fluid proudly.
```

### 6.6 `chr_12_pia_malu.webp` *(Khas Pia — Tersipu Malu Didekati Sheva)*
```text
TARGET EMOTION & EXPRESSION:
MALU (Cute Tsundere Blush / Flustered In Front of Sheva):
- Facial Expression: Cheeks and ears flushed bright pink/red, eyes darting sideways trying to avoid direct eye contact, mouth twisting into a flustered pout.
- Upper Body & Hand Gesture: Both hands coming up to press against her hot blushing cheeks, head ducked shyly between her shoulders in adorable embarrassment.
```

---

## 7. CARA PENERAPAN KE DALAM GAME

1. **Unduh Hasil Gambar AI**: Hapus latar belakang putih menjadi transparan (format `.png` atau `.webp`).
2. **Simpan Langsung ke Folder Aset**: Letakkan file di:
   `d:\JadwalIn\game\public\assets\char\expressions\`
3. **Konfirmasi Timpa File**: Timpa (overwrite) file placeholder yang sudah ada. Game akan **langsung otomatis menampilkan gambar baru** di dalam Visual Novel dan Galeri Karakter tanpa perlu kompilasi ulang kode!
