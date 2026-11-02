# PANDUAN LENGKAP & MASTER PROMPT ASET SPRITE EKSPRESI 6 KARAKTER EXPERT (CHR-07 s.d. CHR-12)
## GAME VISUAL NOVEL "JADWAL-IN!"

> **Tujuan:** Panduan pembuatan variasi sprite ekspresi wajah, gestur tangan, dan postur tubuh untuk 6 karakter *Expert / Hard-Mode*.  
> **Total Kebutuhan:** 48 Aset Sprite (8 variasi ekspresi per karakter: 5 dasar + 3 ekspresi khas naratif).  
> **Format File Ekspor:** `.webp` transparan (nama file sesuai standar di folder `game/public/assets/char/expressions/`).

---

## DAFTAR INVENTARIS ASET EKSPRESI (48 SPRITE)

| Karakter | Kode | Daftar Variasi Sprite (File `.webp`) |
|---|---|---|
| **Bhumi** | `CHR-07` | `biasa`, `fokus`, `lelah`, `panik`, `senang`, `getir`, `tertekan`, `menangis` |
| **Mahika** | `CHR-08` | `biasa`, `fokus`, `lelah`, `panik`, `senang`, `malu`, `menangis`, `code_blue` |
| **Rendra** | `CHR-09` | `biasa`, `fokus`, `lelah`, `panik`, `senang`, `sinis`, `marah`, `terpukul` |
| **Rasheed** | `CHR-10` | `biasa`, `fokus`, `lelah`, `panik`, `bangga`, `hangat`, `sedih`, `menangis` |
| **Nindya** | `CHR-11` | `biasa`, `fokus`, `lelah`, `panik`, `bangga`, `marah`, `tertekan`, `menangis` |
| **Pia** | `CHR-12` | `biasa`, `fokus`, `lelah`, `panik`, `senang`, `malu`, `kaget`, `sedih` |

---

## MASTER PROMPT TEMPLATE

Gunakan struktur prompt di bawah ini untuk setiap kali me-generate variasi karakter di AI image generator (Midjourney / Niji / Stable Diffusion / Gemini Image / DALL-E 3) dengan melampirkan gambar referensi dasar dari `game/public/assets/char/sprites/sprite_chr_xx_[nama].webp`:

```text
### SYSTEM INSTRUCTION & TASK:
You are an expert anime character designer and visual novel asset illustrator.
I have attached a reference image of an existing original character from our anime-styled student life visual novel game ("Jadwal-In").

YOUR TASK:
Generate a new high-resolution visual novel sprite of THIS EXACT CHARACTER based on the attached image, changing ONLY the facial expression and subtle upper-body posture to match the specified emotional state below.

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
[MASUKKAN BLOK EMOSI DI BAWAH INI]

---

### QUALITY PROMPTS:
Masterpiece anime VN sprite, authentic Japanese game illustration style, 8k resolution, crisp vector-like linework, professional digital painting, studio lighting, visual novel asset cutout, consistent character sheet standard.
For the background, use a solid color that contrasts well so it can be removed later using advanced software; make sure it doesn’t interfere with the main image.
```

---

## 1. PROMPT EKSPRESI: CHR-07 BHUMI (Psikologi — INFJ)
*Lampiran Referensi:* `game/public/assets/char/sprites/sprite_chr_07_bhumi.webp`

### 1.1 `chr_07_bhumi_biasa.webp` (Default / Tenang Terkontrol)
```text
BIASA (Calm & Composed / Polite Student):
Expression: Gentle composed half-smile, relaxed soft brown eyes looking warmly forward, smooth natural browline, polite and emotionally controlled demeanor.
Posture & Gesture: Upright relaxed posture, shoulders square and calm, one arm naturally hanging at the side while the other hand lightly holds a neat psychology folder against his chest.
Mood: Everyday approachable psychology peer, receptive, dependable, hiding all personal troubles beneath a polished quiet demeanor.
```

### 1.2 `chr_07_bhumi_fokus.webp` (Fokus Mendalam / Analisis Kognitif)
```text
FOKUS (Deep Cognitive Focus / Clinical Observation):
Expression: Sharp analytical gaze, slightly narrowed focused pupils, eyebrows subtly drawn together in deep concentration, firm closed mouth, disciplined intellectual clarity.
Posture & Gesture: Body angled slightly more forward, one hand raised to gently rest a fingertip against his chin or cheekbone in a thoughtful contemplative pose, radiating sharp academic precision.
Mood: Deep in psychological assessment, scoring psychometric scales, studying cognitive therapy models without distraction.
```

### 1.3 `chr_07_bhumi_lelah.webp` (Lelah / Sleep Deprivation & Somatic Strain)
```text
LELAH (Mental Exhaustion / Drained Vigor):
Expression: Heavy drooping eyelids with faint tired shadows underneath, dull desaturated gaze, slightly parted dry lips letting out a faint exhale, weary browline.
Posture & Gesture: Slumped drooping shoulders, head tilted slightly downward, one hand reaching up to massage the back of his tense neck in weary exhaustion.
Mood: Chronic mental fatigue after taking on everyone's emotional burdens, running low on psychic reserves after a long day of counseling sessions.
```

### 1.4 `chr_07_bhumi_panik.webp` (Panik / Loss of Equilibrium)
```text
PANIK (Flustered Alarm / Unsettled Mask):
Expression: Wide startled eyes with contracted pupils, eyebrows raised and sharply drawn together in anxiety, mouth slightly agape in a sharp intake of breath, cold sweat drop near the temple.
Posture & Gesture: Upper body tensing backward abruptly, hands raised mid-air near chest level with fingers slightly splayed as if instinctively defending his boundaries or reacting to an unexpected crisis.
Mood: Sudden breach in emotional control, caught off-guard by a catastrophic event, fear of letting people down.
```

### 1.5 `chr_07_bhumi_senang.webp` (Senang / Tulus & Lepas)
```text
SENANG (Warm Genuine Relief / Heartfelt Smile):
Expression: Bright crinkling eyes forming gentle upward crescents, warm genuine full smile revealing relaxed joy, faint healthy blush on the cheeks, completely dropped defenses.
Posture & Gesture: Open welcoming posture, shoulders relaxed and lowered, one hand placed gently over his heart or giving a gentle thumbs-up, radiating deep sincere warmth.
Mood: Moment of true emotional connection with Raden, celebrating skripsi completion, feeling genuinely appreciated for who he is.
```

### 1.6 `chr_07_bhumi_getir.webp` (Getir / Represi Trauma & Senyum Palsu)
```text
GETIR (Bitter Mask of Composure / Suppressed Trauma):
Expression: A tight, melancholy, strained smile that doesn't reach the pained eyes, eyes cast slightly downward and sideways avoiding direct eye contact, subtle nervous quiver in the brow.
Posture & Gesture: Tense rigid shoulders, one hand tightly gripping his own opposite wrist or nervously adjusting his wristwatch strap, defensive closed body language.
Mood: Swallowing childhood bullying memories and parents' harsh dismissal, convincing Raden that he is "fine" when he is dying inside.
```

### 1.7 `chr_07_bhumi_tertekan.webp` (Tertekan / Onset Overwhelmed & Sakit Kepala)
```text
TERTEKAN (Sensory Overload / Tension Migraine / Pre-Overwhelmed):
Expression: Eyes tightly shut in pain, furrowed pained eyebrows, clenched teeth with jaw muscles clearly tensed, visible grimace of severe psychosomatic pressure.
Posture & Gesture: Head clutched between trembling hands or one palm pressing firmly against his temple as if fighting an agonizing headache, shoulders hunched forward defensively.
Mood: Overwhelmed condition activating, energy reserves collapsing, psychic dam breaking under unbearable academic burden.
```

### 1.8 `chr_07_bhumi_menangis.webp` (Menangis / Katarsis Emosional)
```text
MENANGIS (Vulnerable Breakdown / Emotional Catharsis):
Expression: Glistening tears running down both cheeks, reddened puffy eyelids, trembling open mouth letting out a broken sob, raw unmasked vulnerability without pretense.
Posture & Gesture: Hunched trembling shoulders, both hands wiping tears with his sleeve or trying to cover his weeping face in shame before finally accepting support.
Mood: Breaking down in front of Raden at the fire stairs, letting out 15 years of repressed pain, finally admitting that he cannot carry the world alone.
```

---

## 2. PROMPT EKSPRESI: CHR-08 MAHIKA (Kedokteran — ISTP)
*Lampiran Referensi:* `game/public/assets/char/sprites/sprite_chr_08_mahika.webp`

### 2.1 `chr_08_mahika_biasa.webp` (Default / Sayu & Pucat)
```text
BIASA (Pale & Stoic Medical Student):
Expression: Calm, slightly melancholic and tired dark eyes, neutral straight mouth, pale complexion typical of clinical ward night shifts, understated quiet presence.
Posture & Gesture: Straight slender posture, hands comfortably slipped inside the pockets of her white medical lab coat, shoulders slightly reserved.
Mood: Routine day at the anatomy laboratory, quiet, unbothered by small talk, keeping her physical fragility strictly private.
```

### 2.2 `chr_08_mahika_fokus.webp` (Fokus / Ketelitian Klinis)
```text
FOKUS (Clinical Triage & Surgical Precision):
Expression: Razor-sharp concentrated gaze, determined narrowed eyes examining medical samples, eyebrows firmly knit, mouth set in a firm resolute line.
Posture & Gesture: Leaning slightly forward with steady poise, one hand holding a stethoscope draped around her neck or holding a medical pen ready to write prescriptions.
Mood: Memorizing cranial nerves, calculating pediatric dosages, working at triple speed under tight clinical triage conditions.
```

### 2.3 `chr_08_mahika_lelah.webp` (Lelah / Kelelahan Stase Bangsal)
```text
LELAH (Chronic Ward Exhaustion / Low Battery):
Expression: Half-closed heavy eyelids, pale lips slightly parted, listless gaze staring into space, dark faint shadows under her eyes.
Posture & Gesture: Sluggish posture, head tilted slightly to the side, one hand limply resting against her hip while her other hand holds a cold water bottle loosely.
Mood: End of an 18-hour hospital shift, body on the verge of collapsing, running on pure willpower.
```

### 2.4 `chr_08_mahika_panik.webp` (Panik / Serangan Tremor Somatik)
```text
PANIK (Acute Panic Tremor / Respiratory Distress):
Expression: Wide dilated fearful pupils, eyebrows arched in distress, pale trembling lips gasping for breath, visible sweat beads along the hairline.
Posture & Gesture: Upper body shrinking inward, hands visibly trembling and clutching the lapels of her white coat or pressing hard against her solar plexus trying to catch her breath.
Mood: Panic attack triggered by hospital monitor alarms, rapid heartbeat, struggling against clinical panic disorder.
```

### 2.5 `chr_08_mahika_senang.webp` (Senang / Senyum Hangat Langka)
```text
SENANG (Subtle Pure Joy / Rare Gentle Smile):
Expression: Soft gentle smile gracing her pale lips, eyes softening with genuine relief and light, faint healthy pink flush dusting her cheeks.
Posture & Gesture: Relaxed shoulders dropping their defensive tension, one hand giving a soft polite wave or holding a warm cup of herbal tea close to her chest.
Mood: Passing OSCE national exam, feeling her body stabilize, quiet pride in becoming a real physician.
```

### 2.6 `chr_08_mahika_malu.webp` (Malu / Canggung Menerima Bantuan)
```text
MALU (Awkward Fluster / Unaccustomed to Kindness):
Expression: Eyes darting downward and sideways in shy embarrassment, cheeks dusted with a visible reddish blush, lips pouting in a tiny bashful curve.
Posture & Gesture: Shoulders raised slightly in a timid posture, two hands awkwardly fidgeting and clutching a ginger candy or bottle given by Raden, looking adorably flustered.
Mood: Unprepared for non-medical personal kindness, flustered by Raden's sudden attentiveness, feeling seen as a vulnerable girl.
```

### 2.7 `chr_08_mahika_menangis.webp` (Menangis / Disregulasi Emosi di FIB)
```text
MENANGIS (Overwhelmed Sobbing / Gentle Release):
Expression: Tears streaming freely down her pale cheeks, reddened nose and glassy eyes, quivering lower lip, heartbroken helpless expression.
Posture & Gesture: Hunched body posture, both trembling hands cupping a lavender handkerchief or holding a cup of chamomile tea given by Nirmala, letting out long-suppressed tears.
Mood: Breaking down on the bench with Nirmala, admitting her chronic terror of relapsing into clinical depression before her exams.
```

### 2.8 `chr_08_mahika_code_blue.webp` (Code Blue & Revival / Batas Biologis & Tekad Bangkit)
```text
CODE_BLUE (Resuscitation Crisis / Fierce Revival Will):
Expression: Face pale as snow with thin oxygen cannula at the nostrils, eyes opening with intense fiery determination amidst dizziness, gritted teeth, fierce defiant gaze.
Posture & Gesture: One hand tightly gripping her hospital bedsheet or pressing hard over her racing heart, the other hand weakly but firmly reaching forward with a fist of survival.
Mood: Triggering TEK_37 Revival card, defying Code Blue state, choosing life and duty over biological surrender.
```

---

## 3. PROMPT EKSPRESI: CHR-09 RENDRA (Hukum — ENTP)
*Lampiran Referensi:* `game/public/assets/char/sprites/sprite_chr_09_rendra.webp`

### 3.1 `chr_09_rendra_biasa.webp` (Default / Percaya Diri & Arogan Santai)
```text
BIASA (Confident & Aristocratic Law Student):
Expression: Relaxed confident expression, half-lidded sharp eyes radiating intellect, calm poised mouth, smooth aristocratic composure.
Posture & Gesture: Standing tall in tailored navy blazer, one hand casually tucked into his trouser pocket, the other holding a leather-bound legal casebook casually at his side.
Mood: Strolling the faculty corridors, confident in his legal acumen, projecting an untouchable high-class persona.
```

### 3.2 `chr_09_rendra_fokus.webp` (Fokus / Orator Debat Moot Court)
```text
FOKUS (Fierce Legal Oratory / The Prosecutor):
Expression: Piercing intense gaze locked onto his opponent, sharp arched eyebrows, authoritative firm mouth delivering a devastating cross-examination, intimidating courtroom presence.
Posture & Gesture: Body pitched dynamically forward, one arm raised with index finger pointing assertively or tapping a document folder decisively on the podium table.
Mood: Cross-examining witness in moot court, finding legal loopholes, tearing apart naive arguments with ruthless logic.
```

### 3.3 `chr_09_rendra_lelah.webp` (Lelah / Kehampaan Pasca Taruhan)
```text
LELAH (Moral Hangover / Cynical Burnout):
Expression: Exhausted sunken gaze, loosened necktie, unbuttoned collar, lips curved downward in tired disdain, cynical dead eyes staring into space.
Posture & Gesture: Leaning back heavily, shoulders dropped, running a hand back through his disheveled hair with a tired, exasperated sigh.
Mood: Midnight burnout after a sleepless night of risky gambling in The Court, empty despite his superficial triumphs.
```

### 3.4 `chr_09_rendra_panik.webp` (Panik / Topeng Retak & Kartu Judgement)
```text
PANIK (Shattered Composure / The Trap Closes):
Expression: Widened disbelieving eyes, pupils contracted in shock, gritted teeth, sudden pallor washing over his sharp features, aristocratic mask cracking completely.
Posture & Gesture: Upper body recoiling sharply, hands clutching the edges of a desk or frantically flipping through contaminated evidence files, sweating visibly.
Mood: Facing Judgement penalty in The Court, realizing his father's bribery trap threatens to ruin his own bar admission.
```

### 3.5 `chr_09_rendra_senang.webp` (Senang / Tawa Lepas Bersama Fabian)
```text
SENANG (Unfiltered Genuine Laughter / Brotherly Mirth):
Expression: Boisterous open-mouthed laughter, eyes squeezed shut in genuine amusement, radiant carefree mirth without any cynical sneer.
Posture & Gesture: One hand clapping his own thigh or holding a glass of iced tea, leaning sideways casually toward Fabian in relaxed camaraderie.
Mood: Bantering with Fabian at the roadside warung, shedding his spoiled prince persona, enjoying simple honest student life.
```

### 3.6 `chr_09_rendra_sinis.webp` (Sinis / Smirk Ikonik & Koin Perak)
```text
SINIS (The Devil's Smirk / Provocative Gambler):
Expression: Asymmetrical mocking smirk curling at the corner of his lips, one eyebrow raised skeptically, sharp hooded eyes gleaming with wicked intellect and daring risk.
Posture & Gesture: Head tilted arrogantly, one hand raised at chest level deftly flipping a gleaming silver coin or playing with a tarot card between his fingertips.
Mood: Taunting Fabian about the corrupted world order, playing TEK_38 The Devil Himself, enticing fate into a high-stakes bet.
```

### 3.7 `chr_09_rendra_marah.webp` (Marah / Muak pada Ayah & Sistem Kotor)
```text
MARAH (Righteous Fury / Despising the Father):
Expression: Blazing wrathful eyes, deep frown of intense fury, bared teeth in a fierce snarl, veins slightly visible at the temple from moral rage.
Posture & Gesture: Fists clenched white-knuckled at his sides, upper body leaning aggressively forward, crushing a luxury smartphone or bribery envelope in his tight grip.
Mood: Rejecting his corrupt father's phone call, screaming against the filthy money that poisoned his youth.
```

### 3.8 `chr_09_rendra_terpukul.webp` (Terpukul / Tangisan Penebusan Moral)
```text
TERPUKUL (Moral Reckoning / Weeping in Disillusion):
Expression: Bitter tears spilling over clenched eyelids, face twisted in self-loathing and grief, trembling lips unable to maintain his cynical bravado.
Posture & Gesture: Slumped forward in an office chair, one hand covering his eyes while the other tightly grips Fabian's jacket or legal aid registration papers.
Mood: Fabian's call breaking through his pride, confessing his terror of becoming his father, choosing poverty and honest justice over dirty wealth.
```

---

## 4. PROMPT EKSPRESI: CHR-10 RASHEED (Robotika & AI — INTP)
*Lampiran Referensi:* `game/public/assets/char/sprites/sprite_chr_10_rasheed.webp`

### 4.1 `chr_10_rasheed_biasa.webp` (Default / Kutu Buku Datar & Tenang)
```text
BIASA (Deadpan & Analytical AI Engineer):
Expression: Calm impassive expression behind wire-rim glasses, steady analytical dark eyes, neutral straight mouth, quiet introvert aura.
Posture & Gesture: Slightly hunched tech student posture in an oversized engineer jacket, one hand resting on the strap of his hardware bag, quiet observant presence.
Mood: Typical day at the robotics workshop, analyzing sensor data, feeling more comfortable around circuit boards than crowds.
```

### 4.2 `chr_10_rasheed_fokus.webp` (Fokus / Kalibrasi & Solder Presisi)
```text
FOKUS (Precision Hardware Engineering / Neural Tuning):
Expression: Intensely narrowed eyes behind glasses pushed up slightly on his nose bridge, lips pursed in absolute concentration, laser-focused engineering discipline.
Posture & Gesture: Leaning forward intently, one hand delicately holding a fine precision screwdriver or soldering iron, the other steadying a PCB circuit board.
Mood: Fine-tuning Kalman filter odometry, soldering LiDAR sensor rig, immersed in the rhythm of embedded algorithms.
```

### 4.3 `chr_10_rasheed_lelah.webp` (Lelah / Begadang Kode & Kipas Server)
```text
LELAH (Terminal Exhaustion / Blinking Red LED):
Expression: Heavy droopy eyes behind slipping glasses, yawning with eyes slightly tearing, tired mouth slack, messy tousled hair.
Posture & Gesture: Slumped in his chair, head resting against his palm with fingers tangled in his bangs, holding a cold can of coffee limply on the desk.
Mood: 48-hour continuous machine learning training run, CPU fan screaming, mentally depleted before model convergence.
```

### 4.4 `chr_10_rasheed_panik.webp` (Panik / Sensor Korsleting & Out of Context)
```text
PANIK (System Panic / Overheating Threat):
Expression: Frantic wide eyes behind skewed glasses, eyebrows peaked in alarm, open mouth crying out in shock, flustered engineering panic.
Posture & Gesture: Arms waving erratically, hands reaching out frantically to pull emergency battery cables or swatting away a puff of electrical smoke from a motor driver.
Mood: Model hallucination causing robot jerk, sudden motor overheat, racing against time to prevent permanent PCB damage.
```

### 4.5 `chr_10_rasheed_bangga.webp` (Bangga / Pameran Inovasi Nasional)
```text
BANGGA (Triumphant Creator / Quiet Pride):
Expression: Radiant beaming smile behind clean glasses, sparkling proud eyes, head held high with genuine academic confidence.
Posture & Gesture: Standing tall and proud, holding his custom robotic quad-ped controller in one hand while making a victory gesture or holding an innovation award certificate.
Mood: Rascal successfully navigating the obstacle course in front of international judges, proving his worth as a pioneer.
```

### 4.6 `chr_10_rasheed_hangat.webp` (Hangat / Membelai Robot Anjing Rascal)
```text
HANGAT (Tender Affection / The Orphan's Best Friend):
Expression: Soft gentle smile melting with pure unconditional affection, adoring crinkled eyes looking warmly downward/sideways, rare innocent sweetness.
Posture & Gesture: One hand gently patting or scratching the sleek antenna head of his robot dog Rascal, body leaning warmly down toward his companion.
Mood: Interacting with Rascal as his faithful synthesized family, feeling safe and loved in his quiet workshop.
```

### 4.7 `chr_10_rasheed_sedih.webp` (Sedih / Kesepian Anak Panti & Nasi Padang Divan)
```text
SEDIH (Melancholy Orphan Longing / Emotional Hunger):
Expression: Downcast moist eyes behind glasses, trembling wistful smile, softly lowered eyebrows conveying years of solitary loneliness.
Posture & Gesture: Hunched shy posture, both hands holding a warm styrofoam box of food given by Divan as if it were the most precious treasure on earth.
Mood: Remembering growing up as the eldest orphan with no one to ask if he had eaten, overwhelmed by Divan's brotherly care.
```

### 4.8 `chr_10_rasheed_menangis.webp` (Menangis / Catastrophic Crash & Teror Kehilangan)
```text
MENANGIS (Catastrophic Crash Breakdown / Fear of Solitude):
Expression: Desperate tear-streaked face, mouth twisted in a terrified sob, streaming tears wetting his glasses lenses, raw agony of an orphan facing total loss.
Posture & Gesture: Frantically clutching a charred smoking robot chassis or gripping Divan's arm in desperate panic while staring at a Sudoku debugging grid.
Mood: Rascal's core memory corrupted, reliving the terror of being abandoned, desperately solving the recovery puzzle with Divan's guidance.
```

---

## 5. PROMPT EKSPRESI: CHR-11 NINDYA (Arsitektur — ESTJ)
*Lampiran Referensi:* `game/public/assets/char/sprites/sprite_chr_11_nindya.webp`

### 5.1 `chr_11_nindya_biasa.webp` (Default / Mandor Studio Tegap & Disiplin)
```text
BIASA (Strict & Commanding Architecture Studio Lead):
Expression: Stern, composed, authoritative gaze, sharp dark eyes, disciplined closed lips, exudes absolute architectural competence and order.
Posture & Gesture: Standing tall with arms crossed over her chest, a black A0 drafting tube strapped across her back, drafting pencil tucked behind one ear.
Mood: Overseeing studio workflow, zero tolerance for millimeter slop, confident commander of her creative domain.
```

### 5.2 `chr_11_nindya_fokus.webp` (Fokus / Presisi Rapido & Kalkir A0)
```text
FOKUS (Drafting Precision / Structural Modeling):
Expression: Razor-sharp narrowed eyes inspecting blueprints, eyebrows firmly set, lips tightly pursed in relentless perfectionism.
Posture & Gesture: Upper body poised dynamically, holding a clear acrylic triangle ruler in one hand and a fine technical drawing pen in the other, ready to strike an exact line.
Mood: Calculating moments of wide-span truss structures, ensuring cross-ventilation alignment for green tropical design.
```

### 5.3 `chr_11_nindya_lelah.webp` (Lelah / Karantina Studio 72 Jam)
```text
LELAH (Studio Charrette Hangover / Physical Limit):
Expression: Heavy half-shut eyes with pronounced dark circles, pale exhausted lips slightly parted, dull strained gaze, messy strands falling across her face.
Posture & Gesture: Slouched heavily over a drafting table, one hand holding an empty can of black coffee, fingers dusted with white balsa wood dust and glue residue.
Mood: Surviving 72-hour studio quarantine charrette, hands blistered from cutting acrylic, running on pure adrenaline.
```

### 5.4 `chr_11_nindya_panik.webp` (Panik / Maket Akrilik Retak)
```text
PANIK (Structural Disaster Alarm / Fragile Model Crisis):
Expression: Shocked wide eyes, sharp gasp through parted lips, eyebrows arched in sudden horror, cold sweat visible on her brow.
Posture & Gesture: Hands jerking forward in panic to brace a wobbling 1:100 scale bridge truss model, body instinctively lunging forward to protect her masterpiece.
Mood: A critical acrylic joint snapping minutes before submission, desperate emergency repair under deadline pressure.
```

### 5.5 `chr_11_nindya_bangga.webp` (Bangga / Maket Masterpiece 1:100 Tuntas)
```text
BANGGA (Triumphant Master Architect / Victorious Smile):
Expression: Brilliant proud smile, eyes flashing with triumphant light, chin tilted upward in earned pride, radiant charismatic presence.
Posture & Gesture: Standing proudly with one hand on her hip, the other hand gesturing with grand satisfaction toward a colossal architectural master model behind her.
Mood: Senior exhibition triumph, waterfront revitalization project earning standing ovation, proving her genius to the entire faculty.
```

### 5.6 `chr_11_nindya_marah.webp` (Marah / Lawan Stigma Keluarga STEM)
```text
MARAH (Defiant Pride / Resisting STEM Family Stigma):
Expression: Blazing defiant glare, tightly clenched jaw, furrowed wrathful brows, fierce protective fire in her eyes.
Posture & Gesture: Shoulders squared rigidly, clutching an architectural cutting ruler like a weapon, body language radiating an unshakeable fortress of defiance.
Mood: Defending architecture against her scientist family's condescension, proving design is a vital civilization science, not mere drawing games.
```

### 5.7 `chr_11_nindya_tertekan.webp` (Tertekan / Coret Merah Spidol Dosen)
```text
TERTEKAN (Red Marker Rejection / Crushed Perfection):
Expression: Biting her trembling lower lip in humiliation, eyes stinging with unshed tears of wounded pride, brows painfully contorted in disbelief.
Posture & Gesture: Gripping her rejected blueprint kalkir tightly until the paper wrinkles, head bowed as thick red marker revisions slash across her work.
Mood: Professor rejecting her transfer truss calculations at the review desk, suffering a 20% progress rollback, fighting back tears of humiliation.
```

### 5.8 `chr_11_nindya_menangis.webp` (Menangis / Kerapuhan Batin di Depan Nirmala)
```text
MENANGIS (The Iron Maiden Weeps / Sanctuary with Nirmala):
Expression: Tears streaming unchecked down her weary face, red-rimmed vulnerable eyes, mouth open in a heartbroken confession of inadequacy.
Posture & Gesture: Sitting collapsed on a dark campus bench, shoulders shaking, clutching Nirmala's warm scarf around her shoulders as she buries her face in her hands.
Mood: Confessing her imposter syndrome to Nirmala at midnight, admitting she only wanted her parents to be proud of her, finding solace in poetic understanding.
```

---

## 6. PROMPT EKSPRESI: CHR-12 PIA (Kimia Murni — ENFP)
*Lampiran Referensi:* `game/public/assets/char/sprites/sprite_chr_12_pia.webp`

### 6.1 `chr_12_pia_biasa.webp` (Default / Ceria & Penuh Energi Matahari)
```text
BIASA (Cheerful & Bubbly Chemistry Student):
Expression: Bright radiant smile, sparkling wide amber eyes full of curiosity, perky cheerful brows, pure golden-retriever sunshine energy.
Posture & Gesture: Playful lively stance, holding the handles of a colorful tote bag containing glass test tubes, body angled cutely with bouncy energy.
Mood: Sunny morning at FMIPA building, eager to explore new chemical colors, ready to brighten everyone's day.
```

### 6.2 `chr_12_pia_fokus.webp` (Fokus / Meneteskan Buret Titrasi)
```text
FOKUS (Concentrated Titration / Waiting for the Color Shift):
Expression: Intently focused gaze, cute concentrated pout with lips slightly puckered, wide focused eyes watching droplet falling into a beaker, charming earnestness.
Posture & Gesture: Both hands delicately engaged: one hand carefully turning the stopcock of a burette, the other hand gently swirling an Erlenmeyer flask of solution.
Mood: Precise stoichiometry lab work, waiting for the exact instant the solution flashes from clear to vibrant violet.
```

### 6.3 `chr_12_pia_lelah.webp` (Lelah / Pipi di Atas Meja Lab)
```text
LELAH (Cute Lab Pout / Energy Depleted):
Expression: Drowsy half-lidded eyes, adorable sulky pout on her squished cheek, weary tired sigh, faint comical slump.
Posture & Gesture: Shoulders slumped limply forward, arms resting heavily on the table surface, looking adorably drained like a sleepy puppy.
Mood: Surviving 5 consecutive hours of organic chemistry lab reports, running low on sugar, whining adorably for snacks.
```

### 6.4 `chr_12_pia_panik.webp` (Panik / Tabung Reaksi Meletup & Kepulan Asap)
```text
PANIK (Laboratory Mishap / Comical Panic):
Expression: Eyes squeezed shut in comical fright, mouth open in an adorable panicked scream, face dusted with faint comical soot stains.
Posture & Gesture: Hands frantically waving back and forth to clear a cloud of bubbling orange/purple smoke rising from an active beaker, jumping back in surprise.
Mood: Acid-base reagent reaction bubbling over violently, shrieking playfully while looking around for the fire blanket.
```

### 6.5 `chr_12_pia_senang.webp` (Senang / Pose Dua Jari & Tawa Bahagia)
```text
SENANG (Pure Sparkling Sunshine / Double Peace Pose):
Expression: Dazzling beaming smile, sparkling crescent eyes radiating pure unadulterated happiness, rosy cheeks, utterly infectious joy.
Posture & Gesture: Cheerful dynamic bounce, one hand flashing a cute double-peace "V" sign near her cheek, the other holding a graduation flower bouquet.
Mood: Celebrating a breakthrough in synthesis, infectious happiness spreading across the entire laboratory.
```

### 6.6 `chr_12_pia_malu.webp` (Malu / Salting Berat Menatap Sheva)
```text
MALU (Smitten & Bashful / Crushing on Sheva):
Expression: Cheeks burning in intense crimson blush, eyes darting sideways in fluttery romantic shyness, nervous adorable bashful smile biting her lip.
Posture & Gesture: Shoulders hunched cutely inward, one hand shyly twirling a strand of her bangs while the other nervously holds out a cute bear-shaped lunchbox toward Sheva.
Mood: Running into Sheva outside the computer lab, heart racing like an exothermic reaction, trying not to explode from romantic embarrassment.
```

### 6.7 `chr_12_pia_kaget.webp` (Kaget / Mata Bulat & Mulut Huruf O)
```text
KAGET (Startled Wonder / Comical Shock):
Expression: Round wide saucer eyes, mouth forming a perfect comical 'O' of shock, raised high arched eyebrows, utter disbelief.
Posture & Gesture: Both palms pressed flat against her blushing cheeks in a classic startled pose, leaning backward in dramatic surprise.
Mood: Sheva unexpectedly agreeing to share an umbrella or walk her to the dorm, completely shocked by his rare tenderness.
```

### 6.8 `chr_12_pia_sedih.webp` (Sedih / Minder di Bawah Hujan Lobi FMIPA)
```text
SEDIH (Vulnerable Rain Longing / Feeling Inadequate):
Expression: Soft downcast eyes filled with melancholic tears, wistful trembling mouth, vulnerable tender expression shedding her constant sunny mask.
Posture & Gesture: Sitting tucked on a rainy concrete step, hugging her knees or clutching a rejected stoichiometry report close against her chest.
Mood: Sitting alone in the rain after a failed lab test, wondering if she will ever be as smart as her siblings, opening her heart to Sheva under the umbrella.
```

---
*Gunakan prompt ini satu per satu bersama gambar referensi karakter di AI generator untuk menjaga konsistensi visual 100%.*
