import { describe, expect, it } from 'vitest'
import { rollRandomRest } from './rest'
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
    // Mock RNG to pick IST_02 (cumulative weight between 35 and 55 out of 170)
    const mockRng = () => 0.25
    const resMalam = rollRandomRest('Malam', mockRng)
    expect(resMalam.rest.id).toBe('IST_02')
    expect(resMalam.tookSleepRest).toBe(true)
    expect(resMalam.deltaEnergy).toBe(15) // 10 * 1.5
    expect(resMalam.deltaStress).toBe(-9) // -6 * 1.5
    expect(resMalam.bonusNote).toContain('Tidur Nyenyak Malam')
  })

  it('rolls IST_08 Membaca Novel Ringan and provides bonus note', () => {
    // Mock RNG to pick IST_08 (last item, high rng)
    const mockRng = () => 0.95
    const res = rollRandomRest('Malam', mockRng)
    expect(res.rest.id).toBe('IST_08')
    expect(res.rest.understanding).toBe(4)
    expect(res.deltaEnergy).toBe(4)
    expect(res.deltaJoy).toBe(5)
    expect(res.deltaStress).toBe(-4)
    expect(res.bonusNote).toContain('Membaca Novel Ringan')
  })

  it('applies character rest traits for Raden and Nirmala', () => {
    const mockRng = () => 0.01 // picks IST_01
    const resRaden = rollRandomRest('Sore', mockRng, 'CHR-01')
    expect(resRaden.deltaJoy).toBe(4) // 2 base + 2 Raden trait = 4
    expect(resRaden.bonusNote).toContain('[Raden]')

    const resNirmala = rollRandomRest('Pagi', mockRng, 'CHR-02')
    expect(resNirmala.deltaEnergy).toBe(3) // 5 base * 0.5 rounded = 3
    expect(resNirmala.bonusNote).toContain('[Nirmala]')
  })

  it('enforces emergency stress floor when currentStress >= 8', () => {
    // Pick IST_03 (Tidur Kebablasan, base stress +5)
    const mockRng = () => 0.35
    const res = rollRandomRest('Pagi', mockRng, undefined, 9)
    expect(res.deltaStress).toBe(-2)
    expect(res.bonusNote).toContain('[Darurat Stres]')
  })
})
