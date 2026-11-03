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

## SISTEM PROMPT ANTI-DRIFT & MASTER TEMPLATE

> [!IMPORTANT]
> **Penyebab Karakter Berbeda (Drift) pada AI Generator:**
> Ketika kita hanya memberikan instruksi emosi abstrak (seperti "The Devil's Court" atau "Politikus Kampus"), AI akan berhalusinasi dan merombak total wajah, gaya rambut, dan warna pakaian.
> **Solusi Pasti:** Setiap prompt di bawah ini sekarang **Wajib Mengunci Ciri Visual Fisik (Character Visual Anchors)** yang sama persis 100% dengan sprite referensi di `game/public/assets/char/sprites/`.
> 
> **Cara Pakai di Berbagai AI:**
> - **ChatGPT (DALL-E 3) / Gemini / Claude:** Lampirkan (attach) gambar sprite referensi resmi, lalu copy-paste seluruh blok prompt di bawah.
> - **Midjourney / Niji v6:** Unggah gambar referensi, dapatkan URL gambarnya, lalu gunakan:
>   `/imagine prompt: [URL_GAMBAR] [PROMPT_LENGKAP_DI_BAWAH] --cref [URL_GAMBAR] --cw 80 --v 6.1`
> - **Fooocus / Stable Diffusion:** Masukkan gambar ke tab *Image Prompt* (ControlNet / IP-Adapter Image Prompt), lalu masukkan teks prompt di bawah.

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
*File Referensi Wajib (Wajib di-attach):* `game/public/assets/char/sprites/sprite_chr_09_rendra.webp`

### Ciri Visual Tetap (Character Visual Anchors — JANGAN DIUBAH):
- **Identitas**: Mahasiswa hukum Indonesia usia 21 tahun, tampan, tajam, karismatik, aura politisi muda cerdas dan lihai.
- **Rambut**: Gaya rambut undercut hitam pekat (*jet-black*) bertekstur dan sedikit acak-acakan di bagian atas (*tousled messy bangs*), poni terbelah alami dengan beberapa helai jatuh di dahi, samping dan belakang dipotong rapi (*tapered fade*).
- **Wajah & Mata**: Bentuk mata tajam seperti rubah (*sharp fox-like/almond eyes*), **warna iris mata kuning keemasan / amber terang (*golden-amber eyes*)**, alis gelap menukik tegas, garis rahang maskulin bersih (*clean sharp jawline*), kulit sawo matang terang bersih.
- **Pakaian**: Jas blazer formal abu-abu arang gelap (*charcoal grey / slate-black blazer*) dengan kerah notch dan saku dada; kemeja putih berkerah dengan kancing atas terbuka (*unbuttoned open collar*); dasi merah marun gelap / crimson red yang simpulnya sedikit dilonggarkan (*slightly loosened red tie*).
- **Aksesori & Benda Khas**: Cincin perak tipis di jari manis kanan; tangan kanan memegang pulpen mewah hitam-emas (*gold fountain pen*); tangan/lengan kiri mendekap buku tebal hukum bersampul hitam (*black legal book*) dengan pita pembatas merah (*red ribbon bookmark*) yang menjuntai.

---

### 3.1 `chr_09_rendra_biasa.webp`
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Rendra") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture. Do NOT change his facial anatomy, hairstyle, hair color, eye color, or outfit.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 21-year-old Indonesian male law student, sharp handsome anime visual novel protagonist style.
- Hair: Tousled messy jet-black textured undercut hairstyle, spiky voluminous bangs parted naturally over forehead, clean tapered sides.
- Eyes & Face: Sharp fox-like almond eyes with vivid golden-amber irises, sharp dark angled eyebrows, clean defined masculine jawline, light natural skin tone.
- Clothing: Tailored charcoal grey suit blazer jacket with notched lapels and chest pocket; crisp white collared dress shirt with open unbuttoned top collar; deep crimson-red necktie with a slightly loosened knot.
- Props & Accessories: Thin silver band ring on right ring finger; holding a luxury black-and-gold fountain pen in right hand; holding a thick black hardcover legal book with red ribbon bookmark in left arm.

---

### TARGET EMOTION & EXPRESSION:
BIASA (Calm Composed Smirk / Intellectual Poise):
- Facial Expression: Calm confident smirk showing top teeth faintly, sharp golden-amber eyes gazing forward with quiet legal cunning, relaxed composed brows.
- Upper Body & Hand Gesture: Upright confident posture, left arm cradling the black legal book against his ribs, right hand holding the fountain pen relaxed near his chest.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), blond hair, brown hair, brown eyes, blue eyes, red jacket, maroon blazer, navy blue suit, combed sleek side-part, round face, facial hair, beard, mustache, change of clothes, change of hairstyle, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

### 3.2 `chr_09_rendra_fokus.webp`
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Rendra") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture to match the focused debate state. Do NOT change his facial anatomy, hairstyle, hair color, eye color, or outfit.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 21-year-old Indonesian male law student, sharp handsome anime visual novel protagonist style.
- Hair: Tousled messy jet-black textured undercut hairstyle, spiky voluminous bangs parted naturally over forehead, clean tapered sides.
- Eyes & Face: Sharp fox-like almond eyes with vivid golden-amber irises, sharp dark angled eyebrows, clean defined masculine jawline, light natural skin tone.
- Clothing: Tailored charcoal grey suit blazer jacket with notched lapels and chest pocket; crisp white collared dress shirt with open unbuttoned top collar; deep crimson-red necktie with a slightly loosened knot.
- Props & Accessories: Thin silver band ring on right ring finger; holding a luxury black-and-gold fountain pen in right hand; holding a thick black hardcover legal book with red ribbon bookmark in left arm.

---

### TARGET EMOTION & EXPRESSION:
FOKUS (Razor-Sharp Moot Court Scrutiny / Cross-Examination):
- Facial Expression: Piercing predatory gaze with narrowed golden-amber eyes locked onto the listener, eyebrows drawn down sharp in intense scrutiny, firm resolute closed mouth radiating courtroom dominance.
- Upper Body & Hand Gesture: Leaning forward slightly with commanding rhetorical presence, right hand pointing the gold fountain pen forward like an accusatory argument, left arm gripping the black legal book firmly against his torso.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), blond hair, brown hair, brown eyes, blue eyes, red jacket, maroon blazer, navy blue suit, combed sleek side-part, round face, facial hair, beard, mustache, change of clothes, change of hairstyle, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

### 3.3 `chr_09_rendra_lelah.webp`
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Rendra") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture to match the exhausted state. Do NOT change his facial anatomy, hairstyle, hair color, eye color, or outfit.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 21-year-old Indonesian male law student, sharp handsome anime visual novel protagonist style.
- Hair: Tousled messy jet-black textured undercut hairstyle, spiky voluminous bangs parted naturally over forehead, clean tapered sides.
- Eyes & Face: Sharp fox-like almond eyes with vivid golden-amber irises, sharp dark angled eyebrows, clean defined masculine jawline, light natural skin tone.
- Clothing: Tailored charcoal grey suit blazer jacket with notched lapels and chest pocket; crisp white collared dress shirt with open unbuttoned top collar; deep crimson-red necktie with a slightly loosened knot.
- Props & Accessories: Thin silver band ring on right ring finger; holding a luxury black-and-gold fountain pen in right hand; holding a thick black hardcover legal book with red ribbon bookmark in left arm.

---

### TARGET EMOTION & EXPRESSION:
LELAH (Late Night Legal Burnout / Loosened Tie Exhaustion):
- Facial Expression: Drooping weary golden-amber eyes with faint exhaustion shadows underneath, a slight bitter tired downward curve of the lips, head tilted faintly downward in a heavy sigh.
- Upper Body & Hand Gesture: Right hand pulling down slightly on the knot of his crimson necktie at his collar, left arm letting the black legal book hang lower near his waist, noticeably slumped weary shoulders.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), blond hair, brown hair, brown eyes, blue eyes, red jacket, maroon blazer, navy blue suit, combed sleek side-part, round face, facial hair, beard, mustache, change of clothes, change of hairstyle, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

### 3.4 `chr_09_rendra_panik.webp`
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Rendra") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture to match the panicked state. Do NOT change his facial anatomy, hairstyle, hair color, eye color, or outfit.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 21-year-old Indonesian male law student, sharp handsome anime visual novel protagonist style.
- Hair: Tousled messy jet-black textured undercut hairstyle, spiky voluminous bangs parted naturally over forehead, clean tapered sides.
- Eyes & Face: Sharp fox-like almond eyes with vivid golden-amber irises, sharp dark angled eyebrows, clean defined masculine jawline, light natural skin tone.
- Clothing: Tailored charcoal grey suit blazer jacket with notched lapels and chest pocket; crisp white collared dress shirt with open unbuttoned top collar; deep crimson-red necktie with a slightly loosened knot.
- Props & Accessories: Thin silver band ring on right ring finger; holding a luxury black-and-gold fountain pen in right hand; holding a thick black hardcover legal book with red ribbon bookmark in left arm.

---

### TARGET EMOTION & EXPRESSION:
PANIK (Loophole Exposed / Sudden Loss of Composure):
- Facial Expression: Startled widened golden-amber eyes with trembling pupils, eyebrows arched in sudden shock, mouth slightly parted with gritted teeth, tiny cold sweat droplet on his temple as his loophole crumbles.
- Upper Body & Hand Gesture: Upper torso flinching back slightly in sudden vulnerability, right hand clutching the gold fountain pen defensively in mid-air, clutching the black legal book tightly against his chest with white knuckles.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), blond hair, brown hair, brown eyes, blue eyes, red jacket, maroon blazer, navy blue suit, combed sleek side-part, round face, facial hair, beard, mustache, change of clothes, change of hairstyle, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

### 3.5 `chr_09_rendra_senang.webp`
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Rendra") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture to match the happy relaxed state. Do NOT change his facial anatomy, hairstyle, hair color, eye color, or outfit.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 21-year-old Indonesian male law student, sharp handsome anime visual novel protagonist style.
- Hair: Tousled messy jet-black textured undercut hairstyle, spiky voluminous bangs parted naturally over forehead, clean tapered sides.
- Eyes & Face: Sharp fox-like almond eyes with vivid golden-amber irises, sharp dark angled eyebrows, clean defined masculine jawline, light natural skin tone.
- Clothing: Tailored charcoal grey suit blazer jacket with notched lapels and chest pocket; crisp white collared dress shirt with open unbuttoned top collar; deep crimson-red necktie with a slightly loosened knot.
- Props & Accessories: Thin silver band ring on right ring finger; holding a luxury black-and-gold fountain pen in right hand; holding a thick black hardcover legal book with red ribbon bookmark in left arm.

---

### TARGET EMOTION & EXPRESSION:
SENANG (Genuine Warm Smile / Dropping The Politician Mask):
- Facial Expression: Rare genuine warm smile showing teeth naturally without cunning or superiority, softened crinkling golden-amber eyes, relaxed open friendly eyebrows, laughing warmly with an old friend.
- Upper Body & Hand Gesture: Relaxed open shoulders, right hand lowering the fountain pen casually by his side, left arm holding the legal book loosely against his waist in complete casual relief.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), blond hair, brown hair, brown eyes, blue eyes, red jacket, maroon blazer, navy blue suit, combed sleek side-part, round face, facial hair, beard, mustache, change of clothes, change of hairstyle, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

### 3.6 `chr_09_rendra_sinis.webp` *(Khas Rendra — The Devil's Smirk)*
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Rendra") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture to match the cunning smirk. Do NOT change his facial anatomy, hairstyle, hair color, eye color, or outfit.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 21-year-old Indonesian male law student, sharp handsome anime visual novel protagonist style.
- Hair: Tousled messy jet-black textured undercut hairstyle, spiky voluminous bangs parted naturally over forehead, clean tapered sides.
- Eyes & Face: Sharp fox-like almond eyes with vivid golden-amber irises, sharp dark angled eyebrows, clean defined masculine jawline, light natural skin tone.
- Clothing: Tailored charcoal grey suit blazer jacket with notched lapels and chest pocket; crisp white collared dress shirt with open unbuttoned top collar; deep crimson-red necktie with a slightly loosened knot.
- Props & Accessories: Thin silver band ring on right ring finger; holding a luxury black-and-gold fountain pen in right hand; holding a thick black hardcover legal book with red ribbon bookmark in left arm.

---

### TARGET EMOTION & EXPRESSION:
SINIS (The Devil's Smirk / Daring High-Stakes Wager):
- Facial Expression: Exaggerated sharp asymmetric smirk curling high on one side of his mouth, hooded challenging golden-amber eyes radiating dangerous cunning and legal superiority, chin slightly raised in cocky defiance ("Try me if you dare").
- Upper Body & Hand Gesture: Right hand twirling the luxury black-and-gold fountain pen skillfully between his fingers with the silver ring glinting, standing tall and dominant with the black legal book tucked securely under his left arm.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), blond hair, brown hair, brown eyes, blue eyes, red jacket, maroon blazer, navy blue suit, combed sleek side-part, round face, facial hair, beard, mustache, change of clothes, change of hairstyle, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

## 4. CHR-10 — RASHEED (Robotika & AI)
*File Referensi Wajib (Wajib di-attach):* `game/public/assets/char/sprites/sprite_chr_10_rasheed.webp`

### Ciri Visual Tetap (Character Visual Anchors — JANGAN DIUBAH):
- **Identitas**: Mahasiswa robotika & AI Indonesia usia 20 tahun, jenius teknologi yatim piatu, pendiam, rendah hati, pemalu, berhati hangat.
- **Rambut**: Rambut hitam bertekstur agak berantakan dan tebal mengembang (*fluffy messy shaggy black hair*), poni menutupi dahi menyentuh alis.
- **Wajah & Kacamata**: **Kacamata bingkai kawat persegi tipis hitam (*thin rectangular black wireframe glasses*)**, **mata cokelat gelap hangat (*warm dark brown eyes*)**, senyum lembut pemalu, kulit sawo matang hangat (*warm tan Indonesian skin tone*).
- **Pakaian**: Jaket hoodie abu-abu arang / abu-abu heather tebal yang nyaman (*dark charcoal grey pullover hoodie*) dengan tali tudung menjuntai (*drawstrings*); kaos oblong hitam berkerah bulat terlihat di bagian leher; **tali lanyard hitam melingkar di leher menggantung kartu ID mahasiswa putih di dada (*student ID badge lanyard*)**; **jam tangan pintar digital hitam berlayar kotak di pergelangan tangan kiri (*black digital smartwatch*)**; kedua tangan telanjang tanpa sarung tangan (*bare hands*).
- **Robot Anjing Pendamping ("Rascal")**: Didekap di kedua lengan/dadanya, robot anjing mekanik berkaki empat (*quadruped robotic dog*) berbahan logam baja abu-abu dan engsel perunggu, kepala robot kotak dengan dua mata sensor kamera bulat, telinga plat logam kecil, kabel-kabel servo terlihat rapi di sambungan sendi.

---

### 4.1 `chr_10_rasheed_biasa.webp`
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Rasheed") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture. Do NOT change his facial anatomy, glasses, hairstyle, skin tone, hoodie, or robot companion.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 20-year-old Indonesian male robotics student, gentle intelligent introvert anime aesthetic.
- Skin & Hair: Warm tan Indonesian skin tone; messy fluffy shaggy black hair with bangs grazing eyebrows.
- Eyes & Glasses: Rectangular thin black wireframe eyeglasses; warm observant dark brown eyes, modest kind expression.
- Clothing: Dark charcoal grey oversized pullover hoodie with drawstrings; black t-shirt collar visible; thin black lanyard around neck with white student ID badge on chest; black square digital smartwatch on left wrist. Bare hands (no gloves).
- Robot Dog Prop ("Rascal"): Articulated mechanical quadruped robot dog made of brushed steel grey and bronze joints, boxy robot head with circular camera sensor eyes and small metal ears, held across his arms.

---

### TARGET EMOTION & EXPRESSION:
BIASA (Quiet Gentle Introvert / Thoughtful Contemplation):
- Facial Expression: Gentle subtle soft smile, warm dark brown eyes behind rectangular glasses looking forward with quiet intellect, relaxed natural eyebrows.
- Upper Body & Hand Gesture: Both hands gently cradling his robotic dog Rascal securely across his chest, comfortable modest student posture.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), cyan hoodie, teal clothing, headphones around neck, fingerless gloves, pale white skin, blond hair, blue eyes, missing glasses, round glasses, missing robot dog, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

### 4.2 `chr_10_rasheed_fokus.webp`
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Rasheed") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture to match the deep coding flow state. Do NOT change his facial anatomy, glasses, hairstyle, skin tone, hoodie, or robot companion.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 20-year-old Indonesian male robotics student, gentle intelligent introvert anime aesthetic.
- Skin & Hair: Warm tan Indonesian skin tone; messy fluffy shaggy black hair with bangs grazing eyebrows.
- Eyes & Glasses: Rectangular thin black wireframe eyeglasses; warm observant dark brown eyes, modest kind expression.
- Clothing: Dark charcoal grey oversized pullover hoodie with drawstrings; black t-shirt collar visible; thin black lanyard around neck with white student ID badge on chest; black square digital smartwatch on left wrist. Bare hands (no gloves).
- Robot Dog Prop ("Rascal"): Articulated mechanical quadruped robot dog made of brushed steel grey and bronze joints, boxy robot head with circular camera sensor eyes and small metal ears, held across his arms.

---

### TARGET EMOTION & EXPRESSION:
FOKUS (Algorithmic Precision / Deep Coding Flow State):
- Facial Expression: Sharp intense analytical gaze behind rectangular glasses, eyes narrowed in deep logical flow reflecting faint cyan monitor glow, lips firmly pressed together in concentration.
- Upper Body & Hand Gesture: Right index finger gently pushing up or adjusting the bridge/frame of his rectangular glasses (or holding a precision mini screwdriver), left arm supporting robotic dog Rascal securely, leaning forward in algorithmic focus.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), cyan hoodie, teal clothing, headphones around neck, fingerless gloves, pale white skin, blond hair, blue eyes, missing glasses, round glasses, missing robot dog, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

### 4.3 `chr_10_rasheed_lelah.webp`
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Rasheed") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture to match the exhausted state. Do NOT change his facial anatomy, glasses, hairstyle, skin tone, hoodie, or robot companion.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 20-year-old Indonesian male robotics student, gentle intelligent introvert anime aesthetic.
- Skin & Hair: Warm tan Indonesian skin tone; messy fluffy shaggy black hair with bangs grazing eyebrows.
- Eyes & Glasses: Rectangular thin black wireframe eyeglasses; warm observant dark brown eyes, modest kind expression.
- Clothing: Dark charcoal grey oversized pullover hoodie with drawstrings; black t-shirt collar visible; thin black lanyard around neck with white student ID badge on chest; black square digital smartwatch on left wrist. Bare hands (no gloves).
- Robot Dog Prop ("Rascal"): Articulated mechanical quadruped robot dog made of brushed steel grey and bronze joints, boxy robot head with circular camera sensor eyes and small metal ears, held across his arms.

---

### TARGET EMOTION & EXPRESSION:
LELAH (48-Hour Hackathon Crash / System Overheat):
- Facial Expression: Heavy half-closed drooping eyelids behind glasses with faint dark fatigue rings, mouth slightly open in a weary quiet sigh, head tilting tiredly sideways in drowsiness.
- Upper Body & Hand Gesture: Shoulders visibly slumping forward, resting his chin lightly near the metal head of robotic dog Rascal, exhausted after an all-night hardware debugging marathon.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), cyan hoodie, teal clothing, headphones around neck, fingerless gloves, pale white skin, blond hair, blue eyes, missing glasses, round glasses, missing robot dog, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

### 4.4 `chr_10_rasheed_panik.webp`
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Rasheed") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture to match the panicked state. Do NOT change his facial anatomy, glasses, hairstyle, skin tone, hoodie, or robot companion.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 20-year-old Indonesian male robotics student, gentle intelligent introvert anime aesthetic.
- Skin & Hair: Warm tan Indonesian skin tone; messy fluffy shaggy black hair with bangs grazing eyebrows.
- Eyes & Glasses: Rectangular thin black wireframe eyeglasses; warm observant dark brown eyes, modest kind expression.
- Clothing: Dark charcoal grey oversized pullover hoodie with drawstrings; black t-shirt collar visible; thin black lanyard around neck with white student ID badge on chest; black square digital smartwatch on left wrist. Bare hands (no gloves).
- Robot Dog Prop ("Rascal"): Articulated mechanical quadruped robot dog made of brushed steel grey and bronze joints, boxy robot head with circular camera sensor eyes and small metal ears, held across his arms.

---

### TARGET EMOTION & EXPRESSION:
PANIK (Short-Circuit Hazard / Kernel Panic):
- Facial Expression: Wide shocked eyes behind rectangular glasses, pupils contracted in alarm, mouth open in a panicked gasp, eyebrows arched high in sudden technical distress.
- Upper Body & Hand Gesture: Leaning backwards in sudden panic, hands instinctively shielding robotic dog Rascal defensively as if protecting him from smoking circuits or battery short.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), cyan hoodie, teal clothing, headphones around neck, fingerless gloves, pale white skin, blond hair, blue eyes, missing glasses, round glasses, missing robot dog, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

### 4.5 `chr_10_rasheed_senang.webp`
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Rasheed") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture to match the joyful state. Do NOT change his facial anatomy, glasses, hairstyle, skin tone, hoodie, or robot companion.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 20-year-old Indonesian male robotics student, gentle intelligent introvert anime aesthetic.
- Skin & Hair: Warm tan Indonesian skin tone; messy fluffy shaggy black hair with bangs grazing eyebrows.
- Eyes & Glasses: Rectangular thin black wireframe eyeglasses; warm observant dark brown eyes, modest kind expression.
- Clothing: Dark charcoal grey oversized pullover hoodie with drawstrings; black t-shirt collar visible; thin black lanyard around neck with white student ID badge on chest; black square digital smartwatch on left wrist. Bare hands (no gloves).
- Robot Dog Prop ("Rascal"): Articulated mechanical quadruped robot dog made of brushed steel grey and bronze joints, boxy robot head with circular camera sensor eyes and small metal ears, held across his arms.

---

### TARGET EMOTION & EXPRESSION:
SENANG (Warm Boyish Grin / Wholesome Fellowship):
- Facial Expression: Bright cheerful smile lighting up his warm tan face, eyes squinting happily in kindness behind his glasses, natural shy boyish charm radiating warmth.
- Upper Body & Hand Gesture: Right hand giving an energetic cheerful thumbs up, left arm supporting robotic dog Rascal comfortably, upright lively student posture.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), cyan hoodie, teal clothing, headphones around neck, fingerless gloves, pale white skin, blond hair, blue eyes, missing glasses, round glasses, missing robot dog, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

### 4.6 `chr_10_rasheed_bangga.webp` *(Khas Rasheed — Robot AI "Rascal" Autonomous)*
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Rasheed") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture to match the emotional proud state. Do NOT change his facial anatomy, glasses, hairstyle, skin tone, hoodie, or robot companion.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 20-year-old Indonesian male robotics student, gentle intelligent introvert anime aesthetic.
- Skin & Hair: Warm tan Indonesian skin tone; messy fluffy shaggy black hair with bangs grazing eyebrows.
- Eyes & Glasses: Rectangular thin black wireframe eyeglasses; warm observant dark brown eyes, modest kind expression.
- Clothing: Dark charcoal grey oversized pullover hoodie with drawstrings; black t-shirt collar visible; thin black lanyard around neck with white student ID badge on chest; black square digital smartwatch on left wrist. Bare hands (no gloves).
- Robot Dog Prop ("Rascal"): Articulated mechanical quadruped robot dog made of brushed steel grey and bronze joints, boxy robot head with circular camera sensor eyes and small metal ears, held across his arms.

---

### TARGET EMOTION & EXPRESSION:
BANGGA (Proud Creator & Companion / Emotional Triumph):
- Facial Expression: Pure beaming pride and glistening emotional happiness, wide radiant joyful smile, glistening teary eyes looking down affectionately at his robot dog Rascal, soft healthy blush of validation.
- Upper Body & Hand Gesture: Hugging robotic dog Rascal tightly and lovingly against his chest with both hands as Rascal looks up with glowing camera eyes, absolute triumph of an orphan creator whose first real friend works.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), cyan hoodie, teal clothing, headphones around neck, fingerless gloves, pale white skin, blond hair, blue eyes, missing glasses, round glasses, missing robot dog, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

## 5. CHR-11 — NINDYA (Arsitektur)
*File Referensi Wajib (Wajib di-attach):* `game/public/assets/char/sprites/sprite_chr_11_nindya.webp`

### Ciri Visual Tetap (Character Visual Anchors — JANGAN DIUBAH):
- **Identitas**: Mahasiswi arsitektur Indonesia usia 21 tahun, berintegritas tinggi, disiplin, berpendirian teguh, tegap, cantik berkarakter kuat.
- **Warna Kulit**: **Kulit sawo matang eksotis eksklusif / keemasan berkilau (*warm golden-tan / caramel sun-kissed Indonesian skin tone*)**.
- **Rambut**: Rambut hitam kecokelatan gelap yang disanggul ke atas rapi (*sleek high top bun / chignon*), **ditusuk horizontal dengan dua pensil kayu gambar (*two wooden drawing pencils with pink erasers*) seperti tusuk konde**; poni panjang membingkai kedua sisi wajah secara simetris menjuntai melewati pipi (*long face-framing side bangs*).
- **Wajah & Mata**: **Mata tajam warna kuning keemasan / amber-madu (*sharp amber-gold / honey-hazel eyes*)** dengan garis eyeliner hitam bersayap (*winged eyeliner*), alis tegas berwibawa, rahang tegas proporsional.
- **Pakaian**: Kemeja kerja putih krem berkerah dengan lengan digulung rapi hingga siku (*cream button-down shirt with rolled-up sleeves*); **rompi lapangan / safari berkantong banyak warna khaki pasir (*sand-khaki utility vest*)** dengan ritsleting depan, saku dada dan saku pinggang; **dua buah pulpen teknis (hitam dan perak) terselip di saku dada kiri**.
- **Aksesori & Benda Khas**:
  - **Tabung gambar cetak biru arsitektur hitam berulir (*large black cylindrical drafting tube*)** disandang melintang di punggungnya dengan tali selempang hitam dari bahu kiri ke pinggang kanan.
  - **Sarung tangan kerja tanpa jari warna hitam/abu-abu gelap (*black fingerless utility glove*) HANYA pada tangan KIRI** (tangan kanan telanjang).
  - Tangan kiri bersarung tangan memegang **penggaris segitiga skala arsitek tiga sisi (*architect's triangular scale ruler*)** warna putih dengan garis skala berwarna warni (merah, biru, hijau, kuning).

---

### 5.1 `chr_11_nindya_biasa.webp`
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Nindya") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture. Do NOT change her facial anatomy, hairstyle, pencils in bun, tan skin tone, vest, drafting tube, or scale ruler.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 21-year-old Indonesian female architecture student, disciplined dignified anime visual novel aesthetic.
- Skin & Hair: Warm golden-tan / caramel sun-kissed skin tone; dark hair in a sleek high top bun pinned horizontally with two wooden drawing pencils; long face-framing side bangs.
- Eyes & Face: Sharp amber-gold eyes with winged black eyeliner, strong dignified eyebrows, composed confident jawline.
- Clothing: Cream collared shirt with rolled-up sleeves; sand-khaki utility safari vest with pockets and two pens in left chest pocket.
- Props & Accessories: Large black ribbed cylindrical drafting tube with strap across chest; black fingerless glove on LEFT hand only (right hand bare); holding a white triangular architect scale ruler.

---

### TARGET EMOTION & EXPRESSION:
BIASA (Disciplined Architect Composure / Confident Poise):
- Facial Expression: Calm confident composed gaze, sharp amber-gold eyes looking forward with resolute integrity, subtle firm closed mouth.
- Upper Body & Hand Gesture: Arms crossed authoritatively across her chest with left gloved hand holding the triangular scale ruler upright, right arm folded underneath, shoulders squared back in dignified stance.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), blue denim shirt, ponytail, straight bangs over forehead, pale white skin, blue eyes, brown eyes, missing pencils in hair bun, missing drafting tube, missing scale ruler, full gloves, bare hands on both sides, weak demeanor, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

### 5.2 `chr_11_nindya_fokus.webp`
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Nindya") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture to match the studio drafting focus. Do NOT change her facial anatomy, hairstyle, pencils in bun, tan skin tone, vest, drafting tube, or scale ruler.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 21-year-old Indonesian female architecture student, disciplined dignified anime visual novel aesthetic.
- Skin & Hair: Warm golden-tan / caramel sun-kissed skin tone; dark hair in a sleek high top bun pinned horizontally with two wooden drawing pencils; long face-framing side bangs.
- Eyes & Face: Sharp amber-gold eyes with winged black eyeliner, strong dignified eyebrows, composed confident jawline.
- Clothing: Cream collared shirt with rolled-up sleeves; sand-khaki utility safari vest with pockets and two pens in left chest pocket.
- Props & Accessories: Large black ribbed cylindrical drafting tube with strap across chest; black fingerless glove on LEFT hand only (right hand bare); holding a white triangular architect scale ruler.

---

### TARGET EMOTION & EXPRESSION:
FOKUS (Studio Charrette / Precision Blueprint Calculation):
- Facial Expression: Hyper-focused piercing gaze locked onto architectural site plans, lips pressed together in intense calculation, determined serious knit in her sharp eyebrows.
- Upper Body & Hand Gesture: Uncrossing arms, right bare hand pulling one of the wooden pencils from her hair bun or poised to draft, left gloved hand holding the triangular scale ruler flat, leaning forward with sharp architectural intensity.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), blue denim shirt, ponytail, straight bangs over forehead, pale white skin, blue eyes, brown eyes, missing pencils in hair bun, missing drafting tube, missing scale ruler, full gloves, bare hands on both sides, weak demeanor, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

### 5.3 `chr_11_nindya_lelah.webp`
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Nindya") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture to match the exhausted state. Do NOT change her facial anatomy, hairstyle, pencils in bun, tan skin tone, vest, drafting tube, or scale ruler.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 21-year-old Indonesian female architecture student, disciplined dignified anime visual novel aesthetic.
- Skin & Hair: Warm golden-tan / caramel sun-kissed skin tone; dark hair in a sleek high top bun pinned horizontally with two wooden drawing pencils; long face-framing side bangs.
- Eyes & Face: Sharp amber-gold eyes with winged black eyeliner, strong dignified eyebrows, composed confident jawline.
- Clothing: Cream collared shirt with rolled-up sleeves; sand-khaki utility safari vest with pockets and two pens in left chest pocket.
- Props & Accessories: Large black ribbed cylindrical drafting tube with strap across chest; black fingerless glove on LEFT hand only (right hand bare); holding a white triangular architect scale ruler.

---

### TARGET EMOTION & EXPRESSION:
LELAH (Charrette Sleeplessness / Heavy Graphite Dust):
- Facial Expression: Heavy drooping eyelids fighting sleep, faint grey graphite smudge on her tan cheek, slightly parted weary lips, tired downward tilt of the chin in fatigue.
- Upper Body & Hand Gesture: Right hand resting tiredly against the diagonal strap of her black drafting tube, shoulders visibly drooping after a 72-hour studio balsa model assembly sprint.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), blue denim shirt, ponytail, straight bangs over forehead, pale white skin, blue eyes, brown eyes, missing pencils in hair bun, missing drafting tube, missing scale ruler, full gloves, bare hands on both sides, weak demeanor, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

### 5.4 `chr_11_nindya_panik.webp`
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Nindya") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture to match the panicked state. Do NOT change her facial anatomy, hairstyle, pencils in bun, tan skin tone, vest, drafting tube, or scale ruler.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 21-year-old Indonesian female architecture student, disciplined dignified anime visual novel aesthetic.
- Skin & Hair: Warm golden-tan / caramel sun-kissed skin tone; dark hair in a sleek high top bun pinned horizontally with two wooden drawing pencils; long face-framing side bangs.
- Eyes & Face: Sharp amber-gold eyes with winged black eyeliner, strong dignified eyebrows, composed confident jawline.
- Clothing: Cream collared shirt with rolled-up sleeves; sand-khaki utility safari vest with pockets and two pens in left chest pocket.
- Props & Accessories: Large black ribbed cylindrical drafting tube with strap across chest; black fingerless glove on LEFT hand only (right hand bare); holding a white triangular architect scale ruler.

---

### TARGET EMOTION & EXPRESSION:
PANIK (Structural Collapse / Asistensi Crisis):
- Facial Expression: Wide startled amber-gold eyes, pupils dilated in disbelief, gasping parted lips, sudden shock tension across her face as a balsa model cracks.
- Upper Body & Hand Gesture: Arms tensing in alarm, hands instinctively reaching forward protectively as if trying to shield a delicate architectural maket from falling apart.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), blue denim shirt, ponytail, straight bangs over forehead, pale white skin, blue eyes, brown eyes, missing pencils in hair bun, missing drafting tube, missing scale ruler, full gloves, bare hands on both sides, weak demeanor, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

### 5.5 `chr_11_nindya_senang.webp`
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Nindya") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture to match the proud triumphant state. Do NOT change her facial anatomy, hairstyle, pencils in bun, tan skin tone, vest, drafting tube, or scale ruler.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 21-year-old Indonesian female architecture student, disciplined dignified anime visual novel aesthetic.
- Skin & Hair: Warm golden-tan / caramel sun-kissed skin tone; dark hair in a sleek high top bun pinned horizontally with two wooden drawing pencils; long face-framing side bangs.
- Eyes & Face: Sharp amber-gold eyes with winged black eyeliner, strong dignified eyebrows, composed confident jawline.
- Clothing: Cream collared shirt with rolled-up sleeves; sand-khaki utility safari vest with pockets and two pens in left chest pocket.
- Props & Accessories: Large black ribbed cylindrical drafting tube with strap across chest; black fingerless glove on LEFT hand only (right hand bare); holding a white triangular architect scale ruler.

---

### TARGET EMOTION & EXPRESSION:
SENANG (Proud Architectural Triumph / Accepted Blueprint):
- Facial Expression: Radiant triumphant smile showing clean white teeth, glowing amber-gold eyes sparkling with validated self-worth, confident aura of an architect who proved her doubters wrong.
- Upper Body & Hand Gesture: Standing proud with right hand on her hip, left gloved hand raising the white triangular scale ruler in victory, shoulders thrown back in proud accomplishment.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), blue denim shirt, ponytail, straight bangs over forehead, pale white skin, blue eyes, brown eyes, missing pencils in hair bun, missing drafting tube, missing scale ruler, full gloves, bare hands on both sides, weak demeanor, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

### 5.6 `chr_11_nindya_tertekan.webp` *(Khas Nindya — Beban Ekspektasi Keluarga Besar STEM)*
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Nindya") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture to match the pressured state. Do NOT change her facial anatomy, hairstyle, pencils in bun, tan skin tone, vest, drafting tube, or scale ruler.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 21-year-old Indonesian female architecture student, disciplined dignified anime visual novel aesthetic.
- Skin & Hair: Warm golden-tan / caramel sun-kissed skin tone; dark hair in a sleek high top bun pinned horizontally with two wooden drawing pencils; long face-framing side bangs.
- Eyes & Face: Sharp amber-gold eyes with winged black eyeliner, strong dignified eyebrows, composed confident jawline.
- Clothing: Cream collared shirt with rolled-up sleeves; sand-khaki utility safari vest with pockets and two pens in left chest pocket.
- Props & Accessories: Large black ribbed cylindrical drafting tube with strap across chest; black fingerless glove on LEFT hand only (right hand bare); holding a white triangular architect scale ruler.

---

### TARGET EMOTION & EXPRESSION:
TERTEKAN (Prestressed Compression / Defying Family Scrutiny):
- Facial Expression: Deeply furrowed brow, fierce jaw clenched tight in bitter defiance, eyes burning with stubborn pride while holding back tears of frustration under unfair family comparison.
- Upper Body & Hand Gesture: Arms tightly hugging herself, bare right hand gripping her left forearm tightly with white knuckles, rigid defensive posture refusing to bend or break under intense psychological pressure.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), blue denim shirt, ponytail, straight bangs over forehead, pale white skin, blue eyes, brown eyes, missing pencils in hair bun, missing drafting tube, missing scale ruler, full gloves, bare hands on both sides, weak demeanor, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

## 6. CHR-12 — PIA (Kimia Murni)
*File Referensi Wajib (Wajib di-attach):* `game/public/assets/char/sprites/sprite_chr_12_pia.webp`

### Ciri Visual Tetap (Character Visual Anchors — JANGAN DIUBAH):
- **Identitas**: Mahasiswi kimia murni Indonesia usia 19–20 tahun, adik bungsu ceria, hiperaktif, imut, menggemaskan, diam-diam menaruh hati pada Sheva.
- **Rambut & Kacamata Goggle**: Rambut cokelat kemerahan hangat (*warm auburn-chestnut brown hair*) dikuncir dua rendah (*bouncy low twin pigtails / twintails*) di belakang telinga dengan ujung melengkung keluar; poni berlayer rapi menutupi dahi; **kacamata pelindung laboratorium transparan berbingkai putih/abu (*transparent lab safety goggles*) diselipkan di atas kepala seperti bando**.
- **Wajah & Mata**: **Mata besar bulat berwarna hijau zaitun cerah (*bright olive-green / hazel-green anime eyes*)**, ekspresi ceria selalu tersenyum terbuka memperlihatkan gigi dan lidah, kulit putih bersih alami dengan rona segar.
- **Pakaian**: **Jas laboratorium putih bersih (*crisp white lab coat*)** dengan kerah notch; **bros pin enamel struktur molekul kimia warna-warni (bola merah, biru, hijau, kuning) terpasang di kerah/dada kiri**; kaos polo berkerah warna ungu muda / lilac lembut (*pastel lilac collared polo shirt*) di bagian dalam; **sarung tangan laboratorium nitril warna ungu muda (*light purple / lavender nitrile gloves*) pada KEDUA TANGAN**.
- **Peralatan Kimia Bawaan**:
  - Tangan kiri (diangkat setinggi dada): Memegang **labu Erlenmeyer kaca transparan (*clear glass Erlenmeyer flask*) berisi cairan kimia bercahaya warna hijau toska / cyan terang (*glowing turquoise liquid*)**.
  - Tangan kanan: Memegang / menyangga **rak kayu tabung reaksi (*wooden test tube rack*)** berisi 3 tabung reaksi bertutup dengan cairan warna merah, biru, dan kuning jingga (*amber*).

---

### 6.1 `chr_12_pia_biasa.webp`
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Pia") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture. Do NOT change her facial anatomy, auburn pigtails, goggles on head, olive-green eyes, white lab coat, lilac shirt, purple gloves, or chemical props.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 19-year-old Indonesian female chemistry student, bubbly energetic cute anime visual novel aesthetic.
- Hair & Goggles: Warm auburn-chestnut brown hair in bouncy low twin pigtails; clear transparent safety goggles pushed up resting on top of her head like a headband.
- Eyes & Face: Big lively bright olive-green eyes, radiant cheerful open smile, fair healthy skin with soft warm tones.
- Clothing: Clean white lab coat with colorful molecular brooch on left lapel; pastel lilac polo shirt underneath; light purple nitrile gloves on both hands.
- Props: Left hand holding clear Erlenmeyer flask with glowing turquoise liquid; right hand steadying wooden test tube rack with colored tubes.

---

### TARGET EMOTION & EXPRESSION:
BIASA (Bubbly Chemistry Curiosity / Casual Energy):
- Facial Expression: Cheerful lively olive-green eyes, bright open-mouthed smile showing teeth and tongue, energetic friendly demeanor.
- Upper Body & Hand Gesture: Left gloved hand raising the turquoise Erlenmeyer flask, right gloved hand holding the wooden test tube rack, bouncy student posture.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), violet eyes, purple eyes, yellow sweater, stained dirty lab coat, messy chemical burns, ponytail, single braid, black hair, blonde hair, blue eyes, missing goggles, missing gloves, bare hands, gloomy expression, serious face, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

### 6.2 `chr_12_pia_fokus.webp`
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Pia") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture to match the focused titration state. Do NOT change her facial anatomy, auburn pigtails, goggles on head, olive-green eyes, white lab coat, lilac shirt, purple gloves, or chemical props.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 19-year-old Indonesian female chemistry student, bubbly energetic cute anime visual novel aesthetic.
- Hair & Goggles: Warm auburn-chestnut brown hair in bouncy low twin pigtails; clear transparent safety goggles pushed up resting on top of her head like a headband.
- Eyes & Face: Big lively bright olive-green eyes, radiant cheerful open smile, fair healthy skin with soft warm tones.
- Clothing: Clean white lab coat with colorful molecular brooch on left lapel; pastel lilac polo shirt underneath; light purple nitrile gloves on both hands.
- Props: Left hand holding clear Erlenmeyer flask with glowing turquoise liquid; right hand steadying wooden test tube rack with colored tubes.

---

### TARGET EMOTION & EXPRESSION:
FOKUS (Titration Precision / Reaction Meniscus Observation):
- Facial Expression: Eyes narrowed in razor-sharp focus watching a single chemical liquid droplet, tip of pink tongue poking out slightly in cute deep concentration, focused determined eyebrows.
- Upper Body & Hand Gesture: Bringing the glass Erlenmeyer flask closer to eye level with steady purple-gloved hands, careful and meticulous lab technician posture without shaking.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), violet eyes, purple eyes, yellow sweater, stained dirty lab coat, messy chemical burns, ponytail, single braid, black hair, blonde hair, blue eyes, missing goggles, missing gloves, bare hands, gloomy expression, serious face, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

### 6.3 `chr_12_pia_lelah.webp`
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Pia") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture to match the exhausted state. Do NOT change her facial anatomy, auburn pigtails, goggles on head, olive-green eyes, white lab coat, lilac shirt, purple gloves, or chemical props.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 19-year-old Indonesian female chemistry student, bubbly energetic cute anime visual novel aesthetic.
- Hair & Goggles: Warm auburn-chestnut brown hair in bouncy low twin pigtails; clear transparent safety goggles pushed up resting on top of her head like a headband.
- Eyes & Face: Big lively bright olive-green eyes, radiant cheerful open smile, fair healthy skin with soft warm tones.
- Clothing: Clean white lab coat with colorful molecular brooch on left lapel; pastel lilac polo shirt underneath; light purple nitrile gloves on both hands.
- Props: Left hand holding clear Erlenmeyer flask with glowing turquoise liquid; right hand steadying wooden test tube rack with colored tubes.

---

### TARGET EMOTION & EXPRESSION:
LELAH (Post-Lab Energy Crash / Endothermic Exhaustion):
- Facial Expression: Drooping half-closed olive-green eyes, cute pouting weary mouth, cheeks deflated of their usual hyperactive bounce, head tilting down in fatigue.
- Upper Body & Hand Gesture: Shoulders slumping downward, lowering the chemical flask to rest against her waist, cute weary posture after washing 50 glass beakers in the lab.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), violet eyes, purple eyes, yellow sweater, stained dirty lab coat, messy chemical burns, ponytail, single braid, black hair, blonde hair, blue eyes, missing goggles, missing gloves, bare hands, gloomy expression, serious face, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

### 6.4 `chr_12_pia_panik.webp`
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Pia") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture to match the panicked state. Do NOT change her facial anatomy, auburn pigtails, goggles on head, olive-green eyes, white lab coat, lilac shirt, purple gloves, or chemical props.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 19-year-old Indonesian female chemistry student, bubbly energetic cute anime visual novel aesthetic.
- Hair & Goggles: Warm auburn-chestnut brown hair in bouncy low twin pigtails; clear transparent safety goggles pushed up resting on top of her head like a headband.
- Eyes & Face: Big lively bright olive-green eyes, radiant cheerful open smile, fair healthy skin with soft warm tones.
- Clothing: Clean white lab coat with colorful molecular brooch on left lapel; pastel lilac polo shirt underneath; light purple nitrile gloves on both hands.
- Props: Left hand holding clear Erlenmeyer flask with glowing turquoise liquid; right hand steadying wooden test tube rack with colored tubes.

---

### TARGET EMOTION & EXPRESSION:
PANIK (Runaway Exothermic Reaction / Bubbling Spill):
- Facial Expression: Comically wide round disc eyes, gaping mouth screaming in comic anime alarm, eyebrows arched high as bubbles foam rapidly over the flask.
- Upper Body & Hand Gesture: Jumping backwards slightly in panic, waving one purple-gloved hand frantically while keeping the foaming flask at arm's length to avoid a splash.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), violet eyes, purple eyes, yellow sweater, stained dirty lab coat, messy chemical burns, ponytail, single braid, black hair, blonde hair, blue eyes, missing goggles, missing gloves, bare hands, gloomy expression, serious face, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

### 6.5 `chr_12_pia_senang.webp`
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Pia") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture to match the ecstatic happy state. Do NOT change her facial anatomy, auburn pigtails, goggles on head, olive-green eyes, white lab coat, lilac shirt, purple gloves, or chemical props.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 19-year-old Indonesian female chemistry student, bubbly energetic cute anime visual novel aesthetic.
- Hair & Goggles: Warm auburn-chestnut brown hair in bouncy low twin pigtails; clear transparent safety goggles pushed up resting on top of her head like a headband.
- Eyes & Face: Big lively bright olive-green eyes, radiant cheerful open smile, fair healthy skin with soft warm tones.
- Clothing: Clean white lab coat with colorful molecular brooch on left lapel; pastel lilac polo shirt underneath; light purple nitrile gloves on both hands.
- Props: Left hand holding clear Erlenmeyer flask with glowing turquoise liquid; right hand steadying wooden test tube rack with colored tubes.

---

### TARGET EMOTION & EXPRESSION:
SENANG (Pure Sparkling Euphoria / Successful Synthesis):
- Facial Expression: Sparkling star-struck green eyes, huge ecstatic open-mouthed grin, bright rosy cheeks glowing with pure childlike scientific joy.
- Upper Body & Hand Gesture: Bouncing with both purple-gloved hands raised high in triumph holding the glowing turquoise flask like a prized trophy, bubbling over with joy.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), violet eyes, purple eyes, yellow sweater, stained dirty lab coat, messy chemical burns, ponytail, single braid, black hair, blonde hair, blue eyes, missing goggles, missing gloves, bare hands, gloomy expression, serious face, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

### 6.6 `chr_12_pia_malu.webp` *(Khas Pia — Tersipu Malu Didekati Sheva)*
```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached the CANONICAL REFERENCE IMAGE of our original character ("Pia") from our anime visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture to match the flustered blush. Do NOT change her facial anatomy, auburn pigtails, goggles on head, olive-green eyes, white lab coat, lilac shirt, purple gloves, or chemical props.

---

### MANDATORY CHARACTER IDENTITY & VISUAL ANCHORS (DO NOT CHANGE):
- Subject: 19-year-old Indonesian female chemistry student, bubbly energetic cute anime visual novel aesthetic.
- Hair & Goggles: Warm auburn-chestnut brown hair in bouncy low twin pigtails; clear transparent safety goggles pushed up resting on top of her head like a headband.
- Eyes & Face: Big lively bright olive-green eyes, radiant cheerful open smile, fair healthy skin with soft warm tones.
- Clothing: Clean white lab coat with colorful molecular brooch on left lapel; pastel lilac polo shirt underneath; light purple nitrile gloves on both hands.
- Props: Left hand holding clear Erlenmeyer flask with glowing turquoise liquid; right hand steadying wooden test tube rack with colored tubes.

---

### TARGET EMOTION & EXPRESSION:
MALU (Cute Tsundere Blush / Flustered In Front of Sheva):
- Facial Expression: Intense rosy-red blush completely covering cheeks, nose, and ear tips; wide flustered green eyes darting sideways trying to avoid looking at Sheva; mouth trembling into an adorable pout.
- Upper Body & Hand Gesture: Both purple-gloved hands coming up to press against her hot blushing cheeks (or partially hiding her face behind the glass flask), shoulders hunched in adorable bashful panic.

---

### NEGATIVE PROMPT & DRIFT CONSTRAINTS:
(different character:1.4), (different face:1.4), violet eyes, purple eyes, yellow sweater, stained dirty lab coat, messy chemical burns, ponytail, single braid, black hair, blonde hair, blue eyes, missing goggles, missing gloves, bare hands, gloomy expression, serious face, western face, 3D render, photorealistic, messy background artifacts, speech bubbles, text, watermark.
Composition: Waist-up medium portrait, 3/4 front angle, solid pure white background for easy alpha transparency cutout.
```

---

## 7. CARA PENERAPAN KE DALAM GAME

1. **Unduh Hasil Gambar AI**: Hapus latar belakang putih menjadi transparan (format `.webp` atau `.png`).
   - *Rekomendasi tool hapus latar:* Photoshop (Select Subject -> Remove Background), Photopea.com (gratis), atau remove.bg.
2. **Simpan Langsung ke Folder Aset**: Letakkan file di direktori:
   `d:/JadwalIn/game/public/assets/char/expressions/`
3. **Konfirmasi Timpa File**: Pastikan nama file persis sama dengan subjudul di atas (mis. `chr_09_rendra_biasa.webp`, `chr_10_rasheed_bangga.webp`, dll.).
   - Begitu file ditimpa, Visual Novel Game "Jadwal-In!" akan **langsung otomatis menampilkan ekspresi baru** tanpa perlu kompilasi ulang kode!
