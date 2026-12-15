// Renders the DevOps-specific cheatsheet extras: lesson cards (diagram + lab +
// exam distinction + sandbox exercise) and the CodeDeploy hook timeline.
import React from 'react';
import FlowDiagram from '../../../shared/exam-kit/FlowDiagram.jsx';
import { specFromSteps } from '../../../shared/exam-kit/diagram-geometry.js';
import { lessons } from '../data/lessons.js';
import { diagrams } from './diagrams.js';
import HookTimeline from './HookTimeline.jsx';
import TrafficLab from './labs/TrafficLab.jsx';
import DrLab from './labs/DrLab.jsx';
import IamLab from './labs/IamLab.jsx';
import AlarmLab from './labs/AlarmLab.jsx';
import ScalingLab from './labs/ScalingLab.jsx';
import StackSetsLab from './labs/StackSetsLab.jsx';

const LABS = { traffic: TrafficLab, dr: DrLab, iam: IamLab, alarm: AlarmLab, scaling: ScalingLab, stacksets: StackSetsLab };
const DOMAIN = ['', 'SDLC automation', 'Configuration management and IaC', 'Resilient cloud solutions', 'Monitoring and logging', 'Incident and event response', 'Security and compliance'];
const byId = Object.fromEntries(lessons.map((l) => [l.id, l]));

export const lessonSpec = (l) => {
  const doc = { name: l.title, url: l.doc };
  if (l.diagram) return { ...diagrams[l.diagram], doc: diagrams[l.diagram].doc || doc };
  return specFromSteps({ id: l.id, kicker: `Domain ${l.domain} · ${DOMAIN[l.domain]}`, title: l.title, caption: l.summary, doc, steps: l.steps, topology: l.topology });
};

const LessonCard = ({ lesson }) => {
  const Lab = lesson.lab && LABS[lesson.lab];
  return (
    <div className="mt-2 space-y-3">
      <FlowDiagram spec={lessonSpec(lesson)} />
      {Lab && <Lab doc={{ name: lesson.title, url: lesson.doc }} />}
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4">
          <div className="text-xs font-semibold tracking-wider text-amber-800 uppercase mb-1">Exam distinction</div>
          <p className="text-sm text-gray-800">{lesson.distinction}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <div className="text-xs font-semibold tracking-wider text-gray-600 uppercase mb-1">Try it in a sandbox</div>
          <p className="text-sm text-gray-700">{lesson.practice}</p>
          <p className="text-xs text-gray-500 mt-2">Use a test account and delete resources afterwards.</p>
        </div>
      </div>
      {lesson.code && (
        <pre className="rounded-xl bg-slate-900 text-slate-100 text-xs p-4 overflow-x-auto"><code>{lesson.code}</code></pre>
      )}
    </div>
  );
};

export const renderItem = (item) => {
  if (item.lesson) return <LessonCard lesson={byId[item.lesson]} />;
  if (item.visual === 'hooks') {
    return <HookTimeline doc={{ name: 'AppSpec hooks', url: 'https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html' }} />;
  }
  return null;
};

// Cheatsheet section listing a domain's lessons, appended to each domain.
export const lessonSection = (domain) => ({
  title: 'Architectures, step by step',
  content: lessons.filter((l) => l.domain === domain).map((l) => ({ topic: l.title, lesson: l.id })),
});
