// src/engine/annaCompanion.ts - Pure Contextual Evaluator for Reactive Anna Companion
import type { ActiveRunState, Phase } from '../data/types';
import {
  ANNA_CHARACTER_TIPS,
  ANNA_CHARACTER_TIPS_I18N,
  type AnnaSpeechEntry,
} from '../data/annaCompanionData';

const PHASE_ORDER: Record<Phase, number> = {
  Pagi: 0,
  Siang: 1,
  Sore: 2,
  Malam: 3,
};

/**
 * Menghitung selisih jarak babak absolut antara dua titik waktu run
 */
export const getBabakDifference = (
  c1: number,
  p1: Phase,
  c2: number,
  p2: Phase
): number => {
  const t1 = (c1 - 1) * 4 + PHASE_ORDER[p1];
  const t2 = (c2 - 1) * 4 + PHASE_ORDER[p2];
  return Math.abs(t2 - t1);
};

/**
 * Mengevaluasi apakah Anna harus berbicara secara otomatis di babak saat ini.
 * Mengembalikan objek pesan dan pose jika kondisi terpenuhi, atau null jika masih dalam cooldown / hening.
 * Bahasa in-game dijaga tetap umum, lugas, dan mudah dipahami oleh pemain.
 */
export const evaluateAnnaCompanionSpeech = (
  run: ActiveRunState,
  lastSpeechBabak: { cycle: number; phase: Phase } | null,
  alreadyTriggeredSet: Set<string> = new Set(),
  locale: string = 'id'
): AnnaSpeechEntry | null => {
  const { stats, absenceCount, activeTasks, cycle, phase, characterId } = run;

  const isEn = locale === 'en' || locale === 'en-slang';
  const isSlang = locale === 'en-slang';
  const isZh = locale === 'zh';
  const isJa = locale === 'ja';
  const isEs = locale === 'es-MX';

  // Jarak babak sejak Anna terakhir kali berbicara
  const babakDiff = lastSpeechBabak
    ? getBabakDifference(lastSpeechBabak.cycle, lastSpeechBabak.phase, cycle, phase)
    : 999;

  // 1. Kondisi Darurat Ekstrim (Bypass Cooldown Normal jika Stres >= 9)
  if (stats.stress >= 9) {
    const key = `burnout-severe-${cycle}`;
    if (!alreadyTriggeredSet.has(key)) {
      return {
        id: key,
        category: 'burnout',
        pose: 'hmm',
        title: isZh ? '压力极度过载！' : isJa ? '危機的ストレス過負荷！' : isEs ? '¡Sobrecarga Crítica de Estrés!' : isEn ? 'Critical Stress Overload!' : 'Beban Stres Kritis!',
        message: isZh ? '你的头脑快要爆炸了！千万别熬夜硬撑，赶快抽空休息一下以免彻底倒下。' : isJa ? '頭がパンクしそうです！徹夜は絶対に避け、倒れる前に少し息抜きをしてください。' : isEs ? '¡Tu cabeza está echando humo! No te desveles a la fuerza, descansa un poco antes de colapsar.' : isEn ? 'Your head is burning up! Do not pull an all-nighter, take a breather before you collapse.' : 'Kepalamu panas banget! Jangan nekat begadang, luangkan rehat sejenak biar nggak tumbang.',
      };
    }
  }

  // Cooldown Normal: minimal jeda 3 babak agar tidak cerewet
  if (babakDiff < 3) {
    return null;
  }

  // 2. Presensi Kampus Goyah (Bolos = 1)
  if (absenceCount === 1) {
    const key = `absence-warn-${absenceCount}`;
    if (!alreadyTriggeredSet.has(key)) {
      return {
        id: key,
        category: 'attendance',
        pose: 'hmm',
        title: isZh ? '考勤出勤预警' : isJa ? '出席日数が危険！' : isEs ? 'Asistencia en Peligro' : isEn ? 'Attendance Shaky' : 'Presensi Kuliah Goyah',
        message: isZh ? '你已经有了一次旷课警告。小心点，再旷一次课就会直接被学校退学开除！' : isJa ? 'すでに欠席が1回ついています。気をつけて、もう1回休むと退学処分になってしまいますよ！' : isEs ? 'Ya tienes 1 falta roja. ¡Cuidado, faltar a una clase más puede causar tu expulsión del campus!' : isEn ? 'You got 1 red absence warning. Be careful, skipping one more class will get you expelled!' : 'Kamu sudah dapat 1 tanda presensi merah. Hati-hati ya, bolos sekali lagi bisa langsung dikeluarkan dari kampus!',
      };
    }
  }

  // 3. Stres Tinggi (Ambang Stres >= 8)
  if (stats.stress >= 8) {
    const key = `stress-high-${cycle}`;
    if (!alreadyTriggeredSet.has(key)) {
      return {
        id: key,
        category: 'burnout',
        pose: 'hmm',
        title: isZh ? '压力接近临界！' : isJa ? 'ストレスが限界間近！' : isEs ? 'Estrés al Límite' : isEn ? 'Stress Nearing the Limit' : 'Stres Mendekati Batas',
        message: isZh ? '你的压力太高了。如果有舒缓心情的卡牌或休息时间，现在就用上吧。' : isJa ? 'ストレスが高まっています。心を落ち着けるカードや休息の時間があれば、今すぐ使いましょう。' : isEs ? 'Tu nivel de estrés es muy alto. Si tienes cartas para calmarte o tiempo de descanso, úsalos ahora.' : isEn ? 'Your stress is getting dangerously high. If you have calming cards or time to rest, use them now.' : 'Tingkat stresmu tinggi. Kalau ada kartu penenang pikiran atau waktu rehat, pakai sekarang yuk.',
      };
    }
  }

  // 4. Energi Kritis (<= 2)
  if (stats.energy <= 2) {
    const key = `energy-low-${cycle}`;
    if (!alreadyTriggeredSet.has(key)) {
      return {
        id: key,
        category: 'exhausted',
        pose: 'thumb',
        title: isZh ? '精力即将耗尽' : isJa ? 'バッテリー残量わずか！' : isEs ? 'Batería Casi Vacía' : isEn ? 'Battery Almost Drained' : 'Tenaga Nyaris Habis!',
        message: isZh ? '你的体力所剩无几了。赶快休息一下，否则强力卡牌会因为能量不足而无法使用。' : isJa ? '体力がほとんど残っていません。エネルギー不足で強力なテクニックが使えなくなる前に、ひと休みしましょう。' : isEs ? 'Te queda muy poca energía. Tómate un descanso breve antes de que tus mejores cartas se bloqueen.' : isEn ? 'Your stamina is running low. Take a quick rest before your best technique cards lock due to lack of energy.' : 'Tenagamu tinggal sedikit. Ambil rehat sejenak sebelum kartu teknik bagusmu terkunci karena kekurangan energi.',
      };
    }
  }

  // 5. Joy Kritis (<= 2)
  if (stats.joy <= 2) {
    const key = `joy-low-${cycle}`;
    if (!alreadyTriggeredSet.has(key)) {
      return {
        id: key,
        category: 'apathy',
        pose: 'thumb',
        title: isZh ? '士气持续低落' : isJa ? 'モチベーション低下中' : isEs ? 'Ánimo Apagado' : isEn ? 'Morale Fading' : 'Semangat Meredup',
        message: isZh ? '学业固然重要，但也别忘了适当放松娱乐。心情耗尽可是会导致彻底厌学罢工的！' : isJa ? '勉強も大切ですが、少しの息抜きも忘れずに。やる気がゼロになると勉強拒否に陥ってしまいます！' : isEs ? 'El estudio es importante, pero no olvides distraerte un poco. ¡Quedarte sin Ánimo te llevará a la huelga!' : isEn ? 'Studying is important, but do not forget small joys. Depleted Joy can cause an academic strike!' : 'Kuliah emang penting, tapi jangan lupa hiburan kecil. Joy yang habis bisa bikin kamu mogok belajar!',
      };
    }
  }

  // 6. Pengingat Akhir Chapter (Cycle 4, 8, 12 babak Malam)
  if ((cycle === 4 || cycle === 8 || cycle === 12) && phase === 'Malam') {
    const key = `chapter-eve-${cycle}`;
    if (!alreadyTriggeredSet.has(key)) {
      return {
        id: key,
        category: 'chapter_eve',
        pose: 'ngomong',
        title: isZh ? '章节收官之夜' : isJa ? '章の締めくくり' : isEs ? 'Cierre de Capítulo' : isEn ? 'Chapter Finale' : 'Penghujung Bab (Chapter)',
        message: isZh ? '今晚是本章的尾声！在明早迎来新课程与新作业之前，先整理好你的书桌吧。' : isJa ? '今夜は章の締めくくりフェーズです！明日の朝に新しい講義や課題が届く前に、机の上を整理しておきましょう。' : isEs ? '¡Esta noche cierra el capítulo! Ordena tu mesa de estudio antes de que lleguen nuevas clases y tareas mañana.' : isEn ? 'Tonight is the chapter finale! Tidy up your desk before new lectures and assignments arrive tomorrow morning.' : 'Babak malam ini penutup bab! Rapikan meja belajarmu sebelum sesi kuliah dan tugas baru tiba besok pagi.',
      };
    }
  }

  // 7. Pengingat Tugas Akhir (Saat TA pertama kali aktif)
  const finalProject = activeTasks.find(
    (t) => t.scale === 'Tugas Akhir' && t.status === 'ACTIVE'
  );
  if (finalProject && (finalProject.progress / Math.max(1, finalProject.targetProgress)) < 0.3) {
    const key = `ta-alert-${finalProject.id}`;
    if (!alreadyTriggeredSet.has(key)) {
      return {
        id: key,
        category: 'final_project',
        pose: 'ngomong',
        title: isZh ? '毕业设计降临！' : isJa ? '卒業課題が到着！' : isEs ? '¡Llegó la Tesis Final!' : isEn ? 'Final Project Arrived!' : 'Tugas Akhir Tiba!',
        message: isZh ? '毕业大作业已经送达书桌！切记有 85% 冲刺法则，循序渐进地积累专业知识吧。' : isJa ? '卒業課題が机に届きました！85%ルールを念頭に置き、少しずつ理解度を積み上げていきましょう。' : isEs ? '¡La Tesis ya está en tu mesa de estudio! Recuerda la Regla del 85%, avanza en la comprensión poco a poco.' : isEn ? 'The Final Project has hit your study desk! Remember the 85% Rule, build understanding steadily.' : 'Tugas Akhir sudah masuk meja belajar! Ingat ada Aturan 85%, cicil pemahaman materinya pelan-pelan.',
      };
    }
  }

  // 8. Tips Khusus Karakter (Di awal run Cycle 1 babak Pagi atau Siang)
  if (cycle === 1 && (phase === 'Pagi' || phase === 'Siang')) {
    const key = `char-tip-${characterId}`;
    if (!alreadyTriggeredSet.has(key) && ANNA_CHARACTER_TIPS[characterId]) {
      const tip = ANNA_CHARACTER_TIPS[characterId];
      const localizedTip = locale !== 'id' ? ANNA_CHARACTER_TIPS_I18N[characterId]?.[locale] : null;
      return {
        id: key,
        category: 'character_tip',
        pose: tip.pose,
        title: localizedTip?.title ?? tip.title,
        message: localizedTip?.message ?? tip.message,
      };
    }
  }

  // 9. Saran Potret Kamera Analog untuk Senja saat Energi & Joy prima (di luar Ruminasi)
  if (
    characterId === 'CHR-14' &&
    (run.senjaRuminationTurnsLeft ?? 0) === 0 &&
    (run.senjaFilmRollsLeft ?? 0) > 0 &&
    (run.senjaAlbum?.length ?? 0) < 3 &&
    stats.energy >= 7 &&
    stats.joy >= 7 &&
    stats.stress <= 4
  ) {
    const key = `senja-potret-${cycle}`;
    if (!alreadyTriggeredSet.has(key)) {
      return {
        id: key,
        category: 'potret_tip',
        pose: 'celebrate',
        title: isZh
          ? '绝佳拍摄时机！'
          : isJa
          ? 'ベストショットの好機！'
          : isEs
          ? '¡Momento Ideal para Fotografiar!'
          : isSlang
          ? 'Prime Time for a Snap!'
          : isEn
          ? 'Golden Snapshot Opportunity!'
          : 'Momen Emas untuk Potret!',
        message: isZh
          ? '现在精力与心情都很充沛，压力也很低！趁这个状态按下拍摄键存进相册，之后遇到危机还能安心回溯。'
          : isJa
          ? '今の体力とやる気は絶好調で、ストレスも低めです！この状態を撮影してアルバムに残しておくと、後でピンチのときに安心ですよ。'
          : isEs
          ? 'Tu Energía y Ánimo están en su punto ideal y el estrés está bajo. ¡Aprovecha para fotografiar este momento y guardarlo en el Álbum!'
          : isSlang
          ? 'Your Stamina and Vibe are peaking right now with low Panic! Hit SNAP and save this golden frame into your Album while things look clean.'
          : isEn
          ? 'Your Energy and Joy are in great shape right now! Take a quick SNAP to save this golden moment into your Album for later.'
          : 'Energi dan Joy lagi bagus banget sekarang! Yuk ambil POTRET babak ini buat disimpan ke Album jaga-jaga kalau nanti butuh balik.',
      };
    }
  }

  return null;
};
