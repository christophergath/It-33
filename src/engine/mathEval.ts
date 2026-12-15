/**
 * Pure, safe recursive-descent arithmetic parser for the FISI pocket calculator.
 * Supports +, -, *, /, ^, parentheses, unary +/-, decimals, sqrt()/√, ²,
 * and intuitive pocket-calculator percentages (%):
 *   - 200 + 19%  -> 200 + (200 * 0.19) = 238
 *   - 1000 - 15% -> 1000 - (1000 * 0.15) = 850
 *   - 250 * 20%  -> 250 * 0.20 = 50
 *   - 50 / 20%   -> 50 / 0.20 = 250
 *   - 19%        -> 0.19
 * Zero eval() or Function().
 */

interface ParsedValue {
  value: number;
  isPercent: boolean;
}

export function evaluateMathExpression(raw: string): number | null {
  const input = raw
    .replace(/×/g, '*')
    .replace(/·/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/,/g, '.')
    .replace(/²/g, '^2')
    .replace(/√/g, 'sqrt')
    .replace(/\s+/g, '')
    .toLowerCase();

  if (!input || input.length > 120) return null;
  if (!/^[0-9+\-*/^().%a-z]+$/.test(input)) return null;

  let pos = 0;

  const peek = () => input[pos];
  const consume = () => input[pos++];

  function parseExpression(): number | null {
    const firstTerm = parseTerm();
    if (firstTerm === null) return null;
    let left = firstTerm.isPercent ? firstTerm.value / 100 : firstTerm.value;

    while (peek() === '+' || peek() === '-') {
      const op = consume();
      const rightTerm = parseTerm();
      if (rightTerm === null) return null;
      const delta = rightTerm.isPercent ? left * (rightTerm.value / 100) : rightTerm.value;
      left = op === '+' ? left + delta : left - delta;
    }
    return left;
  }

  function parseTerm(): ParsedValue | null {
    const first = parsePowerWithPercent();
    if (first === null) return null;

    if (peek() !== '*' && peek() !== '/') {
      return first;
    }

    let left = first.isPercent ? first.value / 100 : first.value;
    while (peek() === '*' || peek() === '/') {
      const op = consume();
      const right = parsePowerWithPercent();
      if (right === null) return null;
      const rightVal = right.isPercent ? right.value / 100 : right.value;
      if (op === '/') {
        if (rightVal === 0) return null;
        left = left / rightVal;
      } else {
        left = left * rightVal;
      }
    }
    return { value: left, isPercent: false };
  }

  function parsePowerWithPercent(): ParsedValue | null {
    const val = parsePower();
    if (val === null) return null;
    if (peek() === '%') {
      consume();
      // Reject ambiguous double-percent like 50%%
      if (peek() === '%') return null;
      return { value: val, isPercent: true };
    }
    return { value: val, isPercent: false };
  }

  function parsePower(): number | null {
    const base = parseUnary();
    if (base === null) return null;
    if (peek() === '^') {
      consume();
      const exp = parsePower();
      if (exp === null) return null;
      const result = Math.pow(base, exp);
      return Number.isFinite(result) ? result : null;
    }
    return base;
  }

  function parseUnary(): number | null {
    if (peek() === '+') {
      consume();
      return parseUnary();
    }
    if (peek() === '-') {
      consume();
      const val = parseUnary();
      return val === null ? null : -val;
    }
    return parsePrimary();
  }

  function parsePrimary(): number | null {
    if (input.startsWith('sqrt', pos)) {
      pos += 4;
      let inner: number | null;
      if (peek() === '(') {
        consume();
        inner = parseExpression();
        if (inner === null || peek() !== ')') return null;
        consume();
      } else {
        inner = parsePrimary();
      }
      if (inner === null || inner < 0) return null;
      const root = Math.sqrt(inner);
      return Number.isFinite(root) ? root : null;
    }

    if (peek() === '(') {
      consume();
      const val = parseExpression();
      if (val === null || peek() !== ')') return null;
      consume();
      return val;
    }

    const start = pos;
    let hasDot = false;
    while (pos < input.length && ((input[pos] >= '0' && input[pos] <= '9') || input[pos] === '.')) {
      if (input[pos] === '.') {
        if (hasDot) return null;
        hasDot = true;
      }
      pos++;
    }
    if (pos === start) return null;
    const num = Number(input.slice(start, pos));
    return Number.isFinite(num) ? num : null;
  }

  const result = parseExpression();
  if (result === null || pos !== input.length || !Number.isFinite(result)) {
    return null;
  }
  const rounded = Math.round(result * 1_000_000) / 1_000_000;
  return Object.is(rounded, -0) ? 0 : rounded;
}
