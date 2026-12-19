const test = require('node:test');
const assert = require('node:assert/strict');
const {
  CATEGORIES, allocateDiscount, categoryFor, discountWithinLimit, installmentAmounts,
  billingDueDate, isPastDue, occurrenceDate, paymentWithinTolerance, totalPayments,
  transferableOverpayment, validIsoDate
} = require('../features-core.js');

test('provides the supported expense categories and safe fallback', () => {
  assert.ok(CATEGORIES.includes('Alimentação'));
  assert.equal(categoryFor('Transporte'), 'Transporte');
  assert.equal(categoryFor('HTML inesperado'), 'Outros');
});

test('validates calendar dates, including month lengths and leap years', () => {
  assert.equal(validIsoDate('2024-02-29'), true);
  assert.equal(validIsoDate('2025-02-29'), false);
  assert.equal(validIsoDate('2025-13-01'), false);
});

test('keeps monthly recurring date anchored to the original day', () => {
  assert.equal(occurrenceDate('2025-01-31', 'monthly', 1), '2025-02-28');
  assert.equal(occurrenceDate('2025-01-31', 'monthly', 2), '2025-03-31');
});

test('calculates weekly and annual occurrences', () => {
  assert.equal(occurrenceDate('2025-01-01', 'weekly', 2), '2025-01-15');
  assert.equal(occurrenceDate('2024-02-29', 'yearly', 1), '2025-02-28');
});

test('sums multiple partial payments for the same person and billing month', () => {
  const payments = [
    { pessoaId: 'ana', mesAno: '2025-01', valorPago: 300 },
    { pessoaId: 'ana', mesAno: '2025-01', valorPago: 100 },
    { pessoaId: 'ana', mesAno: '2025-02', valorPago: 20 },
    { pessoaId: 'bia', mesAno: '2025-01', valorPago: 50 }
  ];
  assert.equal(totalPayments(payments, 'ana', '2025-01'), 400);
  assert.equal(totalPayments([
    { pessoaId: 'ana', mesAno: '2025-01', valorPago: 0.1 },
    { pessoaId: 'ana', mesAno: '2025-01', valorPago: 0.2 }
  ], 'ana', '2025-01'), 0.3);
});

test('rejects a discount larger than the total value of installments being advanced', () => {
  assert.equal(discountWithinLimit(10, 200), true);
  assert.equal(discountWithinLimit(200.01, 200), false);
  assert.equal(discountWithinLimit(-1, 200), false);
});

test('allocates the total discount without making any installment negative', () => {
  assert.deepEqual(allocateDiscount(14, [5, 10]), [5, 9]);
  assert.deepEqual(allocateDiscount(0.01, [0.01, 0.01]), [0.01, 0]);
});

test('splits installments into exact cents and preserves their total', () => {
  assert.deepEqual(installmentAmounts(10, 3), [3.34, 3.33, 3.33]);
  assert.equal(installmentAmounts(10, 3).reduce((sum, amount) => sum + amount, 0), 10);
});

test('keeps the intentional one-real payment tolerance', () => {
  assert.equal(paymentWithinTolerance(-1), true);
  assert.equal(paymentWithinTolerance(-0.5), true);
  assert.equal(paymentWithinTolerance(-1.01), false);
  assert.equal(paymentWithinTolerance(0), false);
});

test('clamps billing due dates to the last day of short months', () => {
  assert.equal(billingDueDate('2025-02', 31), '2025-02-28');
  assert.equal(billingDueDate('2024-02', 31), '2024-02-29');
  assert.equal(billingDueDate('2025-03', 31), '2025-03-31');
});

test('considers a bill overdue only after its due date', () => {
  assert.equal(isPastDue('2025-02-28', '2025-02-28'), false);
  assert.equal(isPastDue('2025-03-01', '2025-02-28'), true);
});

test('carries forward only opted-in payment amounts that exceed the invoice balance', () => {
  assert.equal(transferableOverpayment([
    { valorPago: 300, aplicarExcedente: true },
    { valorPago: 150, aplicarExcedente: true }
  ], 400), 50);
  assert.equal(transferableOverpayment([
    { valorPago: 300 },
    { valorPago: 150, aplicarExcedente: true }
  ], 400), 50);
  assert.equal(transferableOverpayment([{ valorPago: 500 }], 400), 0);
  assert.equal(transferableOverpayment([{ valorPago: 300, aplicarExcedente: true }], 400), 0);
});

test('allocates the invoice balance in payment-date order', () => {
  assert.equal(transferableOverpayment([
    { valorPago: 100, aplicarExcedente: false, dataPagamento: '2025-02-10' },
    { valorPago: 500, aplicarExcedente: true, dataPagamento: '2025-02-01' }
  ], 400), 100);
});
