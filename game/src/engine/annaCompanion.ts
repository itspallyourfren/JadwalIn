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
 * Mendukung lokalisasi penuh ke dalam 6 bahasa dengan gaya bahasa gaul kampus & dialek autentik.
 */
export const evaluateAnnaCompanionSpeech = (
  run: ActiveRunState,
  lastSpeechBabak: { cycle: number; phase: Phase } | null,
  alreadyTriggeredSet: Set<string> = new Set(),
  locale: string = 'id'
): AnnaSpeechEntry | null => {
  const { stats, absenceCount, activeTasks, cycle, phase, characterId } = run;

  const isEnSlang = locale === 'en-slang';
  const isEn = locale === 'en';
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
        title: isZh
          ? '头皮发麻！压力直接爆表！'
          : isJa
          ? '頭パンク寸前警報！'
          : isEs
          ? '¡Alarma Roja! ¡Estrés a Tope!'
          : isEnSlang
          ? 'Brain Totally Fried!'
          : isEn
          ? 'Brain Fried Overload!'
          : 'Kepala Mau Pecah!',
        message: isZh
          ? '脑子都要冒烟起火了！千万别再死扛硬熬通宵了，赶紧歇口气，别直接当场倒下！'
          : isJa
          ? '先輩、脳みそオーバーヒートしてるよ！徹夜で爆死する前に、マジで一旦息抜きして！'
          : isEs
          ? '¡No manches, la cabeza te va a reventar! Ni se te ocurra desvelarte a lo loco; bájale dos rayitas y descansa antes de que truene el cuerpo.'
          : isEnSlang
          ? 'Bro your head is on fire! Do not try to hero-grind an all-nighter, go AFK for a sec before you crash!'
          : isEn
          ? 'Your head is totally burning up! Do not pull an all-nighter, catch a breath before you drop.'
          : 'Kepalamu panas banget! Jangan nekat begadang, luangkan rehat sejenak biar nggak ambyar total.',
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
        title: isZh
          ? '考勤亮红灯！再翘必退学！'
          : isJa
          ? '出席ピンチ！あと1回で退学！'
          : isEs
          ? '¡Faltas en la Línea! ¡Peligro de Expulsión!'
          : isEnSlang
          ? 'Attendance on Thin Ice'
          : isEn
          ? 'Attendance in Danger'
          : 'Presensi Kuliah Goyah',
        message: isZh
          ? '你已经吃了一次旷课警告了！长点心，再敢翘一次课，学校直接就把你勒令退学了！'
          : isJa
          ? 'すでに赤ペン欠席が1個ついてるよ！次サボったら一発で大学クビだからマジで気をつけて！'
          : isEs
          ? '¡Ya te marcaron una falta roja! Aguas, te saltas una clase más y el rector te pone de patitas en la calle.'
          : isEnSlang
          ? 'You already took 1 red strike! Watch out, ditch one more class and dean kicks you straight off campus!'
          : isEn
          ? 'You got 1 red absence warning. Be careful, skipping one more lecture will get you kicked out of campus!'
          : 'Kamu sudah kena 1 tanda presensi merah. Hati-hati ya, bolos sekali lagi bisa langsung dikeluarkan dari kampus!',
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
        title: isZh
          ? '压力值逼近极限！'
          : isJa
          ? '限界ゲージ赤信号！'
          : isEs
          ? '¡Estrés al Límite Máximo!'
          : isEnSlang
          ? 'Stress Peaking Crazy'
          : isEn
          ? 'Stress Redline Approaching'
          : 'Stres Mendekati Batas',
        message: isZh
          ? '压力大得顶不住了！手里要是有解压舒缓的卡或者休息空档，赶紧打出来救命！'
          : isJa
          ? 'ストレスやばい領域入ってるって！癒やし系カードか休憩があるなら、今すぐ使ってリフレッシュしよ！'
          : isEs
          ? 'Traes el estrés por las nubes. Si tienes cartas para alivianar o un momento de descanso, ¡úsalo pero ya!'
          : isEnSlang
          ? 'Stress bar is dangerously redlined! If you got chill cards or break time, hit that button right now.'
          : isEn
          ? 'Your stress level is dangerously high. If you have calming cards or downtime, pop them right now.'
          : 'Tingkat stresmu tinggi banget. Kalau ada kartu penenang pikiran atau waktu leha-leha santai, pakai sekarang yuk.',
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
        title: isZh
          ? '电量只剩格底！'
          : isJa
          ? '体力すっからかん！'
          : isEs
          ? '¡Te Estás Quedando Sin Pila!'
          : isEnSlang
          ? 'Energy Tank Flat Empty'
          : isEn
          ? 'Stamina Running on Empty'
          : 'Tenaga Nyaris Ludes!',
        message: isZh
          ? '体力彻底见底了！趁强力王牌卡牌因为缺体力被锁死之前，快抓紧闭眼回回血！'
          : isJa
          ? 'もうスタミナ限界じゃん！エネルギー切れで強い技がロックされる前に、ちょい休み入れよ！'
          : isEs
          ? 'Casi no te queda gas. Échate una pestañita antes de que tus mejores cartas se queden congeladas por falta de energía.'
          : isEnSlang
          ? 'Tank is bone dry! Go grab a quick rest before your best cards get grayed out from zero energy.'
          : isEn
          ? 'Your stamina is practically zero. Take a breather before your best technique cards get locked from zero energy.'
          : 'Tenagamu tinggal seiprit. Ambil rehat sejenak sebelum kartu teknik andalanmu terkunci karena kekurangan energi.',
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
        title: isZh
          ? '士气血条彻底见底！'
          : isJa
          ? 'モチベ燃え尽き警報！'
          : isEs
          ? '¡El Ánimo Está por los Suelos!'
          : isEnSlang
          ? 'Vibe Tank Below Zero'
          : isEn
          ? 'Morale Fading Fast'
          : 'Semangat Meredup',
        message: isZh
          ? '绩点固然重要，但也别忘了整点乐子！心情归零你可就直接罢课罢工了！'
          : isJa
          ? '単位も大事だけど、推し活とか小休止も挟も？やる気ゼロになったら勉強ボイコットになっちゃうよ！'
          : isEs
          ? 'La carrera importa, ¡pero también necesitas distraerte tantito! Si el Ánimo llega a cero, te vas a ir directo a la huelga estudiantil.'
          : isEnSlang
          ? "Grind is real, but don't lose the plot! Running out of Joy will make your brain completely rage-quit study!"
          : isEn
          ? 'College is important, but do not skip small fun. Running out of Joy will send you straight into a study strike!'
          : 'Kuliah emang penting, tapi jangan lupa hiburan kecil. Joy yang habis bisa bikin kamu mogok nugas lho!',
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
        title: isZh
          ? '今夜收官！大章终局！'
          : isJa
          ? '今夜で締め切り！章ラスト！'
          : isEs
          ? '¡Noche de Cierre de Capítulo!'
          : isEnSlang || isEn
          ? 'Chapter Finale Night'
          : 'Penghujung Bab (Chapter)',
        message: isZh
          ? '今晚是这章的最终夜！明早新课和新大坑作业砸下来之前，麻溜把书桌给收拾利索！'
          : isJa
          ? '今夜がこの章のラストナイト！明日の朝に新しい講義と課題が降ってくる前に、机片付けちゃお！'
          : isEs
          ? '¡Esta noche se acaba el capítulo! Arregla tu mesa de estudio antes de que mañana caigan materias y tareas nuevas.'
          : isEnSlang
          ? 'Tonight is the final night of the chapter! Clean up your desk before brand new classes and tasks drop tomorrow.'
          : isEn
          ? 'Tonight marks the chapter finale! Tidy up your study desk before brand new lectures and tasks land tomorrow morning.'
          : 'Babak malam ini penutup bab kuliah! Rapikan meja belajarmu sebelum sesi kuliah dan tugas baru tiba besok pagi.',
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
        title: isZh
          ? '毕设大BOSS正式空降！'
          : isJa
          ? '卒論ボス降臨！'
          : isEs
          ? '¡Cayó la Tesis Final a la Mesa!'
          : isEnSlang
          ? 'Final Project Dropped!'
          : isEn
          ? 'Final Project Arrived!'
          : 'Tugas Akhir Tiba!',
        message: isZh
          ? '毕业大作业已经砸到书桌上了！牢记85%交差大招，稳扎稳打把理解度一点点啃下来！'
          : isJa
          ? 'ついに卒業課題が机にキタ〜！85%提出ルールを念頭に置き、コツコツ理解度を稼いでいこ！'
          : isEs
          ? '¡La Tesis ya aterrizó en tu escritorio! Acuérdate de la Regla del 85%, vete comiendo la comprensión poco a poco.'
          : isEnSlang
          ? 'The final boss project is live on your desk! Keep that 85% Rule in mind and farm understanding bit by bit.'
          : isEn
          ? 'The Final Project has hit your study desk! Remember the 85% Clutch Rule, build understanding steadily.'
          : 'Tugas Akhir sudah masuk meja belajar! Ingat ada Aturan 85%, cicil pemahaman materinya pelan-pelan ya.',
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

  return null;
};
