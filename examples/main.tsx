import { StrictMode, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import '../tokens/tokens.css';
import '../components/styles.css';
import './example.css';
import {
  Button, CallBadge, CheckStatus, ClaimRow, CostStat, EvidenceQuote, Icon, JudgeReview, MetricTable, PillarTable,
  RunRow, ScoreTrend, SearchField, Sidebar, State, Tag, TierTag, ValuationRange,
} from '../components';

function Pair({ children }: { children: ReactNode }) {
  return (
    <div className="ex-pair">
      {(['light', 'dark'] as const).map((theme) => (
        <div key={theme} data-theme={theme} className="ex-pane">
          <span className="ex-pane-label">{theme === 'light' ? 'Light (sand)' : 'Dark (charcoal)'}</span>
          {children}
        </div>
      ))}
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="ex-section">
      <h2>{title}</h2>
      <Pair>{children}</Pair>
    </section>
  );
}

function ClaimDemo() {
  const [status, setStatus] = useState<'unknown' | 'supported'>('unknown');
  return (
    <div>
      <div className="ex-row" style={{ marginBottom: 8 }}>
        <Button size="sm" onClick={() => setStatus(status === 'unknown' ? 'supported' : 'unknown')}>
          Deliver check result
        </Button>
      </div>
      <ClaimRow type="Quantitative" text="Services revenue grows faster than 12% a year." status={status} observed="14.2%" expected=">= 12%">
        <EvidenceQuote
          quote="Services net sales increased 14% year over year."
          source="10-K FY2025, item 7"
          href="https://example.com/filing"
          knownAt="3 Dec 2026"
          tier={1}
        />
      </ClaimRow>
      <ClaimRow type="Causal" text="Margin expansion comes from pricing power." status="refuted" observed="+40 bp" expected="+150 bp" addedBy="judge">
        <EvidenceQuote quote="Mix shift explained most of the change." source="Q3 call transcript" href="https://example.com/call" knownAt="28 Oct 2026" tier={2} />
      </ClaimRow>
      <ClaimRow type="Forecast" text="The next product cycle doubles unit sales." status="untestable" testable={false} whyNot="No dated observable before the thesis horizon." addedBy="user" />
      <ClaimRow type="Quantitative" text="Net debt stays below 1.5x EBITDA." status="unknown" />
    </div>
  );
}

function App() {
  return (
    <div className="ex-page">
      <header className="ex-section">
        <h1 style={{ margin: 0, fontSize: 28, lineHeight: '34px', fontWeight: 600, letterSpacing: '-0.02em' }}>ThesisCheck design system</h1>
        <p style={{ margin: 0, color: 'var(--ink-muted)' }}>Every component in light and dark.</p>
      </header>

      <Section title="Button">
        <div className="ex-row">
          <Button variant="primary" icon="search">Run check</Button>
          <Button>Save thesis</Button>
          <Button variant="quiet">Cancel</Button>
          <Button variant="quiet" icon="more" aria-label="More options" />
          <Button size="sm">Small</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Section>

      <Section title="Tag">
        <div className="ex-row">
          <Tag selected count={12}>Claims</Tag>
          <Tag selected={false} count={4}>Sources</Tag>
          <Tag onRemove={() => {}}>Last 90 days</Tag>
          <Tag>Pre-profit</Tag>
        </div>
      </Section>

      <Section title="TierTag">
        <div className="ex-row">
          <TierTag tier={1} status="confirmed" />
          <TierTag tier={2} status="reported" />
          <TierTag tier={3} status="rumour" />
        </div>
      </Section>

      <Section title="CheckStatus">
        <div className="ex-row">
          <CheckStatus status="supported" />
          <CheckStatus status="refuted" />
          <CheckStatus status="unknown" />
          <CheckStatus status="untestable" />
          <CheckStatus status="supported" label={false} />
        </div>
      </Section>

      <Section title="CallBadge">
        <div className="ex-row">
          <CallBadge call="enter" />
          <CallBadge call="wait" />
          <CallBadge call="avoid" />
          <CallBadge call="enter" kind="reviewed" />
          <CallBadge call="wait" kind="reviewed" />
          <CallBadge call="avoid" kind="reviewed" />
        </div>
      </Section>

      <Section title="SearchField">
        <SearchField defaultValue="services margin" scope="All theses" />
        <SearchField />
      </Section>

      <Section title="Icon">
        <div className="ex-row">
          {['search', 'check', 'cross', 'help', 'untestable', 'enter', 'wait', 'avoid', 'running', 'open', 'external', 'bell', 'chevronDown', 'chevronRight', 'alert', 'close', 'more', 'list', 'chart', 'brand'].map((n) => (
            <span key={n} title={n}><Icon name={n} size={20} /></span>
          ))}
        </div>
      </Section>

      <Section title="State">
        <State title="No claims match the filter" body="Clear a filter or run a new check." action="Clear filters" secondary="New check" />
        <State kind="error" title="EDGAR does not respond. The saved claims still work." body="Retry in a few minutes." action="Retry" />
      </Section>

      <Section title="Sidebar">
        <div className="ex-side">
          <Sidebar
            groups={[
              { items: [{ label: 'Check a thesis', icon: 'search', current: true }, { label: 'Reports', icon: 'list' }, { label: 'Runs', icon: 'chart', count: 3 }] },
              { label: 'Watched issuers', items: [{ label: 'AAPL', icon: 'brand', children: [{ label: 'Services thesis', count: 6 }, { label: 'Margin thesis', count: 4 }] }, { label: 'TSM', icon: 'brand' }] },
            ]}
            onNavigate={(href, event) => {
              event.preventDefault();
              console.log('navigate', href);
            }}
            footer={<Button variant="quiet" size="sm">Switch to dark theme</Button>}
          />
        </div>
      </Section>

      <Section title="EvidenceQuote">
        <EvidenceQuote quote="Services net sales increased 14% year over year." source="10-K FY2025, item 7" href="https://example.com/filing" knownAt="3 Dec 2026" tier={1} />
        <EvidenceQuote quote="People familiar say a new tier launches next year." source="Forum post" href="https://example.com/post" knownAt="1 Dec 2026" tier={3} />
      </Section>

      <Section title="ClaimRow">
        <ClaimDemo />
      </Section>

      <Section title="PillarTable">
        <PillarTable
          pillars={[
            { name: 'Growth', status: 'supported', summary: 'Revenue and services grow above the stated rate.' },
            { name: 'Margins', status: 'refuted', summary: 'Mix shift, not pricing, drives the gain.' },
            { name: 'Balance sheet', status: 'unknown', summary: 'The last filing is 96 days old.' },
            { name: 'Next cycle', status: 'untestable', summary: 'No dated observable inside the horizon.' },
          ]}
        />
      </Section>

      <Section title="MetricTable">
        <MetricTable
          columns={['FY2024', 'FY2025', 'TTM']}
          rows={[
            { label: 'Revenue growth', values: ['8.1%', '14.2%', '12.9%'] },
            { label: 'Gross margin', values: ['44.1%', '46.2%', '46.0%'], note: 'GAAP' },
            { label: 'P/E', values: ['28.4', null, null], note: 'Not meaningful when pre-profit' },
          ]}
        />
        <MetricTable
          labelHeader="Role"
          columns={['Calls', 'Cost']}
          rows={[
            { label: 'research', values: ['12', '$0.0123'] },
            { label: 'verdict', values: ['3', '$0.0004'] },
          ]}
        />
      </Section>

      <Section title="ValuationRange">
        <ValuationRange
          price={142.3}
          unit="USD"
          models={[
            { name: 'DCF', low: 118, high: 171, mid: 144 },
            { name: 'Multiples', low: 126, high: 158, mid: 139 },
            { name: 'Reverse DCF', low: 96, high: 133 },
          ]}
        />
      </Section>

      <Section title="JudgeReview">
        <JudgeReview
          round={2}
          closed={false}
          scores={[{ name: 'Clarity', value: 4, max: 5 }, { name: 'Evidence', value: 3, max: 5 }, { name: 'Falsifiable', value: 5, max: 5 }]}
          questions={[
            { kind: 'clarify', text: 'Which services segment does the growth claim cover?', status: 'resolved', resolution: 'Total services, as reported.' },
            { kind: 'evidence', text: 'Which filing shows the pricing change?', status: 'open' },
            { kind: 'challenge', text: 'Could mix shift alone explain the margin change?', status: 'open' },
          ]}
        />
      </Section>

      <Section title="RunRow">
        <div className="ex-raised">
          <RunRow runId="run_8f21c" kind="Full check" status="running" startedAt="3 Dec 2026 14:05" costUsd={0.42} tokensIn={182400} tokensOut={21350} models={['claude-sonnet']} href="#" />
          <RunRow runId="run_8f1a0" kind="Full check" status="done" startedAt="3 Dec 2026 11:20" costUsd={1.18} tokensIn={604200} tokensOut={55010} models={['claude-sonnet', 'claude-haiku']} />
          <RunRow runId="run_8e77b" kind="Replay" status="failed" startedAt="2 Dec 2026 09:02" costUsd={0} tokensIn={0} tokensOut={0} models={['claude-sonnet']} />
          <RunRow runId="run_8e001" kind="Replay" status="done" startedAt="2 Dec 2026 08:40" costUsd={0.000368} tokensIn={1200} tokensOut={310} models={['claude-haiku']} href="#" onNavigate={(href, event) => { event.preventDefault(); console.log('navigate', href); }} />
        </div>
      </Section>

      <Section title="CostStat">
        <div className="ex-row" style={{ gap: 32 }}>
          <CostStat label="Cost today" value="1.60" unit="USD" sub="3 runs" />
          <CostStat label="Tokens in" value="786,600" />
          <CostStat label="Cache reads" value={64} unit="%" />
        </div>
      </Section>

      <Section title="ScoreTrend">
        <ScoreTrend points={[{ label: 'Q1 2026', value: 54 }, { label: 'Q2 2026', value: 61 }, { label: 'Q3 2026', value: 58 }, { label: 'Q4 2026', value: 72 }]} min={40} max={80} />
      </Section>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
