import { describe, expect, it } from 'vitest'
import { getRestWeight, rollRandomRest } from './rest'
import { createRng } from './rng'

describe('rest engine', () => {
  it('rolls random rest from istirahat pool deterministically', () => {
    const res1 = rollRandomRest('Pagi', createRng(10))
    const res2 = rollRandomRest('Pagi', createRng(10))
    expect(res1.rest.id).toBe(res2.rest.id)
  })

  it('applies Siang bonus for IST_01 Power Nap', () => {
    // Force roll to choose IST_01 (first item, low rng)
    const mockRng = () => 0.01
    const resSiang = rollRandomRest('Siang', mockRng)
    expect(resSiang.rest.id).toBe('IST_01')
    expect(resSiang.deltaEnergy).toBe(5 + 3) // 8
    expect(resSiang.deltaStress).toBe(-3 - 2) // -5
    expect(resSiang.bonusNote).toContain('Bonus Siang')
  })

  it('applies Malam multiplier, +1 Joy bonus, and sleep flag for IST_02 Tidur Nyenyak', () => {
    // Mock RNG to pick IST_02 (cumulative weight between 30 and 50 out of 300 -> 40 / 300 ~ 0.133)
    const mockRng = () => 0.13
    const resMalam = rollRandomRest('Malam', mockRng)
    expect(resMalam.rest.id).toBe('IST_02')
    expect(resMalam.tookSleepRest).toBe(true)
    expect(resMalam.deltaEnergy).toBe(15) // 10 * 1.5
    expect(resMalam.deltaJoy).toBe(5) // 4 + 1 Malam bonus
    expect(resMalam.deltaStress).toBe(-9) // -6 * 1.5
    expect(resMalam.bonusNote).toContain('Tidur Nyenyak Malam')
  })

  it('rolls IST_08 Membaca Novel Ringan and provides bonus note', () => {
    // IST_08 is at index 7 (weights in Malam: 165..185 out of 300 -> 175 / 300 ~ 0.58)
    const mockRng = () => 0.58
    const res = rollRandomRest('Malam', mockRng)
    expect(res.rest.id).toBe('IST_08')
    expect(res.rest.understanding).toBe(4)
    expect(res.deltaEnergy).toBe(4)
    expect(res.deltaJoy).toBe(5)
    expect(res.deltaStress).toBe(-4)
    expect(res.bonusNote).toContain('Membaca Novel Ringan')
  })

  it('rolls IST_09..IST_12 negative rests at any phase with dynamic rarity weight boost (IST_09 at Siang, IST_10 at Malam)', () => {
    expect(getRestWeight({ id: 'IST_09', rarity: 'Sedang' } as any, 'Pagi')).toBe(25)
    expect(getRestWeight({ id: 'IST_09', rarity: 'Sedang' } as any, 'Siang')).toBe(35) // Tinggi
    expect(getRestWeight({ id: 'IST_10', rarity: 'Sedang' } as any, 'Siang')).toBe(25)
    expect(getRestWeight({ id: 'IST_10', rarity: 'Sedang' } as any, 'Malam')).toBe(35) // Tinggi

    // Roll IST_09 at Siang (weight range in Siang: 165..200 out of 280 -> 180/280 ~ 0.64)
    const res09 = rollRandomRest('Siang', () => 0.64)
    expect(res09.rest.id).toBe('IST_09')
    expect(res09.deltaEnergy).toBe(0)
    expect(res09.deltaJoy).toBe(-3)
    expect(res09.deltaStress).toBe(4)

    // Roll IST_10 at Pagi (190..215 out of 270 -> 200/270 ~ 0.74)
    const res10 = rollRandomRest('Pagi', () => 0.74)
    expect(res10.rest.id).toBe('IST_10')
    expect(res10.deltaEnergy).toBe(-2)
    expect(res10.deltaJoy).toBe(3)
    expect(res10.deltaStress).toBe(3)

    // Roll IST_11 at Sore (215..250 out of 270 -> 230/270 ~ 0.85)
    const res11 = rollRandomRest('Sore', () => 0.85)
    expect(res11.rest.id).toBe('IST_11')
    expect(res11.deltaEnergy).toBe(2)
    expect(res11.deltaJoy).toBe(2)
    expect(res11.deltaStress).toBe(1)

    // Roll IST_12 at Malam (280..300 out of 300 -> 0.98)
    const res12 = rollRandomRest('Malam', () => 0.98)
    expect(res12.rest.id).toBe('IST_12')
    expect(res12.deltaEnergy).toBe(-4)
    expect(res12.deltaJoy).toBe(3)
    expect(res12.deltaStress).toBe(2)
  })

  it('applies character rest traits for Raden, Nirmala, Divan, and Sheva', () => {
    // IST_06 Nongkrong (base energy 5, joy 6, stress -5)
    // Total weight in Malam = 300. IST_06 is at 125..145 -> 135 / 300 = 0.45
    const mockRngNongkrong = () => 0.45
    const resRaden = rollRandomRest('Malam', mockRngNongkrong, 'CHR-01')
    expect(resRaden.deltaJoy).toBe(8) // 6 base + 2 Raden trait = 8
    expect(resRaden.bonusNote).toContain('[Raden]')

    const mockRngNap = () => 0.01 // picks IST_01 (base energy 5)
    const resNirmala = rollRandomRest('Pagi', mockRngNap, 'CHR-02')
    expect(resNirmala.deltaEnergy).toBe(2) // 5 base * 0.5 floor = 2
    expect(resNirmala.bonusNote).toContain('[Nirmala]')

    const resDivan = rollRandomRest('Pagi', mockRngNap, 'CHR-05')
    expect(resDivan.deltaEnergy).toBe(7) // 5 base + 2 Divan trait = 7
    expect(resDivan.bonusNote).toContain('[Divan]')

    const resShevaNongkrong = rollRandomRest('Malam', mockRngNongkrong, 'CHR-06')
    expect(resShevaNongkrong.deltaEnergy).toBe(-1) // Sheva nongkrong drains -1 energy
    expect(resShevaNongkrong.bonusNote).toContain('[Sheva]')

    // IST_03 in Pagi is at 50..70 out of 270 -> 60 / 270 ~ 0.22
    const mockRngKebablasan = () => 0.22 // picks IST_03 (base joy -3)
    const resShevaKebablasan = rollRandomRest('Pagi', mockRngKebablasan, 'CHR-06')
    expect(resShevaKebablasan.deltaJoy).toBe(3) // Sheva kebablasan gives +3 joy
    expect(resShevaKebablasan.bonusNote).toContain('[Sheva]')
  })

  it('enforces emergency stress floor when currentStress >= 8', () => {
    // Pick IST_03 (Tidur Kebablasan, base stress +5) at Pagi (0.22)
    const mockRng = () => 0.22
    const res = rollRandomRest('Pagi', mockRng, undefined, 9)
    expect(res.deltaStress).toBe(-2)
    expect(res.bonusNote).toContain('[Darurat Stres]')
  })

  it('doubles Nongkrong (IST_06, IST_07) appearance frequency for Raden (CHR-01)', () => {
    let radenHits = 0
    let otherHits = 0
    const rngA = createRng(999)
    const rngB = createRng(999)
    for (let i = 0; i < 400; i++) {
      const rA = rollRandomRest('Malam', rngA, 'CHR-01')
      const rB = rollRandomRest('Malam', rngB, 'CHR-02')
      if (rA.rest.id === 'IST_06' || rA.rest.id === 'IST_07') radenHits++
      if (rB.rest.id === 'IST_06' || rB.rest.id === 'IST_07') otherHits++
    }
    expect(radenHits).toBeGreaterThan(otherHits)
  })
})
