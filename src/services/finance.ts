export interface FinanceInput { price: number; downPayment: number; annualRate: number; months: number; processingFee?: number; upfrontCharges?: number }
export interface PaymentRow { month: number; payment: number; principal: number; interest: number; balance: number }

export function calculateFinance(input: FinanceInput) {
  const { price, downPayment, annualRate, months, processingFee = 0, upfrontCharges = 0 } = input;
  if (price <= 0 || downPayment < 0 || downPayment > price || annualRate < 0 || !Number.isInteger(months) || months <= 0) throw new Error('Invalid finance inputs');
  const principal = price - downPayment + processingFee;
  const rate = annualRate / 1200;
  const payment = rate === 0 ? principal / months : principal * rate * (1 + rate) ** months / ((1 + rate) ** months - 1);
  let balance = principal;
  const schedule: PaymentRow[] = [];
  for (let month = 1; month <= months; month += 1) {
    const interest = balance * rate;
    const principalPaid = month === months ? balance : Math.min(payment - interest, balance);
    const actualPayment = principalPaid + interest;
    balance = Math.max(0, balance - principalPaid);
    schedule.push({ month, payment: actualPayment, principal: principalPaid, interest, balance });
  }
  const totalPayments = schedule.reduce((sum, row) => sum + row.payment, 0);
  return { principal, monthlyPayment: payment, schedule, totalInterest: totalPayments - principal, totalCost: totalPayments + downPayment + upfrontCharges };
}

export function ownershipAnnual(depreciation: number, insurance: number, maintenance: number, energy: number, registration: number) {
  if ([depreciation, insurance, maintenance, energy, registration].some((v) => v < 0)) throw new Error('Costs cannot be negative');
  return depreciation + insurance + maintenance + energy + registration;
}
