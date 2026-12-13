/**
 * Pure, safe recursive-descent arithmetic parser for the FISI pocket calculator.
 * Supports +, -, *, /, ^, parentheses, unary +/-, and decimals — zero eval() or Function().
 */
export function evaluateMathExpression(raw: string): number | null {
  const input = raw
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/,/g, '.')
    .replace(/\s+/g, '');

  if (!input || input.length > 80) return null;
  if (!/^[0-9+\-*/^().]+$/.test(input)) return null;

  let pos = 0;

  const peek = () => input[pos];
  const consume = () => input[pos++];

  function parseExpression(): number | null {
    let left = parseTerm();
    if (left === null) return null;
    while (peek() === '+' || peek() === '-') {
      const op = consume();
      const right = parseTerm();
      if (right === null) return null;
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseTerm(): number | null {
    let left = parsePower();
    if (left === null) return null;
    while (peek() === '*' || peek() === '/') {
      const op = consume();
      const right = parsePower();
      if (right === null) return null;
      if (op === '/') {
        if (right === 0) return null;
        left = left / right;
      } else {
        left = left * right;
      }
    }
    return left;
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
  return Math.round(result * 1_000_000) / 1_000_000;
}
