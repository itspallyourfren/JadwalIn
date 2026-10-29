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
    expect(resSiang.deltaEnergy).toBe(5 + 4) // 9
    expect(resSiang.deltaStress).toBe(-3 - 2) // -5
    expect(resSiang.bonusNote).toContain('Bonus Siang')
  })

  it('applies Malam multiplier and sleep flag for IST_02 Tidur Nyenyak', () => {
    // Mock RNG to pick IST_02 (cumulative weight between 35 and 55 out of 265 -> 45 / 265 ~ 0.17)
    const mockRng = () => 0.17
    const resMalam = rollRandomRest('Malam', mockRng)
    expect(resMalam.rest.id).toBe('IST_02')
    expect(resMalam.tookSleepRest).toBe(true)
    expect(resMalam.deltaEnergy).toBe(15) // 10 * 1.5
    expect(resMalam.deltaStress).toBe(-9) // -6 * 1.5
    expect(resMalam.bonusNote).toContain('Tidur Nyenyak Malam')
  })

  it('rolls IST_08 Membaca Novel Ringan and provides bonus note', () => {
    // IST_08 is at index 7 (weights in Malam: 35+20+10+20+35+20+10+20+20+35+20+20 = 265, IST_08 is 150..170 -> ~0.60)
    const mockRng = () => 0.60
    const res = rollRandomRest('Malam', mockRng)
    expect(res.rest.id).toBe('IST_08')
    expect(res.rest.understanding).toBe(4)
    expect(res.deltaEnergy).toBe(4)
    expect(res.deltaJoy).toBe(5)
    expect(res.deltaStress).toBe(-4)
    expect(res.bonusNote).toContain('Membaca Novel Ringan')
  })

  it('rolls IST_09..IST_12 negative rests at any phase with dynamic rarity weight boost (IST_09 at Siang, IST_10 at Malam)', () => {
    expect(getRestWeight({ id: 'IST_09', rarity: 'Sedang' } as any, 'Pagi')).toBe(20)
    expect(getRestWeight({ id: 'IST_09', rarity: 'Sedang' } as any, 'Siang')).toBe(35) // Tinggi
    expect(getRestWeight({ id: 'IST_10', rarity: 'Sedang' } as any, 'Siang')).toBe(20)
    expect(getRestWeight({ id: 'IST_10', rarity: 'Sedang' } as any, 'Malam')).toBe(35) // Tinggi

    // Roll IST_09 at Siang (weight range in Siang: 35+20+10+20+35+20+0(IST_07)+20 = 160 before IST_09, total = 160+35+20+20+20 = 255 -> 170/255 ~ 0.67)
    const res09 = rollRandomRest('Siang', () => 0.67)
    expect(res09.rest.id).toBe('IST_09')
    expect(res09.deltaEnergy).toBe(-1)
    expect(res09.deltaJoy).toBe(-2)
    expect(res09.deltaStress).toBe(3)

    // Roll IST_10 at Pagi (160+20 = 180..200 out of 240 -> 190/240 ~ 0.79)
    const res10 = rollRandomRest('Pagi', () => 0.79)
    expect(res10.rest.id).toBe('IST_10')
    expect(res10.deltaEnergy).toBe(-3)
    expect(res10.deltaJoy).toBe(3)
    expect(res10.deltaStress).toBe(3)

    // Roll IST_11 at Sore (200..220 out of 240 -> 210/240 ~ 0.875)
    const res11 = rollRandomRest('Sore', () => 0.875)
    expect(res11.rest.id).toBe('IST_11')
    expect(res11.deltaEnergy).toBe(-2)
    expect(res11.deltaJoy).toBe(2)
    expect(res11.deltaStress).toBe(1)

    // Roll IST_12 at Malam (last item -> 0.98)
    const res12 = rollRandomRest('Malam', () => 0.98)
    expect(res12.rest.id).toBe('IST_12')
    expect(res12.deltaEnergy).toBe(-3)
    expect(res12.deltaJoy).toBe(1)
    expect(res12.deltaStress).toBe(2)
  })

  it('applies character rest traits for Raden, Nirmala, Divan, and Sheva', () => {
    // IST_06 Nongkrong (base energy 5, joy 6, stress -5)
    // Total weight in Malam = 265. IST_06 is at 120..140 -> 130 / 265 ~ 0.49
    const mockRngNongkrong = () => 0.49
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

    // IST_03 in Pagi is at 55..65 out of 240 -> 60 / 240 = 0.25
    const mockRngKebablasan = () => 0.25 // picks IST_03 (base joy -3)
    const resShevaKebablasan = rollRandomRest('Pagi', mockRngKebablasan, 'CHR-06')
    expect(resShevaKebablasan.deltaJoy).toBe(3) // Sheva kebablasan gives +3 joy
    expect(resShevaKebablasan.bonusNote).toContain('[Sheva]')
  })

  it('enforces emergency stress floor when currentStress >= 8', () => {
    // Pick IST_03 (Tidur Kebablasan, base stress +5) at Pagi (0.25)
    const mockRng = () => 0.25
    const res = rollRandomRest('Pagi', mockRng, undefined, 9)
    expect(res.deltaStress).toBe(-2)
    expect(res.bonusNote).toContain('[Darurat Stres]')
  })
})
