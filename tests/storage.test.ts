import { describe, it, expect } from 'vitest';
import { createMemoryStorage } from '../src/storage/memory.js';

describe('memory storage', () => {
  it('returns null by default', () => {
    const s = createMemoryStorage();
    expect(s.get()).toBeNull();
  });

  it('stores and retrieves value', () => {
    const s = createMemoryStorage();
    s.set('tr');
    expect(s.get()).toBe('tr');
  });

  it('accepts initial value', () => {
    const s = createMemoryStorage('ru');
    expect(s.get()).toBe('ru');
  });

  it('overwrites value', () => {
    const s = createMemoryStorage('en');
    s.set('tr');
    expect(s.get()).toBe('tr');
  });
});
