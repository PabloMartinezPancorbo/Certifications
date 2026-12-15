// Shared UI pieces for exam apps: text helpers, links, saved state, question card.
import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle, ExternalLink } from './icons.jsx';
import { isAnswerCorrect, isMultiple } from './scoring.js';

// ---------- small text helpers ----------

export const renderInlineCode = (text) =>
  text.split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith('`') && part.endsWith('`') ? (
      <code key={i} className="bg-gray-100 px-1 py-0.5 rounded text-xs font-mono text-gray-800">
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    ),
  );

export const splitSentences = (text) =>
  text.split(/(?<!\b(?:e\.g|i\.e|vs))\.\s+/i).map((s) => s.trim()).filter(Boolean);

export const ResourceLink = ({ href, children, small }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`text-blue-600 hover:text-blue-800 inline-flex items-center gap-1 ${small ? 'text-sm' : 'gap-2'}`}
  >
    <ExternalLink className={small ? 'w-3 h-3' : 'w-4 h-4'} />
    {children}
  </a>
);

// ---------- persistence (per exam, per browser) ----------

export const usePersistentState = (key, initial) => {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable: keep in memory only */
    }
  }, [key, value]);
  return [value, setValue];
};

export const QuestionCard = ({ question, number, domainName, skillName, selected, revealed, onSelect, onReveal, revise }) => {
  const multiple = isMultiple(question);
  const picked = selected ?? (multiple ? [] : undefined);
  const answered = multiple ? picked.length > 0 : picked !== undefined;
  const correct = isAnswerCorrect(question, picked);
  const isRight = (idx) => (multiple ? question.correct.includes(idx) : idx === question.correct);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4">
      <div className="flex flex-col gap-2 mb-4">
        {revealed && (
          <span className="self-start bg-purple-100 text-purple-800 text-xs font-medium px-2.5 py-0.5 rounded">
            Domain {question.domain}: {domainName}{skillName ? ` · ${question.skill} ${skillName}` : ''}
          </span>
        )}
        <div className="flex items-start gap-3">
          <span className="bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded">{number}</span>
          <p className="text-gray-800 font-medium flex-1">{question.question}</p>
        </div>
        {multiple && (
          <span className="self-start text-xs bg-purple-100 text-purple-700 rounded px-2 py-0.5 font-semibold">Select all that apply</span>
        )}
      </div>

      <div className="space-y-2 mb-4">
        {question.options.map((option, idx) => {
          const checked = multiple ? picked.includes(idx) : picked === idx;
          let style = 'border-gray-300 hover:bg-gray-50';
          if (revealed) {
            if (isRight(idx)) style = 'border-green-500 bg-green-50';
            else if (checked) style = 'border-red-500 bg-red-50';
          } else if (checked) {
            style = 'border-blue-500 bg-blue-50';
          }
          return (
            <label key={idx} className={`flex items-start p-3 rounded-lg border cursor-pointer transition-colors ${style}`}>
              <input
                type={multiple ? 'checkbox' : 'radio'}
                name={`question-${question.id}`}
                checked={checked}
                disabled={revealed}
                onChange={() => onSelect(multiple ? (checked ? picked.filter((i) => i !== idx) : [...picked, idx]) : idx)}
                className="mr-3 mt-1"
              />
              <span className="text-gray-700 flex-1">{option}</span>
              {revealed && isRight(idx) && <CheckCircle className="w-5 h-5 text-green-600 ml-2 shrink-0" />}
            </label>
          );
        })}
      </div>

      {!revealed && (
        <button
          onClick={onReveal}
          disabled={!answered}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            answered ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Check Answer
        </button>
      )}

      {revealed && (
        <div className={`mt-4 p-4 rounded-lg ${correct ? 'bg-green-50 border border-green-200' : 'bg-yellow-50 border border-yellow-200'}`}>
          <div className="flex items-start gap-2">
            {correct ? <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 shrink-0" /> : <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 shrink-0" />}
            <div className="space-y-2">
              <p className="text-gray-700 text-sm">{renderInlineCode(question.explanation)}</p>
              {question.reference && <ResourceLink href={question.reference.url} small>{question.reference.name}</ResourceLink>}
              {!correct && revise && (
                <a href={revise.href} className="inline-block text-sm font-medium text-indigo-700 hover:text-indigo-900">Revise this: {revise.label} →</a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

