import { checkAntiMartingaleSessionEnd } from './App';

// Regression: settings keys are suffixed Demo/Real, mode is DEMO/REAL. The
// engine must honor the saved targets, not fall back to the 10% default.
test.each([['DEMO', 'Demo'], ['REAL', 'Real']])('honors saved %s profit and loss targets', (mode, k) => {
  const settings = { [`moneyMgmtStyle${k}`]: 'ANTI_MARTINGALE', [`amProfitTargetPct${k}`]: 25, [`amLossTargetPct${k}`]: 30 };
  const end = sPnl => checkAntiMartingaleSessionEnd(
    { isActive: true, startBalance: 100, sPnl, trades: 2, losses: 0, conLoss: 0, startTime: Date.now() }, mode, settings);
  expect(end(12)).toBeNull();
  expect(end(25)).toBe('AM_PROFIT_TARGET');
  expect(end(-12)).toBeNull();
  expect(end(-30)).toBe('AM_LOSS_TARGET');
});
