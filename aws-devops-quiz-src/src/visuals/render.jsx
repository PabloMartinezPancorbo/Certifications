// Renders the DevOps-specific cheatsheet items: lessons (as a diagram, a step
// list or a lab), the CodeDeploy hook timeline, and the self-tests.
import React from 'react';
import FlowDiagram, { StepList } from '../../../shared/exam-kit/FlowDiagram.jsx';
import { OrderTester, ScenarioSorter, SpotTheFault } from '../../../shared/exam-kit/SelfTests.jsx';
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
import { EventPatternTester, LogFilterTester, ScpChecker } from './testers.jsx';
import { hookOrder, sorters, spotFault } from './testers-data.js';

const LABS = { traffic: TrafficLab, dr: DrLab, iam: IamLab, alarm: AlarmLab, scaling: ScalingLab, stacksets: StackSetsLab };
const DOMAIN = ['', 'SDLC automation', 'Configuration management and IaC', 'Resilient cloud solutions', 'Monitoring and logging', 'Incident and event response', 'Security and compliance'];
export const lessonById = Object.fromEntries(lessons.map((l) => [l.id, l]));

export const lessonSpec = (l) => {
  const doc = { name: l.title, url: l.doc };
  if (l.diagram) return { ...diagrams[l.diagram], doc: diagrams[l.diagram].doc || doc };
  return specFromSteps({ id: l.id, kicker: `Domain ${l.domain} · ${DOMAIN[l.domain]}`, title: l.title, caption: l.summary, doc, steps: l.steps, topology: l.topology });
};

// Exam distinction + sandbox exercise (+ code), shown once per lesson.
const LessonNotes = ({ lesson }) => (
  <>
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
    {lesson.code && <pre className="rounded-xl bg-slate-900 text-slate-100 text-xs p-4 overflow-x-auto"><code>{lesson.code}</code></pre>}
  </>
);

const Lesson = ({ lesson, mode, notes }) => {
  const doc = { name: lesson.title, url: lesson.doc };
  let body;
  if (mode === 'lab') {
    const Lab = LABS[lesson.lab];
    body = <Lab doc={doc} />;
  } else if (mode === 'steps') {
    body = <StepList kicker={`Domain ${lesson.domain} · ${DOMAIN[lesson.domain]}`} title={lesson.title} caption={lesson.summary} doc={doc} steps={lesson.steps} />;
  } else {
    body = <FlowDiagram spec={lessonSpec(lesson)} />;
  }
  return (
    <div className="mt-2 space-y-3">
      {body}
      {notes && <LessonNotes lesson={lesson} />}
    </div>
  );
};

const TESTERS = {
  deploySorter: () => <ScenarioSorter {...sorters.deploySorter} />,
  replaceSorter: () => <ScenarioSorter {...sorters.replaceSorter} doc={{ name: 'Update behaviors of stack resources', url: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-update-behaviors.html' }} />,
  drSorter: () => <ScenarioSorter {...sorters.drSorter} />,
  securitySorter: () => <ScenarioSorter {...sorters.securitySorter} />,
  hookOrder: () => <OrderTester {...hookOrder} doc={{ name: 'AppSpec hooks', url: 'https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html' }} />,
  spotFault: () => <SpotTheFault {...spotFault} />,
  eventPattern: () => <EventPatternTester />,
  logFilter: () => <LogFilterTester />,
  scpChecker: () => <ScpChecker />,
};

export const renderItem = (item) => {
  if (item.lesson) return <Lesson lesson={lessonById[item.lesson]} mode={item.mode} notes={item.notes !== false} />;
  if (item.visual === 'hooks') {
    return <HookTimeline doc={{ name: 'AppSpec hooks', url: 'https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html' }} />;
  }
  if (item.tester) return TESTERS[item.tester]();
  return null;
};

export const testerNames = Object.keys(TESTERS);
