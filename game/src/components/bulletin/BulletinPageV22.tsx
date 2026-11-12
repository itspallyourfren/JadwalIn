// src/components/bulletin/BulletinPageV22.tsx - Tab Halaman Edisi 2.2 (158 Piagam Prestasi Mahasiswa)
import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Sparkles, Zap, CheckCircle2 } from 'lucide-react';
import { useSettingsStore } from '../../store/useSettingsStore';

export const BulletinPageV22: React.FC = () => {
  const locale = useSettingsStore((s) => s.locale);

  const getHighlights = () => {
    switch (locale) {
      case 'ja':
        return [
          {
            tier: 'ブロンズ',
            count: 31,
            badgeBg: 'bg-[#FEF3C7]',
            badgeText: 'text-[#B45309]',
            badgeBorder: 'border-[#FCD34D]',
            title: '勉学の第一歩と基礎構築',
            desc: '健康的な学習習慣の定着：新テクニックの試行、早めの課題着手、適切な休息。',
            examples: ['キャンパスの第一歩', 'パニック前の前倒し', 'ひと休み'],
          },
          {
            tier: 'シルバー',
            count: 74,
            badgeBg: 'bg-[#F1F5F9]',
            badgeText: 'text-[#475569]',
            badgeBorder: 'border-[#CBD5E1]',
            title: '継続力と時間管理',
            desc: '学習コンボの確立、気力(Joy)の維持、先延ばし克服への賞賛。',
            examples: ['学習リズムの達人', '有言実行', '誘惑の撃退'],
          },
          {
            tier: 'ゴールド',
            count: 38,
            badgeBg: 'bg-[#FEF9C3]',
            badgeText: 'text-[#854D0E]',
            badgeBorder: 'border-[#FACC15]',
            title: '強靭な精神と卓越した学業成績',
            desc: '最高峰の学術名誉：IPK 4.00満点、無遅刻無欠席、極限ストレスからの生還。',
            examples: ['理想の成績表 (IPK 4.00)', '皆勤賞', 'バーンアウト回避'],
          },
        ];
      case 'zh':
        return [
          {
            tier: '青铜',
            count: 31,
            badgeBg: 'bg-[#FEF3C7]',
            badgeText: 'text-[#B45309]',
            badgeBorder: 'border-[#FCD34D]',
            title: '初入校园与夯实根基',
            desc: '在养成健康学习习惯时授予：尝试全新技巧、夜幕降临前稳步推进作业，以及规律休息。',
            examples: ['初入大学第一步', '忙而不慌稳推进', '适时小憩'],
          },
          {
            tier: '白银',
            count: 74,
            badgeBg: 'bg-[#F1F5F9]',
            badgeText: 'text-[#475569]',
            badgeBorder: 'border-[#CBD5E1]',
            title: '持之以恒与时间管理',
            desc: '表彰能够严格兑现学习承诺的学子：灵活组合学习技巧、平稳维持学习热情(Joy)，告别拖延症。',
            examples: ['学习节奏大师', '言出必行重信守', '破除一切干扰'],
          },
          {
            tier: '黄金',
            count: 38,
            badgeBg: 'bg-[#FEF9C3]',
            badgeText: 'text-[#854D0E]',
            badgeBorder: 'border-[#FACC15]',
            title: '抗压韧性与卓越学业',
            desc: '崇高的学术荣誉勋章：4.00大满贯绩点、出勤率100%全勤无旷课，以及在高压逆境中突破重围。',
            examples: ['理想成绩单 (GPA 4.00)', '全勤模范生', '绝境反弹逃离过载'],
          },
        ];
      case 'es-MX':
        return [
          {
            tier: 'Bronce',
            count: 31,
            badgeBg: 'bg-[#FEF3C7]',
            badgeText: 'text-[#B45309]',
            badgeBorder: 'border-[#FCD34D]',
            title: 'Primeros Pasos y Bases de Estudio',
            desc: 'Otorgado al formar hábitos saludables: probar nuevas técnicas, avanzar tareas antes de la noche y descansar a tiempo.',
            examples: ['Primer Paso en el Campus', 'Avanzar Antes del Pánico', 'Descanso Oportuno'],
          },
          {
            tier: 'Plata',
            count: 74,
            badgeBg: 'bg-[#F1F5F9]',
            badgeText: 'text-[#475569]',
            badgeBorder: 'border-[#CBD5E1]',
            title: 'Consistencia y Gestión del Tiempo',
            desc: 'Para quienes mantienen su compromiso: combinar técnicas de estudio, mantener el Joy estable y evitar la procrastinación.',
            examples: ['Experto del Ritmo', 'Compromiso Cumplido', 'Superar Distracciones'],
          },
          {
            tier: 'Oro',
            count: 38,
            badgeBg: 'bg-[#FEF9C3]',
            badgeText: 'text-[#854D0E]',
            badgeBorder: 'border-[#FACC15]',
            title: 'Resiliencia Mental y Excelencia',
            desc: 'Gran honor académico: GPA de 4.00 perfecto, asistencia impecable sin faltas y salir de zonas de alto estrés.',
            examples: ['Expediente Soñado (GPA 4.00)', 'Asistencia Perfecta', 'Superar el Burnout'],
          },
        ];
      case 'en':
      case 'en-slang':
        return [
          {
            tier: 'Bronze',
            count: 31,
            badgeBg: 'bg-[#FEF3C7]',
            badgeText: 'text-[#B45309]',
            badgeBorder: 'border-[#FCD34D]',
            title: 'First Steps & Study Foundations',
            desc: 'Awarded as you build healthy study habits: trying new techniques, pacing assignments before nightfall, and taking timely breaks.',
            examples: ['First Steps on Campus', 'Pacing Before Panic', 'Quick Recharge'],
          },
          {
            tier: 'Silver',
            count: 74,
            badgeBg: 'bg-[#F1F5F9]',
            badgeText: 'text-[#475569]',
            badgeBorder: 'border-[#CBD5E1]',
            title: 'Consistency & Time Management',
            desc: 'Celebrates students who stick to commitments: stringing study combos, keeping Joy steady, and staying procrastination-free.',
            examples: ['Rhythm Master', 'Pact Kept', 'Dodging Distractions'],
          },
          {
            tier: 'Gold',
            count: 38,
            badgeBg: 'bg-[#FEF9C3]',
            badgeText: 'text-[#854D0E]',
            badgeBorder: 'border-[#FACC15]',
            title: 'Mental Resilience & Academic Excellence',
            desc: 'High academic distinction: flawless 4.00 GPA, perfect attendance record, and enduring resilience under peak stress.',
            examples: ['Dream Transcript (4.00 GPA)', 'Flawless Attendance', 'Burnout Escape'],
          },
        ];
      default:
        return [
          {
            tier: 'Perunggu',
            count: 31,
            badgeBg: 'bg-[#FEF3C7]',
            badgeText: 'text-[#B45309]',
            badgeBorder: 'border-[#FCD34D]',
            title: 'Langkah Awal & Fondasi Belajar',
            desc: 'Diberikan saat kamu mulai membentuk kebiasaan belajar sehat: mencoba teknik baru, mencicil tugas sebelum malam, dan istirahat tepat waktu.',
            examples: ['Langkah Pertama di Kampus', 'Mencicil Sebelum Panik', 'Rehat Sejenak'],
          },
          {
            tier: 'Perak',
            count: 74,
            badgeBg: 'bg-[#F1F5F9]',
            badgeText: 'text-[#475569]',
            badgeBorder: 'border-[#CBD5E1]',
            title: 'Konsistensi & Manajemen Waktu',
            desc: 'Apresiasi bagi yang berhasil mengikat komitmen: memadukan kombo teknik belajar, menjaga semangat (Joy) tetap stabil, dan bebas prokrastinasi.',
            examples: ['Ahli Ritme Belajar', 'Komitmen Ditepati', 'Tangkas Atasi Distraksi'],
          },
          {
            tier: 'Emas',
            count: 38,
            badgeBg: 'bg-[#FEF9C3]',
            badgeText: 'text-[#854D0E]',
            badgeBorder: 'border-[#FACC15]',
            title: 'Ketahanan Mental & Prestasi Unggul',
            desc: 'Gelar kehormatan akademik tinggi: IPK 4.00 bulat, presensi sempurna tanpa bolos, serta ketahanan mental keluar dari zona stres tinggi.',
            examples: ['Transkrip Idaman (IPK 4.00)', 'Presensi Paripurna', 'Lolos dari Jurang Burnout'],
          },
        ];
    }
  };

  const highlights = getHighlights();

  return (
    <motion.div
      key="page-v22"
      initial={{ opacity: 0, x: 18, rotate: 0.4 }}
      animate={{ opacity: 1, x: 0, rotate: 0 }}
      exit={{ opacity: 0, x: -18, rotate: -0.4 }}
      transition={{ duration: 0.2 }}
      className="h-full grid grid-cols-12 gap-4 pr-1 overflow-hidden"
    >
      <div className="col-span-5 bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-4.5 flex flex-col justify-between gap-3 shadow-md overflow-hidden">
        <div className="space-y-2">
          <div className="flex items-center justify-between border-b-2 border-[#D4C3A3] pb-2">
            <span className="px-2.5 py-0.5 rounded-md bg-[#FEF3C7] text-[#B45309] border border-[#FCD34D] text-xs font-black uppercase tracking-wider flex items-center gap-1">
              <Trophy size={13} /> {locale === 'id' ? 'EDISI 2.2 RESMI' : locale === 'ja' ? '公式エディション 2.2' : locale === 'zh' ? '官方版本 2.2' : locale === 'es-MX' ? 'EDICIÓN 2.2 OFICIAL' : 'OFFICIAL EDITION 2.2'}
            </span>
            <span className="text-xs font-black text-[#7A583A] uppercase">
              {locale === 'id' ? 'Buku Prestasi Mahasiswa' : locale === 'ja' ? '学生実績アチーブメントブック' : locale === 'zh' ? '学生成就荣誉簿' : locale === 'es-MX' ? 'Libro de Logros Estudiantiles' : 'Student Achievement Compendium'}
            </span>
          </div>
          <h3 className="text-xl font-black text-[#3D2614] leading-tight">
            {locale === 'id' ? '158 Piagam Prestasi Mahasiswa Resmi Disahkan Rektorat!' :
             locale === 'ja' ? '158項目の学生表彰・学長公認発効！' :
             locale === 'zh' ? '158项学生荣誉表彰获校务处正式批准！' :
             locale === 'es-MX' ? '¡158 Reconocimientos Estudiantiles Oficiales Aprobados por Rectoría!' :
             '158 Official Student Achievements Ratified by Rectorate!'}
          </h3>
          <p className="text-sm font-semibold text-[#5C3D24] leading-relaxed">
            {locale === 'id' ? 'Setiap keringat dan perjuanganmu mencicil tugas kini punya catatan resminya. Mulai dari kebiasaan kecil sebelum malam hingga rekor IPK 4.00, seluruh langkahmu dihargai setimpal.' :
             locale === 'ja' ? '日々の課題の積み重ねや学習努力がすべて公式記録として称えられます。夜更かし前の小さな習慣からIPK 4.00の偉業まで、すべての歩みに報奨を。' :
             locale === 'zh' ? '每一份默默攻克作业的汗水如今都有了正式记录。从早于夜晚完成作业的自律习惯，到破纪录的4.00满绩，每一步成长都值得被铭记与奖赏。' :
             locale === 'es-MX' ? 'Cada gota de sudor y esfuerzo al avanzar tus tareas ahora tiene registro oficial. Desde pequeños hábitos antes de la noche hasta un GPA récord de 4.00, todos tus pasos son reconocidos.' :
             'Every drop of sweat and incremental progress on your assignments now has an official record. From small habits before nightfall to a stellar 4.00 GPA, every achievement is rewarded.'}
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="bg-[#FFFBEB] border-2 border-[#D4C3A3] rounded-xl p-3 space-y-0.5">
            <span className="text-xs font-black uppercase tracking-wider text-[#B45309] flex items-center gap-1.5">
              <Sparkles size={13} /> {locale === 'id' ? '01 · 4 KASTA TIER PIAGAM' : locale === 'ja' ? '01 · 4段階の栄誉ランク' : locale === 'zh' ? '01 · 4大荣誉阶梯' : locale === 'es-MX' ? '01 · 4 NIVELES DE RECONOCIMIENTO' : '01 · 4 REPUTATION TIERS'}
            </span>
            <p className="text-xs font-semibold text-[#3D2614] leading-snug">
              {locale === 'id' ? (
                <>Terbagi rapi atas <strong>Perunggu (31)</strong>, <strong>Perak (74)</strong>, <strong>Emas (38)</strong>, dan <strong>Paripurna (15)</strong> untuk 100% kepuasan pemain.</>
              ) : locale === 'ja' ? (
                <><strong>ブロンズ (31)</strong>、<strong>シルバー (74)</strong>、<strong>ゴールド (38)</strong>、そして<strong>至高 (15)</strong> の4階級。</>
              ) : locale === 'zh' ? (
                <>精细划分为 <strong>青铜 (31)</strong>、<strong>白银 (74)</strong>、<strong>黄金 (38)</strong> 与 <strong>至臻 (15)</strong> 4大阶梯。</>
              ) : locale === 'es-MX' ? (
                <>Dividido en <strong>Bronce (31)</strong>, <strong>Plata (74)</strong>, <strong>Oro (38)</strong> y <strong>Supremo (15)</strong>.</>
              ) : (
                <>Neatly split across <strong>Bronze (31)</strong>, <strong>Silver (74)</strong>, <strong>Gold (38)</strong>, and <strong>Paragon (15)</strong>.</>
              )}
            </p>
          </div>

          <div className="bg-[#EFF6FF] border-2 border-[#93C5FD] rounded-xl p-3 space-y-0.5">
            <span className="text-xs font-black uppercase tracking-wider text-[#1D4ED8] flex items-center gap-1.5">
              <Zap size={13} /> {locale === 'id' ? '02 · NOTIFIKASI SEKETIKA (TOAST)' : locale === 'ja' ? '02 · リアルタイム通知（トースト）' : locale === 'zh' ? '02 · 实时横幅通知' : locale === 'es-MX' ? '02 · NOTIFICACIÓN INSTANTÁNEA (TOAST)' : '02 · INSTANT TOAST NOTIFICATIONS'}
            </span>
            <p className="text-xs font-semibold text-[#3D2614] leading-snug">
              {locale === 'id' ? 'Spanduk piagam melayang otomatis di layar saat aksi belajarmu memenuhi syarat tanpa memotong alur konsentrasi bermainmu.' :
               locale === 'ja' ? 'プレイ中の集中を途切れさせることなく、条件達成と同時に画面上部へ表彰バナーがポップアップ。' :
               locale === 'zh' ? '当学习行动达成解锁条件时，荣誉浮动横幅将自动轻盈弹出，完全不打断你的深度专注。' :
               locale === 'es-MX' ? 'Banners emergentes automáticos al cumplir requisitos sin cortar tu flujo de concentración.' :
               'Achievement banners float in gracefully when prerequisites are met without breaking your gameplay focus.'}
            </p>
          </div>

          <div className="bg-[#F0FDF4] border-2 border-[#86EFAC] rounded-xl p-3 space-y-0.5">
            <span className="text-xs font-black uppercase tracking-wider text-[#166534] flex items-center gap-1.5">
              <CheckCircle2 size={13} /> {locale === 'id' ? '03 · REKONSILIASI MASA LALU OTOMATIS' : locale === 'ja' ? '03 · 過去学期データの自動反映' : locale === 'zh' ? '03 · 历史档案自动核验追溯' : locale === 'es-MX' ? '03 · RECONCILIACIÓN HISTÓRICA AUTOMÁTICA' : '03 · RETROACTIVE AUTO-RECONCILIATION'}
            </span>
            <p className="text-xs font-semibold text-[#3D2614] leading-snug">
              {locale === 'id' ? 'Seluruh lembar KHS semester lampau langsung dipindai otomatis begitu game dibuka untuk memberikan piagam yang sudah berhak kamu miliki!' :
               locale === 'ja' ? 'ゲーム起動時に過去の成績表を自動スキャンし、すでに条件を満たしている表彰状を即座に授与！' :
               locale === 'zh' ? '启动游戏时将自动快速扫描历届学期成绩单，免去重复刷关，直接为你补发全部应得的荣誉表彰！' :
               locale === 'es-MX' ? '¡Escaneo automático de tus boletas de semestres anteriores al abrir el juego para otorgar tus medallas merecidas!' :
               'Past semester transcripts are scanned automatically on launch, granting you every achievement you rightfully earned!'}
            </p>
          </div>
        </div>
      </div>

      <div className="col-span-7 bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-4.5 flex flex-col gap-3 shadow-md overflow-hidden">
        <div className="flex items-center justify-between border-b-2 border-[#D4C3A3] pb-2 shrink-0">
          <span className="text-xs font-black uppercase tracking-wider text-[#3D2614] flex items-center gap-1.5">
            <Trophy size={15} className="text-[#B45309]" />
            <span>{locale === 'id' ? 'SOROTAN 4 KASTA TIER PIAGAM:' : locale === 'ja' ? '4段階の栄誉ランクハイライト:' : locale === 'zh' ? '4大荣誉阶梯核心看点:' : locale === 'es-MX' ? 'DESTACADOS DE LOS 4 NIVELES:' : 'HIGHLIGHTS OF 4 TIERS:'}</span>
          </span>
          <span className="text-xs font-black text-[#7A583A]">
            {locale === 'id' ? '138 DISKRIT + 20 BERTINGKAT' : locale === 'ja' ? '138単発 + 20多段階' : locale === 'zh' ? '138项独立 + 20项进阶' : locale === 'es-MX' ? '138 DISCRETOS + 20 PROGRESIVOS' : '138 DISCRETE + 20 PROGRESSIVE'}
          </span>
        </div>

        <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar space-y-2.5">
          {highlights.map((hl) => (
            <div
              key={hl.tier}
              className="rounded-2xl border-2 border-[#D4C3A3] bg-[#F5EFE6] p-3 flex flex-col gap-1.5 hover:border-[#8C6D53] transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-lg border text-xs font-black uppercase tracking-wider ${hl.badgeBg} ${hl.badgeText} ${hl.badgeBorder}`}>
                    {hl.tier} ({hl.count})
                  </span>
                  <h5 className="text-base font-black text-[#3D2614]">{hl.title}</h5>
                </div>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#5C3D24] leading-relaxed">
                {hl.desc}
              </p>
              <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                <span className="text-xs font-bold text-[#8C6D53]">{locale === 'id' ? 'Contoh:' : locale === 'ja' ? '例:' : locale === 'zh' ? '示例:' : locale === 'es-MX' ? 'Ejemplos:' : 'Examples:'}</span>
                {hl.examples.map((ex) => (
                  <span key={ex} className="px-2 py-0.5 rounded-md bg-[#FAF6EE] border border-[#CBB59D] text-xs font-bold text-[#3D2614]">
                    {ex}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#FAF6EE] border-2 border-dashed border-[#8C6D53] rounded-xl p-2.5 flex items-center justify-between gap-3 shrink-0">
          <p className="text-xs font-bold text-[#3D2614]">
            <strong>{locale === 'id' ? 'Akses Penuh:' : locale === 'ja' ? '完全閲覧:' : locale === 'zh' ? '完整探索:' : locale === 'es-MX' ? 'Acceso Completo:' : 'Full Access:'}</strong>{' '}
            {locale === 'id' ? (
              <>Buka <em>Galeri Arsip</em> di Menu Utama untuk melihat Buku Piagam 158 Capaian lengkap beserta progresmu!</>
            ) : locale === 'ja' ? (
              <>メインメニューの<em>「アーカイブギャラリー」</em>から全158項目の表彰状と進捗を確認できます！</>
            ) : locale === 'zh' ? (
              <>前往主菜单的<em>“历史档案”</em>，即可查阅完整的158项荣誉勋章名录与当前解锁进度！</>
            ) : locale === 'es-MX' ? (
              <>Abre la <em>Galería de Archivos</em> en el Menú Principal para ver el Libro de 158 Logros y tu progreso.</>
            ) : (
              <>Open the <em>Archive Gallery</em> in the Main Menu to browse all 158 Achievements and your live completion progress!</>
            )}
          </p>
        </div>
      </div>
    </motion.div>
  );
};
