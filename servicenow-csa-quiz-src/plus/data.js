// ServiceNow CSA visual content: animated flows and self-tests, keyed by lesson.
// Layout: node centres on x 100..900 (step 200), rows y 90 / 255.
// Labels <= 13 characters, sub-labels <= 18 (checked by test.mjs).
const D = 'https://www.servicenow.com/docs/r/';
const doc = (name, path) => ({ name, url: D + path });
const n = (id, x, y, icon, label, sub, kind) => ({ id, x, y, icon, label, sub, kind });
const lane = (label, row) => ({ label, x: 5, y: row === 0 ? 31 : 196, w: 990, h: 118 });

// ---------- animated flows ----------
export const flows = {
  brTiming: {
    id: 'br-timing', kicker: 'How it flows', height: 345,
    title: 'What happens when a user clicks Save',
    caption: 'Display business rules are the odd one out: they run when a form loads and fill g_scratchpad for client scripts.',
    doc: doc('Business rules', 'application-development/business-rules-and-script-includes.html'),
    lanes: [lane('Browser', 0), lane('Server', 1)],
    nodes: [
      n('save', 100, 90, 'UI', 'Click Save', 'onSubmit scripts', 'ui'),
      n('before', 300, 255, 'BR', 'Before rules', 'change current', 'server'),
      n('db', 500, 255, 'DB', 'Save to DB', 'insert / update', 'data'),
      n('after', 700, 255, 'BR', 'After rules', 'update related', 'server'),
      n('reload', 700, 90, 'UI', 'Form reloads', 'user sees result', 'ui'),
      n('async', 900, 255, 'BR', 'Async rules', 'run in background', 'server'),
    ],
    edges: [
      { from: 'save', to: 'before', label: 'submit' },
      { from: 'before', to: 'db' },
      { from: 'db', to: 'after' },
      { from: 'after', to: 'reload', label: 'response' },
      { from: 'after', to: 'async', dashed: true },
    ],
    steps: [
      { title: 'onSubmit client scripts', text: 'Client scripts of type onSubmit run in the browser first. Returning false cancels the save.', nodes: ['save'], edges: [] },
      { title: 'Before business rules', text: 'Before rules run before the database operation. Set fields on current here: no current.update() needed, the values are saved with the record.', nodes: ['before'], edges: [0] },
      { title: 'Database operation', text: 'The record is inserted or updated.', nodes: ['db'], edges: [1] },
      { title: 'After business rules', text: 'After rules run once the record is saved. Use them for related records, such as closing child tasks.', nodes: ['after'], edges: [2] },
      { title: 'The user gets the page back', text: 'The response returns after the before and after rules finish, so slow after rules make every save feel slow.', nodes: ['reload'], edges: [3] },
      { title: 'Async business rules', text: 'Async rules are queued and run later in the background, so they never delay the user. Good for integrations and heavy work.', nodes: ['async'], edges: [4] },
    ],
  },
  updateSets: {
    id: 'update-sets', kicker: 'How it flows', height: 345,
    title: 'Moving configuration with update sets',
    caption: 'Update sets carry configuration (forms, rules, ACLs), not data records such as incidents or users.',
    doc: doc('System update sets', 'application-development/system-update-sets/exploring-system-update-sets.html'),
    lanes: [lane('Development', 0), lane('Test or production', 1)],
    nodes: [
      n('cur', 100, 90, 'US', 'Set current', 'named update set', 'mgmt'),
      n('change', 300, 90, 'CF', 'Make changes', 'captured updates', 'ui'),
      n('done', 500, 90, 'OK', 'Mark Complete', 'ready to move', 'mgmt'),
      n('get', 500, 255, 'IN', 'Retrieve', 'from update source', 'integration'),
      n('preview', 700, 255, 'PV', 'Preview', 'find conflicts', 'mgmt'),
      n('commit', 900, 255, 'GO', 'Commit', 'apply changes', 'flow'),
    ],
    edges: [
      { from: 'cur', to: 'change' },
      { from: 'change', to: 'done' },
      { from: 'done', to: 'get', label: 'pulled' },
      { from: 'get', to: 'preview' },
      { from: 'preview', to: 'commit' },
    ],
    steps: [
      { title: 'Make a named update set current', text: 'Only the current update set records your changes. Work while Default is current and you will have to move the updates later.', nodes: ['cur'], edges: [] },
      { title: 'Configure', text: 'Each configuration change is saved as a customer update in the current set. Data records (incidents, users) are not captured.', nodes: ['change'], edges: [0] },
      { title: 'Mark it Complete', text: 'Setting State to Complete closes the set so no more changes go in, and makes it available to other instances.', nodes: ['done'], edges: [1] },
      { title: 'Retrieve on the target', text: 'The target instance pulls completed sets from a registered update source, or you import the exported XML file.', nodes: ['get'], edges: [2] },
      { title: 'Preview', text: 'Preview compares every update with the target and flags problems, such as a newer local change or a missing record. Accept or skip each one.', nodes: ['preview'], edges: [3] },
      { title: 'Commit', text: 'Commit applies the changes. It is only possible once every preview problem is resolved.', nodes: ['commit'], edges: [4] },
    ],
  },
  importFlow: {
    id: 'import', kicker: 'How it flows', height: 345,
    title: 'Importing data: staging, transform, coalesce',
    caption: 'Nothing touches the target table until the transform runs.',
    doc: doc('Import sets', 'integrate-applications/system-import-sets/c_ImportSetsKeyConcepts.html'),
    nodes: [
      n('src', 100, 90, 'DS', 'Data source', 'file, JDBC, REST', 'integration'),
      n('load', 300, 90, 'IS', 'Import set', 'staging table', 'data'),
      n('map', 500, 90, 'TM', 'Transform map', 'field maps', 'flow'),
      n('co', 700, 90, 'CO', 'Coalesce?', 'match on key field', 'flow'),
      n('upd', 900, 90, 'UP', 'Update record', 'match found', 'data'),
      n('ins', 900, 255, 'IN', 'Insert record', 'no match', 'data'),
    ],
    edges: [
      { from: 'src', to: 'load' },
      { from: 'load', to: 'map' },
      { from: 'map', to: 'co' },
      { from: 'co', to: 'upd', label: 'match' },
      { from: 'co', to: 'ins', label: 'no match' },
    ],
    steps: [
      { title: 'Data source', text: 'A data source says where the data comes from: an Excel or CSV file, a JDBC database, LDAP, or a REST endpoint.', nodes: ['src'], edges: [] },
      { title: 'Load into an import set', text: 'Rows land in an import set table first. This staging copy lets you check the data before anything changes.', nodes: ['load'], edges: [0] },
      { title: 'Transform map', text: 'Field maps copy staging columns to target fields. Transform scripts (onBefore, onAfter…) can adjust or skip rows.', nodes: ['map'], edges: [1] },
      { title: 'Coalesce', text: 'Coalesce fields decide whether a row matches a record that already exists. Use a unique key such as employee number or email.', nodes: ['co'], edges: [2] },
      { title: 'Match: update', text: 'If a target record has the same coalesce value, it is updated rather than duplicated.', nodes: ['upd'], edges: [3] },
      { title: 'No match: insert', text: 'Rows with no match are inserted. With no coalesce field at all, every row is inserted — so every reload creates duplicates.', nodes: ['ins'], edges: [4] },
    ],
  },
  catalog: {
    id: 'catalog', kicker: 'How it flows', height: 345,
    title: 'From catalog item to fulfilled request',
    caption: 'One order (REQ) can hold several requested items (RITMs); each RITM is fulfilled on its own.',
    doc: doc('Request fulfilment', 'servicenow-platform/service-catalog/request-fulfillment.html'),
    nodes: [
      n('item', 100, 90, 'CI', 'Catalog item', 'form + variables', 'ui'),
      n('order', 300, 90, 'CT', 'Order', 'cart / Order Now', 'ui'),
      n('req', 500, 90, 'RQ', 'Request', 'REQ · whole order', 'data'),
      n('ritm', 700, 90, 'RI', 'RITM', 'one per item', 'data'),
      n('flow', 700, 255, 'FL', 'Flow', 'approvals + tasks', 'flow'),
      n('task', 900, 255, 'TK', 'Catalog task', 'SCTASK · the work', 'server'),
    ],
    edges: [
      { from: 'item', to: 'order' },
      { from: 'order', to: 'req' },
      { from: 'req', to: 'ritm' },
      { from: 'ritm', to: 'flow', label: 'starts' },
      { from: 'flow', to: 'task' },
    ],
    steps: [
      { title: 'Catalog item', text: 'What users order. Variables are the questions on its form; the answers are stored with the requested item.', nodes: ['item'], edges: [] },
      { title: 'Order', text: 'Users add items to the cart, or use Order Now for a single item.', nodes: ['order'], edges: [0] },
      { title: 'Request (REQ)', text: 'Submitting creates one request record (sc_request) for the whole order.', nodes: ['req'], edges: [1] },
      { title: 'Requested item (RITM)', text: 'Each item in the order becomes a requested item (sc_req_item). Fulfilment works on the RITM.', nodes: ['ritm'], edges: [2] },
      { title: 'Fulfilment flow', text: "The item's flow, built in Workflow Studio, runs on the RITM: approvals first, then the fulfilment steps.", nodes: ['flow'], edges: [3] },
      { title: 'Catalog tasks (SCTASK)', text: 'Catalog tasks (sc_task) give the actual work to fulfilment groups. When the work is done, the RITM closes, then the REQ.', nodes: ['task'], edges: [4] },
    ],
  },
  notification: {
    id: 'notification', kicker: 'How it flows', height: 345,
    title: 'How an email notification is sent',
    caption: 'Every notification answers three questions: when to send, who receives it, and what it contains.',
    doc: doc('Create a notification', 'platform-administration/t_CreateANotification.html'),
    nodes: [
      n('rec', 100, 90, 'DB', 'Record saved', 'insert or update', 'data'),
      n('evt', 100, 255, 'EV', 'Event fired', 'gs.eventQueue()', 'server'),
      n('reg', 300, 255, 'ER', 'Registry', 'event registered', 'mgmt'),
      n('when', 300, 90, 'W1', 'When to send', 'record or event', 'flow'),
      n('who', 500, 90, 'W2', 'Who receives', 'users, groups', 'flow'),
      n('what', 700, 90, 'W3', 'What it says', 'subject + body', 'flow'),
      n('mail', 900, 90, '@', 'Email sent', 'unless opted out', 'ui'),
    ],
    edges: [
      { from: 'rec', to: 'when' },
      { from: 'evt', to: 'reg' },
      { from: 'reg', to: 'when', label: 'event' },
      { from: 'when', to: 'who' },
      { from: 'who', to: 'what' },
      { from: 'what', to: 'mail' },
    ],
    steps: [
      { title: 'Trigger 1: a record changes', text: 'A notification can send when a record on its table is inserted or updated, filtered by conditions.', nodes: ['rec', 'when'], edges: [0] },
      { title: 'Trigger 2: an event', text: 'Or a script fires an event with gs.eventQueue(). The event name must exist in the Event Registry.', nodes: ['evt', 'reg'], edges: [1] },
      { title: 'When to send', text: '"Send when" is either Record inserted or updated, or Event is fired, plus optional conditions.', nodes: ['when'], edges: [2] },
      { title: 'Who will receive', text: 'Users, groups, users or groups held in fields of the record, or the event parameters.', nodes: ['who'], edges: [3] },
      { title: 'What it will contain', text: 'Subject and message, written directly or taken from an email template. Variables like ${number} pull values from the record.', nodes: ['what'], edges: [4] },
      { title: 'Email sent', text: 'Recipients can unsubscribe from a notification unless it is marked Mandatory.', nodes: ['mail'], edges: [5] },
    ],
  },
  acl: {
    id: 'acl', kicker: 'How it flows', height: 345,
    title: 'How access controls decide',
    caption: 'To see a field value, the user must pass the table ACL and the field ACL.',
    doc: doc('Access control lists', 'platform-security/access-control/exploring-access-control-list.html'),
    nodes: [
      n('req', 100, 90, 'US', 'User request', 'e.g. read a field', 'user'),
      n('table', 300, 90, 'T', 'Table ACL', 'incident.None', 'security'),
      n('field', 500, 90, 'F', 'Field ACL', 'incident.salary', 'security'),
      n('ok', 700, 90, '✓', 'Allowed', 'value returned', 'flow'),
      n('no', 500, 255, '✕', 'Denied', 'hidden / no rows', 'security'),
    ],
    edges: [
      { from: 'req', to: 'table' },
      { from: 'table', to: 'field', label: 'pass' },
      { from: 'field', to: 'ok', label: 'pass' },
      { from: 'table', to: 'no', label: 'fail', bad: true },
      { from: 'field', to: 'no', label: 'fail', bad: true },
    ],
    steps: [
      { title: 'The request', text: 'Every operation is checked: create, read, write or delete on a table, a field or another resource.', nodes: ['req'], edges: [] },
      { title: 'Table-level ACL', text: 'Matching Deny-Unless rules must all pass first, then at least one matching Allow-If rule. Inside one rule, roles, condition and script must all pass.', nodes: ['table'], edges: [0] },
      { title: 'Field-level ACL', text: 'Then the field: the most specific match is used, so incident.salary is checked before incident.*.', nodes: ['field'], edges: [1] },
      { title: 'Both passed', text: 'The value is returned.', nodes: ['ok'], edges: [2] },
      { title: 'Either failed', text: 'A failed table read hides the records; a failed field read hides just that field. Hiding a field on a form is not the same thing.', nodes: ['no'], edges: [3, 4] },
    ],
  },
  workflow: {
    id: 'workflow', kicker: 'How it flows', height: 345,
    title: 'The parts of a Workflow Studio flow',
    caption: 'Test a flow, then open its execution details to see each step’s inputs, outputs and timing.',
    doc: doc('Flows', 'build-workflows/workflow-studio/exploring-flows.html'),
    nodes: [
      n('trig', 100, 90, 'TR', 'Trigger', 'record or schedule', 'flow'),
      n('act', 300, 90, 'AC', 'Actions', 'steps that do work', 'server'),
      n('logic', 500, 90, 'IF', 'Flow logic', 'if, for each, wait', 'flow'),
      n('sub', 700, 90, 'SF', 'Subflow', 'reusable sequence', 'flow'),
      n('spoke', 300, 255, 'SP', 'Spoke', 'packaged actions', 'integration'),
    ],
    edges: [
      { from: 'trig', to: 'act' },
      { from: 'act', to: 'logic' },
      { from: 'logic', to: 'sub' },
      { from: 'spoke', to: 'act', label: 'provides' },
    ],
    steps: [
      { title: 'Trigger', text: 'A flow starts from a trigger: a record created or updated, a schedule, or an application trigger such as a Service Catalog request.', nodes: ['trig'], edges: [] },
      { title: 'Actions', text: 'Actions do the work: look up, create or update records, ask for approval, send email. Their outputs become data pills for later steps.', nodes: ['act'], edges: [0] },
      { title: 'Flow logic', text: 'Flow logic controls the path: If / Else, For Each, Wait for a condition, or run steps in parallel.', nodes: ['logic'], edges: [1] },
      { title: 'Subflows', text: 'A subflow is a reusable sequence with inputs and outputs that any flow can call.', nodes: ['sub'], edges: [2] },
      { title: 'Spokes', text: 'Spokes package ready-made actions for an application or third-party system, so you do not build them yourself.', nodes: ['spoke'], edges: [3] },
    ],
  },
  knowledge: {
    id: 'knowledge', kicker: 'How it flows', height: 345,
    title: 'Knowledge article lifecycle',
    caption: 'Each knowledge base chooses its publish and retire workflows: instant, or with approval.',
    doc: doc('Create a knowledge base', 'servicenow-platform/knowledge-management/create-a-knowledgebase.html'),
    nodes: [
      n('draft', 100, 90, 'DR', 'Draft', 'author writes', 'ui'),
      n('review', 300, 90, 'RV', 'Review', 'approval if needed', 'flow'),
      n('pub', 500, 90, 'PB', 'Published', 'visible to readers', 'data'),
      n('ret', 700, 90, 'RT', 'Retired', 'no longer shown', 'mgmt'),
      n('uc', 500, 255, 'UC', 'User criteria', 'who reads / writes', 'security'),
    ],
    edges: [
      { from: 'draft', to: 'review' },
      { from: 'review', to: 'pub' },
      { from: 'pub', to: 'ret' },
      { from: 'uc', to: 'pub', label: 'limits' },
    ],
    steps: [
      { title: 'Draft', text: 'An author with contribute rights writes the article in a knowledge base.', nodes: ['draft'], edges: [] },
      { title: 'Review', text: 'With an approval publish workflow, a reviewer approves before it goes live; with instant publish, this step is skipped.', nodes: ['review'], edges: [0] },
      { title: 'Published', text: 'Readers can now find the article in search, the portal and Virtual Agent.', nodes: ['pub'], edges: [1] },
      { title: 'Retired', text: 'Retiring removes it from what readers see without deleting it. Valid-to dates can retire articles automatically.', nodes: ['ret'], edges: [2] },
      { title: 'User criteria', text: 'Can read and Can contribute user criteria on the knowledge base (or article) decide who sees and who writes.', nodes: ['uc'], edges: [3] },
    ],
  },
};

// ---------- which one? ----------
export const sorters = {
  whichTool: {
    title: 'Pick the right tool',
    caption: 'Form behaviour, data rules, server logic or security? Each scenario has one best fit.',
    options: ['UI policy', 'Client script', 'Data policy', 'Business rule', 'ACL'],
    rounds: [
      { scenario: 'Make Category mandatory on the incident form, without writing code.', answer: 'UI policy', why: 'UI policies set fields mandatory, read-only or hidden on forms, with no scripting.' },
      { scenario: 'A field must be mandatory for records created by imports and web services too, not just the form.', answer: 'Data policy', why: 'Data policies are enforced on the server for every entry path; UI policies only act on forms.' },
      { scenario: 'Users without the hr_admin role must not be able to read the salary field anywhere.', answer: 'ACL', why: 'Only an ACL secures data. Hiding a field on a form still leaves it visible in lists, exports and APIs.' },
      { scenario: 'Show a message the moment the Priority field changes on the form.', answer: 'Client script', why: 'An onChange client script runs in the browser as soon as the field value changes.' },
      { scenario: 'Set the assignment group automatically just before the record is saved, whatever created it.', answer: 'Business rule', why: 'A before business rule runs on the server for every save path and can set fields on current.' },
      { scenario: 'Show Close notes, and make it mandatory, only when State is Resolved.', answer: 'UI policy', why: 'A UI policy with a condition on State, with actions for visible and mandatory.' },
      { scenario: 'Close all child tasks after the parent change request is closed.', answer: 'Business rule', why: 'An after business rule updates related records once the parent is saved.' },
    ],
  },
  scope: {
    title: 'Personalise, configure or customise?',
    caption: 'Choose the lowest-impact change. Customisations (code, changed baseline objects) are what upgrades have to review.',
    options: ['Personalise', 'Configure', 'Customise'],
    rounds: [
      { scenario: 'Rearrange the columns you see in your own incident list.', answer: 'Personalise', why: 'Personalisation changes only your own view; nobody else is affected.' },
      { scenario: 'Add an existing field to the shared incident form layout.', answer: 'Configure', why: 'Form configuration with platform tools, no code. Everyone using that view sees it.' },
      { scenario: 'Add a new choice value to the Category field.', answer: 'Configure', why: 'Choice lists are configured through the platform, not coded.' },
      { scenario: "Edit a baseline business rule's script so it behaves differently.", answer: 'Customise', why: 'Changing a baseline script is a customisation and is flagged for review during upgrades.' },
      { scenario: 'Pick your own theme and set your preferred list rows per page.', answer: 'Personalise', why: 'User preferences apply only to you.' },
      { scenario: 'Write a script include that changes how a baseline application processes records.', answer: 'Customise', why: 'Writing code that alters platform behaviour is customisation.' },
    ],
  },
  catalogTypes: {
    title: 'Catalog item, record producer or order guide?',
    caption: 'What does the user need to end up with?',
    options: ['Catalog item', 'Record producer', 'Order guide'],
    rounds: [
      { scenario: 'Order a laptop; IT fulfils it through a requested item and tasks.', answer: 'Catalog item', why: 'A standard catalog item creates a REQ and a RITM that a flow fulfils.' },
      { scenario: 'Report a broken printer from the portal, creating an incident.', answer: 'Record producer', why: 'A record producer creates a record on another table (here, incident) from a catalog form.' },
      { scenario: 'New hire: one guided form that orders a laptop, a phone and accounts together.', answer: 'Order guide', why: 'An order guide asks questions once and orders several items in one request.' },
      { scenario: 'Answers about a relocation decide which of several items get ordered.', answer: 'Order guide', why: 'Order guide rule bases choose items from the answers.' },
      { scenario: 'Submit an HR case from the employee portal.', answer: 'Record producer', why: 'It creates a case record, not a requested item.' },
    ],
  },
};

// ---------- put in order ----------
export const orders = {
  save: {
    title: 'Put the save sequence in order', caption: 'From the click to the background work.',
    prompt: 'Tap the steps in the order they run when a user saves a form.',
    sets: [{ name: 'Save', items: ['onSubmit client script', 'Before business rules', 'Database write', 'After business rules', 'Async business rules'], note: 'Display business rules are different: they run when the form loads.' }],
  },
  updateSets: {
    title: 'Put the update set steps in order', caption: 'From the development instance to production.',
    prompt: 'Tap the steps in order.',
    sets: [{ name: 'Update sets', items: ['Create and set current', 'Make the changes', 'Mark Complete', 'Retrieve on the target', 'Preview', 'Commit'], note: 'Commit is blocked until every preview problem is resolved.' }],
  },
  importSteps: {
    title: 'Put the import steps in order', caption: 'A first import with a transform map.',
    prompt: 'Tap the steps in order.',
    sets: [{ name: 'Import', items: ['Create the data source', 'Load into the import set', 'Create the transform map', 'Map fields and set coalesce', 'Run the transform', 'Check the target records'], note: 'The import set table is staging: check it before you transform.' }],
  },
  knowledge: {
    title: 'Put the article lifecycle in order', caption: 'With an approval publish workflow.',
    prompt: 'Tap the states in order.',
    sets: [{ name: 'Lifecycle', items: ['Draft', 'Review', 'Published', 'Retired'], note: 'With instant publish, Review is skipped.' }],
  },
};

// ---------- spot the fault ----------
const row = (id, nodes, edges) => ({ id, height: 180, title: id, doc: null, nodes, edges, steps: [] });
export const faults = {
  import: {
    title: 'Spot the misconfiguration', caption: 'One component breaks the requirement. Tap it.',
    scenarios: [{
      question: 'Every nightly load creates duplicate user records.', fault: 'map',
      why: 'The transform map has no coalesce field, so every row is inserted. Set coalesce on a unique key such as employee number or email.',
      spec: row('fault-import', [
        n('src', 100, 90, 'DS', 'Data source', 'nightly user file', 'integration'),
        n('load', 366, 90, 'IS', 'Import set', 'staging rows', 'data'),
        n('map', 633, 90, 'TM', 'Transform map', 'coalesce: none', 'flow'),
        n('tgt', 900, 90, 'DB', 'User table', 'sys_user', 'data'),
      ], [{ from: 'src', to: 'load' }, { from: 'load', to: 'map' }, { from: 'map', to: 'tgt' }]),
    }],
  },
  acl: {
    title: 'Spot the misconfiguration', caption: 'One component breaks the requirement. Tap it.',
    scenarios: [{
      question: 'Salary is hidden on the form, yet itil users still see it in lists and exports.', fault: 'ui',
      why: 'A UI policy only changes the form in the browser. Lists, exports and APIs still return the value. Protect data with a read ACL on the field.',
      spec: row('fault-acl', [
        n('user', 100, 90, 'US', 'itil user', 'no salary role', 'user'),
        n('ui', 366, 90, 'UP', 'UI policy', 'hides Salary', 'ui'),
        n('form', 633, 90, 'FM', 'Form', 'Salary hidden', 'ui'),
        n('list', 900, 90, 'LS', 'List & export', 'Salary visible', 'data'),
      ], [{ from: 'user', to: 'ui' }, { from: 'ui', to: 'form' }, { from: 'form', to: 'list', dashed: true }]),
    }],
  },
  updateSets: {
    title: 'Spot the misconfiguration', caption: 'One component breaks the requirement. Tap it.',
    scenarios: [{
      question: 'Changes made in development never arrive in test.', fault: 'set',
      why: 'The work was captured in the Default update set. Make a named update set current before you start; captured updates can be moved into it afterwards.',
      spec: row('fault-us', [
        n('chg', 100, 90, 'CF', 'Make changes', 'in development', 'ui'),
        n('set', 366, 90, 'US', 'Update set', 'current: Default', 'mgmt'),
        n('get', 633, 90, 'IN', 'Retrieve', 'in test', 'integration'),
        n('commit', 900, 90, 'GO', 'Commit', 'nothing arrives', 'flow'),
      ], [{ from: 'chg', to: 'set' }, { from: 'set', to: 'get' }, { from: 'get', to: 'commit' }]),
    }],
  },
  notification: {
    title: 'Spot the misconfiguration', caption: 'One component breaks the requirement. Tap it.',
    scenarios: [{
      question: 'A notification set to send when an event is fired never sends.', fault: 'reg',
      why: 'An event name must be in the Event Registry before notifications can use it. Register it, with its table, and the notification will fire.',
      spec: row('fault-notif', [
        n('br', 100, 90, 'BR', 'Business rule', 'fires the event', 'server'),
        n('reg', 366, 90, 'ER', 'Registry', 'name not added', 'mgmt'),
        n('ntf', 633, 90, 'NT', 'Notification', 'when: event fired', 'flow'),
        n('mail', 900, 90, '@', 'Email', 'never sent', 'ui'),
      ], [{ from: 'br', to: 'reg' }, { from: 'reg', to: 'ntf' }, { from: 'ntf', to: 'mail' }]),
    }],
  },
};

// Which widgets appear in which lesson, in order.
export const lessonWidgets = {
  '2.2': [['sorter', 'scope']],
  '3.9': [['flow', 'notification'], ['fault', 'notification']],
  '4.1': [['flow', 'knowledge'], ['order', 'knowledge']],
  '4.2': [['flow', 'catalog'], ['sorter', 'catalogTypes']],
  '4.3': [['flow', 'workflow']],
  '5.2': [['flow', 'acl'], ['fault', 'acl']],
  '5.3': [['flow', 'importFlow'], ['order', 'importSteps'], ['fault', 'import']],
  '6.1': [['sorter', 'whichTool']],
  '6.2': [['flow', 'brTiming'], ['order', 'save']],
  '6.3': [['flow', 'updateSets'], ['order', 'updateSets'], ['fault', 'updateSets']],
};
