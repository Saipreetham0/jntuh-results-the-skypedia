import { describe, expect, it } from 'vitest';
import { promotionRule } from '@/lib/regulations';

describe('promotionRule', () => {
  it('uses the right credit gate for each regulation and semester', () => {
    expect(promotionRule('r22', '2-2')).toContain('48 of the 80');
    expect(promotionRule('r18', '3-1')).toContain('73 of 123');
    expect(promotionRule('r22', '4-1')).toContain('160 credits');
    expect(promotionRule('r18', '4-2')).toContain('160 credits');
    expect(promotionRule('r16', '1-2')).toBeUndefined();
  });
});
