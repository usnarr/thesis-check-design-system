import { cx } from '../utils';
import { Icon } from '../Icon/Icon';

export interface JudgeQuestion {
  kind: 'clarify' | 'evidence' | 'challenge';
  text: string;
  status: 'resolved' | 'open';
  resolution?: string;
}

export interface JudgeReviewProps {
  round: number;
  closed: boolean;
  scores: { name: string; value: number; max: number }[];
  questions: JudgeQuestion[];
  className?: string;
}

const KIND = { clarify: 'Clarify', evidence: 'Evidence', challenge: 'Challenge' } as const;

export function JudgeReview({ round, closed, scores, questions, className }: JudgeReviewProps) {
  return (
    <section className={cx('tc', 'tc-judge', className)} aria-label={`Judge review, round ${round}`}>
      <div className="tc-judge-head">
        <h3 className="tc-judge-title">Judge review, round {round}</h3>
        <span className="tc-judge-state">
          <Icon name={closed ? 'check' : 'open'} />
          {closed ? 'Closed' : 'Open'}
        </span>
      </div>
      {scores.length > 0 && (
        <dl className="tc-judge-scores">
          {scores.map((s, i) => (
            <div key={i}>
              <dt>{s.name}</dt>
              <dd className="data">
                {s.value} / {s.max}
              </dd>
              <dd className="tc-judge-bar" aria-hidden="true">
                <span style={{ width: `${Math.max(0, Math.min(1, s.value / s.max)) * 100}%` }} />
              </dd>
            </div>
          ))}
        </dl>
      )}
      {questions.length > 0 && (
        <ul className="tc-judge-questions">
          {questions.map((q, i) => (
            <li key={i} className={cx('tc-judge-q', q.status === 'open' && 'is-open')}>
              <span className="tc-tag tc-judge-kind">{KIND[q.kind]}</span>
              <div className="tc-judge-q-body">
                <p className="tc-judge-q-text">{q.text}</p>
                {q.resolution && <p className="tc-judge-q-res">{q.resolution}</p>}
              </div>
              <span className="tc-judge-q-status">
                <Icon name={q.status === 'resolved' ? 'check' : 'open'} />
                {q.status === 'resolved' ? 'Resolved' : 'Open'}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
