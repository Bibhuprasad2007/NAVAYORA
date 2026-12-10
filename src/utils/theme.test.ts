import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_THEME, parseStoredTheme, resolveInitialTheme } from './theme';

test('parseStoredTheme accepts valid modes and ignores corrupted values', () => {
  assert.equal(parseStoredTheme('dark'), 'dark');
  assert.equal(parseStoredTheme('light'), 'light');
  assert.equal(parseStoredTheme('sepia'), null);
  assert.equal(parseStoredTheme(null), null);
});

test('resolveInitialTheme prioritizes saved localStorage preference over OS preference', () => {
  assert.equal(
    resolveInitialTheme({
      storedTheme: 'light',
      systemPrefersDark: true,
      systemPrefersLight: false,
    }),
    'light'
  );
  assert.equal(
    resolveInitialTheme({
      storedTheme: 'dark',
      systemPrefersDark: false,
      systemPrefersLight: true,
    }),
    'dark'
  );
});

test('resolveInitialTheme respects OS preference when no saved preference exists and defaults to dark', () => {
  assert.equal(
    resolveInitialTheme({
      storedTheme: null,
      systemPrefersDark: false,
      systemPrefersLight: true,
    }),
    'light'
  );
  assert.equal(
    resolveInitialTheme({
      storedTheme: null,
      systemPrefersDark: true,
      systemPrefersLight: false,
    }),
    'dark'
  );
  assert.equal(
    resolveInitialTheme({
      storedTheme: null,
      systemPrefersDark: false,
      systemPrefersLight: false,
    }),
    DEFAULT_THEME
  );
});
