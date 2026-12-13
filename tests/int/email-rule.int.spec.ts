import { describe, expect, it } from 'vitest'
import { isEmail, isFreeMail } from '@/lib/freeMail'

describe('contact form email rule', () => {
  it('takes complete addresses', () => {
    for (const v of ['jane@company.com', 'jane.doe+site@sub.company.co.uk', 'J_D@adrobotics.ae', ' jane@company.com '])
      expect(isEmail(v), v).toBe(true)
  })
  it('refuses incomplete ones', () => {
    for (const v of ['', 'jane', 'jane@', '@company.com', 'jane@company', 'jane@company.', 'jane@.com', 'jane@company.c', 'jane doe@company.com', 'jane@@company.com', 'jane@company..com'])
      expect(isEmail(v), v).toBe(false)
  })
  it('spots personal providers', () => {
    for (const v of ['a@gmail.com', 'a@GMAIL.com', 'a@yahoo.fr', 'a@outlook.ae', 'a@icloud.com']) expect(isFreeMail(v), v).toBe(true)
    for (const v of ['a@company.com', 'a@adrobotics.com']) expect(isFreeMail(v), v).toBe(false)
  })
})
