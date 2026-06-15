import React from 'react';
import { ComplexityTable } from '../../components/ComplexityTable/ComplexityTable';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { BookOpen, HelpCircle, Layers, ArrowUpRight, Scale } from 'lucide-react';

export const Complexity = () => {
  // Generate theoretical mathematical curve data
  // N goes from 1 to 30.
  const generateMathData = () => {
    const data = [];
    for (let n = 2; n <= 30; n += 2) {
      data.push({
        n,
        'O(1) Constant': 1,
        'O(log N) Logarithmic': parseFloat(Math.log2(n).toFixed(2)),
        'O(N) Linear': n,
        'O(N log N) Log-Linear': parseFloat((n * Math.log2(n)).toFixed(2)),
        'O(N²) Quadratic': n * n
      });
    }
    return data;
  };

  const mathData = generateMathData();

  const explanationCards = [
    {
      title: 'Best-Case Complexity',
      badge: 'Minimum Steps',
      desc: 'The minimum number of operations required by an algorithm to sort an array. For Bubble Sort, this is O(N) when the array is already sorted. For Merge Sort, it remains O(N log N) as divisions and merges are mandatory.'
    },
    {
      title: 'Average-Case Complexity',
      badge: 'Expected Steps',
      desc: 'The expected operations over all possible random inputs. Bubble Sort requires O(N²) average swaps. Merge Sort maintains O(N log N) since merging balanced halves is consistently fast.'
    },
    {
      title: 'Worst-Case Complexity',
      badge: 'Maximum Steps',
      desc: 'The maximum operations (e.g. reverse sorted input). Bubble Sort requires O(N²) comparisons and swaps. Merge Sort still requires O(N log N) as depth is restricted to log(N).'
    },
    {
      title: 'Space Complexity',
      badge: 'Memory Overhead',
      desc: 'Auxiliary memory required during sorting. Bubble Sort is O(1) in-place. Merge Sort is O(N) because merging arrays requires copying elements to temporary buffers.'
    }
  ];

  return (
    <div className="container animate-fade-in" style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ borderBottom: '1px solid var(--card-border)', paddingBottom: '16px', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '2rem', margin: 0 }}>Complexity Analysis</h1>
        <p style={{ color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
          Deconstruct the mathematical proofs behind Bubble Sort and Merge Sort performance limits.
        </p>
      </div>

      {/* Grid: Curve and Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr', gap: '24px', marginBottom: '32px' }} className="charts-grid">
        {/* Math Chart */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ margin: '0 0 16px 0', fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Scale size={18} /> Theoretical Complexity Scaling Graph
          </h3>
          <div style={{ height: '340px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mathData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" />
                <XAxis dataKey="n" stroke="var(--text-muted)" style={{ fontSize: '0.75rem' }} />
                <YAxis 
                  domain={[0, 450]} // limit height to keep O(N²) from crushing others completely
                  stroke="var(--text-muted)" 
                  style={{ fontSize: '0.75rem' }} 
                />
                <Tooltip
                  contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--card-border)', borderRadius: '8px', color: 'var(--text-primary)' }}
                />
                <Legend style={{ fontSize: '0.8rem' }} />
                <Line type="monotone" dataKey="O(1) Constant" stroke="#94a3b8" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="O(log N) Logarithmic" stroke="#10b981" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="O(N) Linear" stroke="#3b82f6" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="O(N log N) Log-Linear" stroke="#06b6d4" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="O(N²) Quadratic" stroke="#a855f7" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '12px 0 0 0', lineHeight: 1.5 }}>
            <strong>Visual Note:</strong> Observe how the purple quadratic line $O(N^2)$ shoots up exponentially, whereas the cyan logarithmic curve $O(N \log N)$ grows gradually. At size $N=30$, $N^2$ is 900 operations, while $N \log N$ is only 147 operations!
          </p>
        </div>

        {/* Big O Math blocks */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Bubble math block */}
          <div className="glass-panel" style={{ padding: '20px' }}>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '1.05rem', color: 'var(--primary)' }}>Bubble Sort Math Formula</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              The number of comparisons performed by Bubble Sort on an array of size $N$ is:
            </p>
            <div className="complexity-formula">
              C(N) = N * (N - 1) / 2
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
              Leading to a quadratic runtime of <strong>O(N²)</strong>. Double loops guarantee operations grow as a square of the size.
            </p>
          </div>

          {/* Merge math block */}
          <div className="glass-panel" style={{ padding: '20px' }}>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '1.05rem', color: 'var(--secondary)' }}>Merge Sort Math Formula</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              Merge Sort splits array into halves recursively. The recurrence relation is:
            </p>
            <div className="complexity-formula">
              T(N) = 2T(N/2) + O(N)
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
              By the Master Theorem, this solves to <strong>O(N log N)</strong> runtime. The height of division trees is capped at $\log(N)$.
            </p>
          </div>
        </div>
      </div>

      {/* Comparative Cards Section */}
      <h2 style={{ fontSize: '1.4rem', margin: '32px 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Layers size={20} /> Big-O Operational States
      </h2>
      <div className="features-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', marginBottom: '32px' }}>
        {explanationCards.map((card, idx) => (
          <div key={idx} className="glass-card" style={{ padding: '24px' }}>
            <span className="badge badge-primary" style={{ marginBottom: '12px' }}>{card.badge}</span>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>{card.title}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{card.desc}</p>
          </div>
        ))}
      </div>

      {/* Reference Complexity Table */}
      <h2 style={{ fontSize: '1.4rem', margin: '32px 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <BookOpen size={20} /> Complexity Comparisons Reference
      </h2>
      <ComplexityTable />
    </div>
  );
};
export default Complexity;
