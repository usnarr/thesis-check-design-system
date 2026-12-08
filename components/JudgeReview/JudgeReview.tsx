import { cx } from '../utils';
import { Icon } from '../Icon/Icon';

export type JudgeQuestionStatus = 'open' | 'answered' | 'unanswered' | 'disputed' | 'listed' | 'resolved';

export interface JudgeQuestion {
  kind: 'clarify' | 'evidence' | 'challenge';
  text: string;
  status: JudgeQuestionStatus;
  resolution?: string;
}

export interface JudgeScore {
  name: string;
  value: number;
  max: number;
  reason?: string;
}

export interface JudgeReviewProps {
  round: number;
  /** The closed mark of the whole review. Set it on the last round only. Without it, the head shows no mark. */
  closed?: boolean;
  /** A `failed` round shows a failed mark and no scores. */
  state?: 'done' | 'failed';
  summary?: string;
  scores?: JudgeScore[];
  questions?: JudgeQuestion[];
  className?: string;
}

const KIND = { clarify: 'Clarify', evidence: 'Evidence', challenge: 'Challenge' } as const;

const STATUS: Record<JudgeQuestionStatus, { icon: string; word: string }> = {
  open: { icon: 'open', word: 'Open' },
  answered: { icon: 'check', word: 'Answered' },
  unanswered: { icon: 'alert', word: 'Unanswered' },
  disputed: { icon: 'cross', word: 'Disputed' },
  listed: { icon: 'list', word: 'Listed' },
  resolved: { icon: 'check', word: 'Resolved' },
};

export function JudgeReview({ round, closed, state = 'done', summary, scores = [], questions = [], className }: JudgeReviewProps) {
  const failed = state === 'failed';
  return (
    <section className={cx('tc', 'tc-judge', failed && 'is-failed', className)} aria-label={`Judge review, round ${round}`}>
      <div className="tc-judge-head">
        <h3 className="tc-judge-title">Judge review, round {round}</h3>
        {(failed || closed != null) && (
          <span className="tc-judge-marks">
            {failed && (
              <span className="tc-judge-state tc-judge-failed">
                <Icon name="alert" />
                Failed
              </span>
            )}
            {closed != null && (
              <span className="tc-judge-state">
                <Icon name={closed ? 'check' : 'open'} />
                {closed ? 'Closed' : 'Open'}
              </span>
            )}
          </span>
        )}
      </div>
      {summary && <p className="tc-judge-summary">{summary}</p>}
      {!failed && scores.length > 0 && (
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
              {s.reason && <dd className="tc-judge-reason">{s.reason}</dd>}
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
                <Icon name={STATUS[q.status].icon} />
                {STATUS[q.status].word}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
