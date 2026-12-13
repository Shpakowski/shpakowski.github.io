import { describe, it, expect } from 'vitest';
import { getThemeForSkill } from './theme';

describe('getThemeForSkill', () => {
  it('returns theme for exact match', () => {
    expect(typeof getThemeForSkill('react')).toBe('object');
  });

  it('returns theme for partial match', () => {
    expect(typeof getThemeForSkill('react native')).toBe('object');
  });

  it('returns theme from fallback map', () => {
    expect(typeof getThemeForSkill('go')).toBe('object');
    expect(typeof getThemeForSkill('vite')).toBe('object');
  });

  it('returns theme for Agentic Factory and macOS skills', () => {
    expect(getThemeForSkill('Swift 6.4')).not.toBeNull();
    expect(getThemeForSkill('Context Graph')).not.toBeNull();
    expect(getThemeForSkill('MCP (OAuth 2.1)')).not.toBeNull();
    expect(getThemeForSkill('Seatbelt & Linux Micro-VM')).not.toBeNull();
    expect(getThemeForSkill('Golden Evals')).not.toBeNull();
  });

  it('returns null for unknown skills', () => {
    expect(getThemeForSkill('unknown_technology')).toBeNull();
  });
});
