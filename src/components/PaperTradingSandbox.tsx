import { useState } from 'react';
import {
  FastForward,
  Info,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { AppProgressState, StockCompany } from '../types/finlit';
import { formatINR, getPortfolioTotals } from '../utils/finance';

interface PaperTradingSandboxProps {
  state: AppProgressState;
  stocks: StockCompany[];
  isAutoSimulating: boolean;
  onToggleAutoSimulate: () => void;
  onSimulateNextDay: () => void;
  onExecuteTrade: (
    symbol: string,
    type: 'BUY' | 'SELL',
    quantity: number
  ) => { ok: boolean; message: string };
  onResetSandbox: () => void;
}

function StockPriceChart({ stock }: { stock: StockCompany }) {
  const prices = stock.history;
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const range = Math.max(1, maxPrice - minPrice);

  const width = 560;
  const height = 180;
  const padX = 12;
  const padY = 18;

  const isUp = stock.price >= stock.openPrice;
  const strokeColor = isUp ? '#059669' : '#DC2626';
  const fillStart = isUp ? '#10B981' : '#EF4444';

  const toX = (i: number) =>
    padX + (i / Math.max(1, prices.length - 1)) * (width - padX * 2);
  const toY = (val: number) =>
    height - padY - ((val - minPrice) / range) * (height - padY * 2);

  const linePath = prices
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(p).toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${toX(prices.length - 1).toFixed(1)} ${height - padY} L ${toX(0).toFixed(1)} ${height - padY} Z`;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs text-slate-500 font-mono tabular-nums">
        <span>Period High: {formatINR(maxPrice)}</span>
        <span>Open: {formatINR(stock.openPrice)}</span>
        <span>Period Low: {formatINR(minPrice)}</span>
      </div>
      <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-44 overflow-visible"
          role="img"
          aria-label={`Simulated price chart for ${stock.name}`}
        >
          <defs>
            <linearGradient id={`grad-${stock.symbol}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={fillStart} stopOpacity="0.22" />
              <stop offset="100%" stopColor={fillStart} stopOpacity="0.01" />
            </linearGradient>
          </defs>
          {/* Open price reference dashed line */}
          <line
            x1={padX}
            y1={toY(stock.openPrice)}
            x2={width - padX}
            y2={toY(stock.openPrice)}
            stroke="#CBD5E1"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <path d={areaPath} fill={`url(#grad-${stock.symbol})`} />
          <path
            d={linePath}
            fill="none"
            stroke={strokeColor}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx={toX(prices.length - 1)}
            cy={toY(prices[prices.length - 1])}
            r="5"
            fill={strokeColor}
            stroke="#FFFFFF"
            strokeWidth="2"
          />
        </svg>
      </div>
    </div>
  );
}

export function PaperTradingSandbox({
  state,
  stocks,
  isAutoSimulating,
  onToggleAutoSimulate,
  onSimulateNextDay,
  onExecuteTrade,
  onResetSandbox,
}: PaperTradingSandboxProps) {
  const [selectedSymbol, setSelectedSymbol] = useState<string>(stocks[0].symbol);
  const [orderType, setOrderType] = useState<'BUY' | 'SELL'>('BUY');
  const [quantity, setQuantity] = useState<number>(1);
  const [orderFeedback, setOrderFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const selectedStock = stocks.find((s) => s.symbol === selectedSymbol) ?? stocks[0];
  const currentHolding = state.holdings.find((h) => h.symbol === selectedStock.symbol);
  const heldQty = currentHolding?.quantity ?? 0;

  const portfolio = getPortfolioTotals(state, stocks);

  const dayChange = selectedStock.price - selectedStock.previousClose;
  const dayChangePct = (dayChange / selectedStock.previousClose) * 100;

  const maxBuyable = Math.floor(state.cashBalance / selectedStock.price);
  const maxAllowed = orderType === 'BUY' ? Math.max(1, maxBuyable) : Math.max(1, heldQty);
  const estimatedOrderTotal = selectedStock.price * quantity;

  const canSubmit =
    orderType === 'BUY'
      ? quantity > 0 && estimatedOrderTotal <= state.cashBalance
      : quantity > 0 && quantity <= heldQty;

  const handleSelectStock = (symbol: string) => {
    setSelectedSymbol(symbol);
    setQuantity(1);
    setOrderFeedback(null);
  };

  const handleOrderSubmit = () => {
    const result = onExecuteTrade(selectedStock.symbol, orderType, quantity);
    setOrderFeedback({ ok: result.ok, text: result.message });
    if (result.ok) {
      setQuantity(1);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header + Market Simulation Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1B3B]">
            Paper-Trading Sandbox
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Practice buying and selling recognizable Indian NSE companies with ₹10,000 virtual money — 100% risk-free.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onSimulateNextDay}
            className="px-4 py-2 rounded-xl bg-[#0B1B3B] hover:bg-[#162B54] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors min-h-[40px] whitespace-nowrap"
          >
            <FastForward className="w-4 h-4 text-emerald-400" aria-hidden="true" />
            Next Market Tick
          </button>

          <button
            type="button"
            onClick={onToggleAutoSimulate}
            className={`px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors min-h-[40px] whitespace-nowrap ${
              isAutoSimulating
                ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                : 'border-slate-200 bg-white hover:bg-slate-50 text-[#0B1B3B]'
            }`}
          >
            {isAutoSimulating ? (
              <>
                <Pause className="w-4 h-4" aria-hidden="true" />
                Live Ticks: On
              </>
            ) : (
              <>
                <Play className="w-4 h-4" aria-hidden="true" />
                Auto-Simulate
              </>
            )}
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-[#0B1B3B] text-xs font-semibold inline-flex items-center gap-1.5 min-h-[40px] whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset ₹10,000
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 bg-rose-50 border border-rose-200 rounded-xl px-3 py-1.5">
              <span className="text-xs font-medium text-rose-900">Reset portfolio?</span>
              <button
                type="button"
                onClick={() => {
                  onResetSandbox();
                  setConfirmReset(false);
                  setOrderFeedback({ ok: true, text: 'Sandbox reset to ₹10,000.00 virtual cash.' });
                }}
                className="text-xs font-bold text-rose-700 hover:underline px-1.5 py-1"
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-xs font-medium text-slate-600 hover:text-[#0B1B3B] px-1.5 py-1"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 4-Column Portfolio KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
          <p className="text-xs text-slate-500 font-medium">Total Portfolio Value</p>
          <p className="font-mono text-xl sm:text-2xl font-bold text-[#0B1B3B] tabular-nums mt-1">
            {formatINR(portfolio.totalPortfolioValue)}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
          <p className="text-xs text-slate-500 font-medium">Overall Profit / Loss</p>
          <p
            className={`font-mono text-xl sm:text-2xl font-bold tabular-nums mt-1 ${
              portfolio.totalPnL >= 0 ? 'text-emerald-700' : 'text-rose-600'
            }`}
          >
            {portfolio.totalPnL >= 0 ? '+' : ''}
            {formatINR(portfolio.totalPnL)}
          </p>
          <p
            className={`text-xs font-mono font-semibold tabular-nums mt-0.5 ${
              portfolio.totalPnL >= 0 ? 'text-emerald-700' : 'text-rose-600'
            }`}
          >
            {portfolio.totalPnL >= 0 ? '▲ +' : '▼ '}
            {portfolio.totalPnLPercent.toFixed(2)}% vs ₹10,000 start
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
          <p className="text-xs text-slate-500 font-medium">Invested in Shares</p>
          <p className="font-mono text-xl sm:text-2xl font-bold text-[#0B1B3B] tabular-nums mt-1">
            {formatINR(portfolio.holdingsValue)}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            {state.holdings.length} {state.holdings.length === 1 ? 'company' : 'companies'} held
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
          <p className="text-xs text-slate-500 font-medium">Available Virtual Cash</p>
          <p className="font-mono text-xl sm:text-2xl font-bold text-[#0B1B3B] tabular-nums mt-1">
            {formatINR(state.cashBalance)}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">Ready to invest</p>
        </div>
      </section>

      {/* Main Two-Zone Trading Desk */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Indian NSE Companies Watchlist */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-[#0B1B3B]">
              Sample Indian Companies
            </h2>
            <span className="text-xs text-slate-500">NSE · Simulated</span>
          </div>
          <div className="divide-y divide-slate-100">
            {stocks.map((st) => {
              const isSelected = st.symbol === selectedStock.symbol;
              const diff = st.price - st.previousClose;
              const pct = (diff / st.previousClose) * 100;
              const owned = state.holdings.find((h) => h.symbol === st.symbol)?.quantity ?? 0;

              return (
                <button
                  key={st.symbol}
                  type="button"
                  onClick={() => handleSelectStock(st.symbol)}
                  className={`w-full text-left px-5 py-3.5 flex items-center justify-between gap-3 transition-colors min-h-[60px] ${
                    isSelected ? 'bg-slate-50' : 'bg-white hover:bg-slate-50/70'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-display text-sm font-bold truncate ${
                          isSelected ? 'text-emerald-700' : 'text-[#0B1B3B]'
                        }`}
                      >
                        {st.symbol}
                      </span>
                      {owned > 0 && (
                        <span className="text-xs font-mono text-slate-500">
                          · {owned} owned
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      {st.name} · {st.sector}
                    </p>
                  </div>

                  <div className="text-right shrink-0 tabular-nums">
                    <p className="font-mono text-sm font-semibold text-[#0B1B3B]">
                      {formatINR(st.price)}
                    </p>
                    <p
                      className={`font-mono text-xs font-semibold ${
                        diff >= 0 ? 'text-emerald-700' : 'text-rose-600'
                      }`}
                    >
                      {diff >= 0 ? '+' : ''}
                      {pct.toFixed(2)}%
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Company Chart + Beginner Order Ticket */}
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6">
            {/* Stock Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500 font-medium">
                  {selectedStock.exchange} · {selectedStock.sector} · Beginner Mode
                </p>
                <h2 className="font-display text-2xl font-extrabold text-[#0B1B3B] mt-0.5">
                  {selectedStock.name}{' '}
                  <span className="text-slate-400 font-mono text-base font-semibold">
                    ({selectedStock.symbol})
                  </span>
                </h2>
              </div>

              <div className="sm:text-right tabular-nums">
                <p className="font-mono text-2xl sm:text-3xl font-bold text-[#0B1B3B]">
                  {formatINR(selectedStock.price)}
                </p>
                <p
                  className={`inline-flex items-center gap-1 font-mono text-xs sm:text-sm font-semibold mt-0.5 ${
                    dayChange >= 0 ? 'text-emerald-700' : 'text-rose-600'
                  }`}
                >
                  {dayChange >= 0 ? (
                    <TrendingUp className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <TrendingDown className="w-4 h-4" aria-hidden="true" />
                  )}
                  {dayChange >= 0 ? '+' : ''}
                  {formatINR(dayChange)} ({dayChange >= 0 ? '+' : ''}
                  {dayChangePct.toFixed(2)}%)
                </p>
              </div>
            </div>

            {/* Chart */}
            <StockPriceChart stock={selectedStock} />

            {/* Plain-English Company Explainer */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
              <Info className="w-4 h-4 text-[#0B1B3B] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs sm:text-sm text-slate-700 space-y-1">
                <p>
                  <strong className="text-[#0B1B3B]">What this company does:</strong>{' '}
                  {selectedStock.whatTheyDo}
                </p>
                <p className="text-slate-600">
                  <strong className="text-[#0B1B3B]">Did you know?</strong> {selectedStock.teenFact}
                </p>
              </div>
            </div>

            {/* Buy / Sell Ticket */}
            <div className="pt-4 border-t border-slate-100 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center p-1 bg-slate-100 rounded-xl">
                  <button
                    type="button"
                    onClick={() => {
                      setOrderType('BUY');
                      setQuantity(1);
                      setOrderFeedback(null);
                    }}
                    className={`px-5 py-2 rounded-lg text-sm font-semibold transition-colors min-h-[40px] ${
                      orderType === 'BUY'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-[#0B1B3B]'
                    }`}
                  >
                    Buy Shares
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOrderType('SELL');
                      setQuantity(1);
                      setOrderFeedback(null);
                    }}
                    className={`px-5 py-2 rounded-lg text-sm font-semibold transition-colors min-h-[40px] ${
                      orderType === 'SELL'
                        ? 'bg-[#0B1B3B] text-white shadow-xs'
                        : 'text-slate-600 hover:text-[#0B1B3B]'
                    }`}
                  >
                    Sell Shares ({heldQty})
                  </button>
                </div>

                <div className="text-xs sm:text-sm text-slate-600 tabular-nums">
                  {orderType === 'BUY' ? (
                    <>
                      Max affordable:{' '}
                      <span className="font-mono font-semibold text-[#0B1B3B]">
                        {maxBuyable} {maxBuyable === 1 ? 'share' : 'shares'}
                      </span>
                    </>
                  ) : (
                    <>
                      Currently held:{' '}
                      <span className="font-mono font-semibold text-[#0B1B3B]">
                        {heldQty} {heldQty === 1 ? 'share' : 'shares'}
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                {/* Quantity controls */}
                <div className="sm:col-span-5 flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Decrease share quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-11 h-11 rounded-xl border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-[#0B1B3B] shrink-0"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={maxAllowed}
                    aria-label="Share quantity"
                    value={quantity}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      setQuantity(Number.isNaN(val) ? 1 : Math.max(1, val));
                    }}
                    className="w-full h-11 text-center font-mono font-semibold text-base text-[#0B1B3B] rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 tabular-nums"
                  />
                  <button
                    type="button"
                    aria-label="Increase share quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-11 h-11 rounded-xl border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-[#0B1B3B] shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Quick preset buttons */}
                <div className="sm:col-span-3 flex items-center gap-1.5">
                  {[1, 2, 5].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setQuantity(preset)}
                      className="flex-1 h-11 rounded-lg border border-slate-200 hover:bg-slate-50 font-mono text-xs font-semibold text-[#0B1B3B]"
                    >
                      {preset}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, orderType === 'BUY' ? maxBuyable : heldQty))}
                    className="flex-1 h-11 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-emerald-700"
                  >
                    Max
                  </button>
                </div>

                {/* Order total */}
                <div className="sm:col-span-4 sm:text-right">
                  <p className="text-xs text-slate-500">
                    Estimated {orderType === 'BUY' ? 'Cost' : 'Proceeds'}
                  </p>
                  <p className="font-mono text-lg font-bold text-[#0B1B3B] tabular-nums">
                    {formatINR(estimatedOrderTotal)}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs text-slate-500">
                  Zero brokerage in FinLit Teen Sandbox · Prices are simulated for education
                </div>
                <button
                  type="button"
                  disabled={!canSubmit}
                  onClick={handleOrderSubmit}
                  className={`px-6 py-3 rounded-xl text-sm font-semibold transition-colors min-h-[46px] whitespace-nowrap ${
                    !canSubmit
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : orderType === 'BUY'
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                        : 'bg-[#0B1B3B] hover:bg-[#162B54] text-white'
                  }`}
                >
                  {orderType === 'BUY'
                    ? `Buy ${quantity} ${selectedStock.symbol} (${formatINR(estimatedOrderTotal)})`
                    : `Sell ${quantity} ${selectedStock.symbol} (${formatINR(estimatedOrderTotal)})`}
                </button>
              </div>

              {orderFeedback && (
                <p
                  role="status"
                  className={`text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl border ${
                    orderFeedback.ok
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-rose-50 border-rose-200 text-rose-900'
                  }`}
                >
                  {orderFeedback.text}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Holdings & Recent Virtual Trades */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Holdings Table */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-[#0B1B3B]">
              Your Current Holdings
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">
              {state.holdings.length} active positions
            </span>
          </div>

          {state.holdings.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              You don’t own any virtual shares yet. Select any Indian company above and buy your first share to unlock the <strong>First Trade</strong> badge!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-xs text-slate-500 font-semibold">
                    <th className="py-3 px-5">Company</th>
                    <th className="py-3 px-3 text-right">Qty</th>
                    <th className="py-3 px-3 text-right">Avg Buy</th>
                    <th className="py-3 px-3 text-right">Live Price</th>
                    <th className="py-3 px-5 text-right">P&amp;L</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {state.holdings.map((h) => {
                    const st = stocks.find((s) => s.symbol === h.symbol);
                    if (!st) return null;
                    const pnl = (st.price - h.avgBuyPrice) * h.quantity;
                    const pnlPct = ((st.price - h.avgBuyPrice) / h.avgBuyPrice) * 100;
                    return (
                      <tr
                        key={h.symbol}
                        onClick={() => handleSelectStock(h.symbol)}
                        className="hover:bg-slate-50 cursor-pointer transition-colors"
                      >
                        <td className="py-3.5 px-5">
                          <p className="font-display font-bold text-[#0B1B3B]">{st.symbol}</p>
                          <p className="text-xs text-slate-500">{st.name}</p>
                        </td>
                        <td className="py-3.5 px-3 text-right font-mono font-medium text-[#0B1B3B] tabular-nums">
                          {h.quantity}
                        </td>
                        <td className="py-3.5 px-3 text-right font-mono text-slate-600 tabular-nums">
                          {formatINR(h.avgBuyPrice)}
                        </td>
                        <td className="py-3.5 px-3 text-right font-mono font-semibold text-[#0B1B3B] tabular-nums">
                          {formatINR(st.price)}
                        </td>
                        <td className="py-3.5 px-5 text-right font-mono tabular-nums">
                          <span
                            className={`font-semibold block ${
                              pnl >= 0 ? 'text-emerald-700' : 'text-rose-600'
                            }`}
                          >
                            {pnl >= 0 ? '+' : ''}
                            {formatINR(pnl)}
                          </span>
                          <span
                            className={`text-xs ${
                              pnl >= 0 ? 'text-emerald-700' : 'text-rose-600'
                            }`}
                          >
                            ({pnl >= 0 ? '+' : ''}
                            {pnlPct.toFixed(1)}%)
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Order History Log */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-[#0B1B3B]">
              Recent Paper Trades
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">{state.trades.length} orders</span>
          </div>

          {state.trades.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              Your simulated buy and sell history will appear here.
            </div>
          ) : (
            <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
              {state.trades.slice(0, 8).map((trade) => (
                <div key={trade.id} className="px-5 py-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#0B1B3B]">
                      <span
                        className={
                          trade.type === 'BUY' ? 'text-emerald-700' : 'text-amber-700'
                        }
                      >
                        {trade.type}
                      </span>{' '}
                      {trade.quantity} × {trade.symbol}
                    </p>
                    <p className="text-xs text-slate-500">
                      @ {formatINR(trade.price)} · {trade.timestamp}
                    </p>
                  </div>
                  <span className="font-mono text-sm font-semibold text-[#0B1B3B] tabular-nums">
                    {formatINR(trade.total)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
