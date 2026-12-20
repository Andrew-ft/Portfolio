// AUC (area under the ROC curve) for each model, from the project notebook.
// 0.5 is a coin flip, 1.0 is perfect.
const results = [
  { model: "Logistic regression", a: 0.78, b: 0.6 },
  { model: "Gradient boosting", a: 0.77, b: 0.69 },
  { model: "Random forest", a: 0.75, b: 0.67 },
  { model: "KNN", a: 0.58, b: 0.55 },
];

const CHART_HEIGHT = 160; // px of space for the bars and their value labels
const SCALE = 0.86; // bar height for AUC 1.0 is CHART_HEIGHT * SCALE
const BASE = 8 + 8 + 32; // bottom padding + gap + model label height

const summary =
  "AUC at hospital A and hospital B. " +
  results.map((r) => `${r.model}: ${r.a} to ${r.b}`).join(". ") +
  ".";

export default function SepsisChart() {
  return (
    <figure className="w-full">
      <div
        role="img"
        aria-label={summary}
        className="relative flex items-end justify-around gap-3 pt-2 pb-2"
        style={{ height: BASE + CHART_HEIGHT + 8 }}
      >
        {/* Coin-flip line at AUC 0.5 */}
        <div
          className="absolute left-0 right-0 border-t border-dashed border-white/25"
          style={{ bottom: BASE + 0.5 * CHART_HEIGHT * SCALE }}
        >
        </div>

        {results.map((r) => (
          <div key={r.model} className="flex flex-col items-center gap-2">
            <div className="flex items-end gap-1" style={{ height: CHART_HEIGHT }}>
              {[
                { value: r.a, className: "bg-violet-500" },
                { value: r.b, className: "bg-zinc-500" },
              ].map((bar, i) => (
                <div key={i} className="flex flex-col items-center justify-end">
                  <span className="text-xs mb-1 tabular-nums">
                    {bar.value.toFixed(2)}
                  </span>
                  <div
                    className={`w-8 rounded-t ${bar.className}`}
                    style={{ height: bar.value * CHART_HEIGHT * SCALE }}
                  />
                </div>
              ))}
            </div>
            <span className="text-xs opacity-70 text-center leading-tight h-8">
              {r.model}
            </span>
          </div>
        ))}
      </div>

      <figcaption className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs opacity-70 pt-2">
        <span className="flex items-center gap-2">
          <span className="inline-block w-4 border-t border-dashed border-white/50" />
          Coin flip, 0.5
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm bg-violet-500" />
          Hospital A, where the models were trained and tested
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm bg-zinc-500" />
          Hospital B, tested once at the end
        </span>
      </figcaption>
    </figure>
  );
}
