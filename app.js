const STORAGE_KEY = 'harborLanTaskTracker.projectData.v2';
const LEGACY_TASK_KEY = 'harborLanTaskTracker.tasks';
const CONTRIBUTOR_KEY = 'harborLanTaskTracker.contributor';
const defaultProjects = ['Organization Design', 'Workforce Transformation', 'Change Management', 'Culture', 'Ways of Working', 'Pegasus Integration'];
const owners = ['Alex River', 'Morgan Vale', 'Taylor Park'];
const riskBands = [
  { max: 4, name: 'Low' },
  { max: 9, name: 'Moderate' },
  { max: 15, name: 'High' },
  { max: 25, name: 'Critical' }
];
const developmentTickets = [
  { title: 'P1-1: Expand local data foundation', status: 'Complete', detail: 'Persist project-control records and preserve existing task data.' },
  { title: 'P1-2: Build RAID register and risk scoring', status: 'Complete', detail: 'Track risks, assumptions, issues and dependencies with agreed scoring.' },
  { title: 'P1-3: Add milestone sequencing', status: 'Complete', detail: 'Track milestone dates, predecessors, blocked work and critical path.' },
  { title: 'P1-4: Add decisions and change approvals', status: 'Complete', detail: 'Record decisions and change requests with workflow labels.' },
  { title: 'P1-5: Add local project creation', status: 'Complete', detail: 'Create and save projects for tasks and all project-related records.' },
  { title: 'P1-6: Add practice data and reset', status: 'Complete', detail: 'Seed eight practice tasks and confirm before resetting local records.' },
  { title: 'P2-1: Add owner workload and portfolio reporting', status: 'Complete', detail: 'Summarize estimated effort and portfolio exposure.' },
  { title: 'P2-2: Add local change history', status: 'Complete', detail: 'Record local create, edit, delete and workflow actions.' },
  { title: 'P2-3: Add executive summary and Kanban dashboard', status: 'Complete', detail: 'Show live records, tickets and roadmap in four status lanes.' },
  { title: 'P3-1: Verify expansion and data safety', status: 'Complete', detail: 'Verify migration, workflows, summaries and storage safety.' }
];
const roadmapItems = [
  { title: 'Local data foundation', status: 'Complete', detail: 'Versioned browser storage and task-data migration.' },
  { title: 'Project list management', status: 'Complete', detail: 'Add projects locally and offer them in every project selector.' },
  { title: 'Practice sample data and reset', status: 'Complete', detail: 'Seed eight fictional tasks and confirm before replacing local records.' },
  { title: 'RAID register and risk scoring', status: 'Complete', detail: 'Risk, assumption, issue and dependency records.' },
  { title: 'Milestones and sequencing', status: 'Complete', detail: 'Milestone dates, dependencies and critical-path visibility.' },
  { title: 'Decisions and change approvals', status: 'Complete', detail: 'Local decision and change workflow records.' },
  { title: 'Reporting and owner workload', status: 'Complete', detail: 'Portfolio summaries and estimated effort by owner.' },
  { title: 'Local change history', status: 'Complete', detail: 'Contributor-labelled history stored in this browser.' },
  { title: 'Executive summary and Kanban', status: 'Complete', detail: 'Four-lane view for project records, tickets and roadmap.' }
];
const kanbanLanes = [
  { id: 'todo', label: 'To do' },
  { id: 'progress', label: 'In progress' },
  { id: 'blocked', label: 'Blocked' },
  { id: 'done', label: 'Done' }
];

const byId = function (id) { return document.getElementById(id); };
const taskForm = byId('task-form');
const projectForm = byId('project-form');
const newProjectName = byId('new-project-name');
const projectError = byId('project-error');
const taskName = byId('task-name');
const taskProject = byId('task-project');
const taskOwner = byId('task-owner');
const taskDueDate = byId('task-due-date');
const taskPriority = byId('task-priority');
const taskStatus = byId('task-status');
const taskRisk = byId('task-risk');
const taskHours = byId('task-hours');
const formHeading = byId('form-heading');
const formError = byId('form-error');
const saveTask = byId('save-task');
const cancelEdit = byId('cancel-edit');
const searchInput = byId('search');
const filterProject = byId('filter-project');
const filterStatus = byId('filter-status');
const filterOwner = byId('filter-owner');
const filterOverdue = byId('filter-overdue');
const taskList = byId('task-list');
const taskCount = byId('task-count');
const summaryCards = byId('summary-cards');
const projectProgress = byId('project-progress');
const statusLine = byId('status-line');
const contributorSelect = byId('contributor');
const resetSampleDataButton = byId('reset-sample-data');
const kanbanTypeFilter = byId('kanban-type-filter');
const kanbanSearch = byId('kanban-search');

const raidForm = byId('raid-form');
const raidType = byId('raid-type');
const raidTitle = byId('raid-title');
const raidProject = byId('raid-project');
const raidOwner = byId('raid-owner');
const raidDate = byId('raid-date');
const raidStatus = byId('raid-status');
const riskFields = byId('risk-fields');
const riskProbability = byId('risk-probability');
const riskImpact = byId('risk-impact');
const riskMitigation = byId('risk-mitigation');
const raidDetails = byId('raid-details');
const raidError = byId('raid-error');
const raidList = byId('raid-list');
const saveRaid = byId('save-raid');
const cancelRaid = byId('cancel-raid');

const milestoneForm = byId('milestone-form');
const milestoneName = byId('milestone-name');
const milestoneProject = byId('milestone-project');
const milestoneOwner = byId('milestone-owner');
const milestoneStart = byId('milestone-start');
const milestoneTarget = byId('milestone-target');
const milestoneStatus = byId('milestone-status');
const milestonePredecessors = byId('milestone-predecessors');
const milestoneError = byId('milestone-error');
const milestoneList = byId('milestone-list');
const saveMilestone = byId('save-milestone');
const cancelMilestone = byId('cancel-milestone');

const governanceForm = byId('governance-form');
const governanceType = byId('governance-type');
const governanceTitle = byId('governance-title');
const governanceProject = byId('governance-project');
const governanceStatus = byId('governance-status');
const governanceDetails = byId('governance-details');
const governanceError = byId('governance-error');
const governanceList = byId('governance-list');
const saveGovernance = byId('save-governance');
const cancelGovernance = byId('cancel-governance');

let storageProblem = '';
let storageReadOnly = false;
let editingTaskId = null;
let editingRaidId = null;
let editingMilestoneId = null;
let editingGovernanceId = null;
let state = loadState();
let currentContributor = loadContributor();

function dateFromOffset(days) {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return year + '-' + month + '-' + day;
}

function newId(prefix) {
  return prefix + '-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
}

function emptyState() {
  return { projects: defaultProjects.slice(), tasks: [], raid: [], milestones: [], governance: [], history: [] };
}

function makeSampleState() {
  return {
    projects: defaultProjects.slice(),
    tasks: [
      { id: 'task-1', name: 'Practice: draft organization design principles', project: 'Organization Design', owner: 'Alex River', dueDate: dateFromOffset(-2), priority: '1', status: 'In Progress', risk: 'High', hoursEstimate: 8 },
      { id: 'task-2', name: 'Practice: map workforce transformation activities', project: 'Workforce Transformation', owner: 'Morgan Vale', dueDate: dateFromOffset(3), priority: '2', status: 'Not Started', risk: 'Medium', hoursEstimate: 12 },
      { id: 'task-3', name: 'Practice: review change readiness approach', project: 'Change Management', owner: 'Taylor Park', dueDate: dateFromOffset(8), priority: '3', status: 'Done', risk: 'Low', hoursEstimate: 4 },
      { id: 'task-4', name: 'Practice: define culture working themes', project: 'Culture', owner: 'Morgan Vale', dueDate: dateFromOffset(5), priority: '2', status: 'In Progress', risk: 'Medium', hoursEstimate: 6 },
      { id: 'task-5', name: 'Practice: confirm ways-of-working actions', project: 'Ways of Working', owner: 'Alex River', dueDate: dateFromOffset(-1), priority: '1', status: 'Not Started', risk: 'High', hoursEstimate: 10 },
      { id: 'task-6', name: 'Practice: prepare Pegasus integration checklist', project: 'Pegasus Integration', owner: 'Taylor Park', dueDate: dateFromOffset(10), priority: '3', status: 'Not Started', risk: 'Low', hoursEstimate: 5 },
      { id: 'task-7', name: 'Practice: test the pretend check-in flow', project: 'Pegasus Integration', owner: 'Morgan Vale', dueDate: dateFromOffset(-5), priority: '1', status: 'In Progress', risk: 'Medium', hoursEstimate: 3 },
      { id: 'task-8', name: 'Practice: print the moon-themed guest map', project: 'Change Management', owner: 'Taylor Park', dueDate: dateFromOffset(6), priority: '2', status: 'Not Started', risk: 'Low', hoursEstimate: 2 }
    ],
    raid: [
      { id: 'raid-risk-1', type: 'Risk', title: 'Key design decisions may be delayed', project: 'Organization Design', owner: 'Alex River', date: dateFromOffset(2), status: 'In Progress', probability: 4, impact: 5, mitigation: 'Schedule a decision workshop and confirm approver availability.', details: 'Delayed decisions could affect work-stream sequencing.' },
      { id: 'raid-issue-1', type: 'Issue', title: 'Work-stream inputs are incomplete', project: 'Workforce Transformation', owner: 'Morgan Vale', date: dateFromOffset(1), status: 'Open', probability: 0, impact: 0, mitigation: '', details: 'Several made-up sample inputs are still being checked.' },
      { id: 'raid-assumption-1', type: 'Assumption', title: 'Work-stream leads can review weekly', project: 'Ways of Working', owner: 'Taylor Park', date: dateFromOffset(7), status: 'Open', probability: 0, impact: 0, mitigation: '', details: 'Planning assumes a weekly review cadence.' },
      { id: 'raid-dependency-1', type: 'Dependency', title: 'Target operating model informs integration', project: 'Pegasus Integration', owner: 'Alex River', date: dateFromOffset(12), status: 'Open', probability: 0, impact: 0, mitigation: '', details: 'Integration planning depends on the agreed operating model.' }
    ],
    milestones: [
      { id: 'mile-1', name: 'Work-stream principles agreed', project: 'Organization Design', owner: 'Alex River', startDate: dateFromOffset(-4), targetDate: dateFromOffset(1), status: 'Done', predecessors: [] },
      { id: 'mile-2', name: 'Future-state design reviewed', project: 'Organization Design', owner: 'Morgan Vale', startDate: dateFromOffset(2), targetDate: dateFromOffset(6), status: 'In Progress', predecessors: ['mile-1'] },
      { id: 'mile-3', name: 'Transition approach confirmed', project: 'Organization Design', owner: 'Taylor Park', startDate: dateFromOffset(7), targetDate: dateFromOffset(12), status: 'Not Started', predecessors: ['mile-2'] }
    ],
    governance: [
      { id: 'gov-change-1', type: 'Change request', title: 'Align the work-stream review cadence', project: 'Ways of Working', details: 'Proposed weekly checkpoints across work streams.', status: 'Submitted', contributor: 'Alex River', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      { id: 'gov-decision-1', type: 'Decision', title: 'Use a shared principles baseline', project: 'Organization Design', details: 'Working decision for the made-up prototype plan.', status: 'Approved', contributor: 'Morgan Vale', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    ],
    history: [
      { id: 'history-start', occurredAt: new Date().toISOString(), contributor: 'Alex River', action: 'Initialized', summary: 'Made-up sample project records loaded.' }
    ]
  };
}

function setStorageProblem(message, readOnly) {
  storageProblem = message;
  if (readOnly) storageReadOnly = true;
}

function readStoredJson(raw, label) {
  try {
    return JSON.parse(raw);
  } catch (error) {
    setStorageProblem('Saved ' + label + ' could not be read. No saved data was removed; changes are disabled to avoid overwriting it.', true);
    return null;
  }
}

function isDateString(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parts = value.split('-').map(Number);
  const parsed = new Date(parts[0], parts[1] - 1, parts[2]);
  return parsed.getFullYear() === parts[0] &&
    parsed.getMonth() === parts[1] - 1 &&
    parsed.getDate() === parts[2];
}

function isValidState(value) {
  if (!value || typeof value !== 'object' ||
      !Array.isArray(value.tasks) || !Array.isArray(value.raid) ||
      !Array.isArray(value.milestones) || !Array.isArray(value.governance) ||
      !Array.isArray(value.history)) return false;
  const validProjects = value.projects === undefined ||
    (Array.isArray(value.projects) && value.projects.every(function (project) {
      return typeof project === 'string' && project.trim().length > 0;
    }) && new Set(value.projects.map(function (project) { return project.trim().toLowerCase(); })).size === value.projects.length);
  const hasText = function (record, fields) {
    return record && typeof record === 'object' &&
      fields.every(function (field) { return typeof record[field] === 'string'; });
  };
  const validTasks = value.tasks.every(function (item) {
    return hasText(item, ['id', 'name', 'project', 'owner', 'dueDate', 'status']) &&
      isDateString(item.dueDate) && Number.isFinite(Number(item.hoursEstimate));
  });
  const validRaid = value.raid.every(function (item) {
    return hasText(item, ['id', 'type', 'title', 'project', 'owner', 'date', 'status', 'mitigation', 'details']) &&
      ['Risk', 'Assumption', 'Issue', 'Dependency'].includes(item.type) && isDateString(item.date) &&
      (item.type !== 'Risk' || (Number(item.probability) >= 1 && Number(item.probability) <= 5 && Number(item.impact) >= 1 && Number(item.impact) <= 5));
  });
  const validMilestones = value.milestones.every(function (item) {
    return hasText(item, ['id', 'name', 'project', 'owner', 'startDate', 'targetDate', 'status']) &&
      isDateString(item.startDate) && isDateString(item.targetDate) && item.targetDate >= item.startDate &&
      Array.isArray(item.predecessors) && item.predecessors.every(function (id) {
        return typeof id === 'string' && value.milestones.some(function (candidate) { return candidate.id === id; });
      });
  });
  const validGovernance = value.governance.every(function (item) {
    return hasText(item, ['id', 'type', 'title', 'project', 'details', 'status', 'contributor', 'createdAt', 'updatedAt']);
  });
  const validHistory = value.history.every(function (item) {
    return hasText(item, ['id', 'occurredAt', 'contributor', 'action', 'summary']);
  });
  return validProjects && validTasks && validRaid && validMilestones && validGovernance && validHistory &&
    !hasDependencyCycle(value.milestones);
}

function includeReferencedProjects(projectData) {
  const recordProjects = projectData.tasks.concat(projectData.raid, projectData.milestones, projectData.governance)
    .map(function (record) { return record.project; });
  const projectsToKeep = defaultProjects.concat(projectData.projects || [], recordProjects);
  const seen = new Set();
  const savedProjects = projectsToKeep.filter(function (project) {
    const name = project.trim();
    const key = name.toLowerCase();
    if (!name || seen.has(key)) return false;
    seen.add(key);
    return true;
  }).map(function (project) { return project.trim(); });
  return Object.assign({}, projectData, { projects: savedProjects });
}

function migrateTasks(legacyTasks) {
  const projectMap = {
    'Venue Setup': 'Organization Design',
    'Speaker Program': 'Workforce Transformation',
    'Guest Experience': 'Change Management'
  };
  const oldNames = {
    'Confirm venue deposits': ['Draft organization design principles', 'Organization Design', 'High', 8],
    'Draft speaker run sheet': ['Map workforce transformation activities', 'Workforce Transformation', 'Medium', 12],
    'Send guest welcome notes': ['Review change readiness approach', 'Change Management', 'Low', 4],
    'Review room layout': ['Define culture working themes', 'Culture', 'Medium', 6],
    'Collect presenter introductions': ['Confirm ways-of-working actions', 'Ways of Working', 'High', 10],
    'Prepare check-in signs': ['Prepare Pegasus integration checklist', 'Pegasus Integration', 'Low', 5]
  };
  return legacyTasks.map(function (task) {
    const mapped = oldNames[task.name];
    return Object.assign({}, task, {
      project: (mapped && mapped[1]) || projectMap[task.project] || task.project,
      name: (mapped && mapped[0]) || task.name,
      risk: task.risk || (mapped && mapped[2]) || 'Low',
      hoursEstimate: Number(task.hoursEstimate !== undefined ? task.hoursEstimate : ((mapped && mapped[3]) || 0))
    });
  });
}

function saveInitialState(initialState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialState));
  } catch (error) {
    setStorageProblem('Browser storage is unavailable or full. Sample records are read-only and cannot be saved.', true);
  }
  return initialState;
}

function loadState() {
  let stored;
  let legacy;
  try {
    stored = localStorage.getItem(STORAGE_KEY);
    legacy = localStorage.getItem(LEGACY_TASK_KEY);
  } catch (error) {
    setStorageProblem('Browser storage could not be accessed. The tracker is read-only.', true);
    return emptyState();
  }

  if (stored !== null) {
    const parsed = readStoredJson(stored, 'project data');
    if (!parsed) return emptyState();
    if (!isValidState(parsed)) {
      setStorageProblem('Saved project data has an unexpected format. No data was changed; the tracker is read-only.', true);
      return emptyState();
    }
    return includeReferencedProjects(parsed);
  }

  const initialState = makeSampleState();
  if (legacy !== null) {
    const parsedLegacy = readStoredJson(legacy, 'task data');
    if (!Array.isArray(parsedLegacy)) {
      setStorageProblem('Saved task data has an unexpected format. No data was changed; the tracker is read-only.', true);
      return emptyState();
    }
    initialState.tasks = migrateTasks(parsedLegacy);
    initialState.history.unshift({
      id: newId('history'),
      occurredAt: new Date().toISOString(),
      contributor: 'Alex River',
      action: 'Migrated',
      summary: 'Existing task records were retained in the expanded local tracker.'
    });
  }
  return saveInitialState(initialState);
}

function loadContributor() {
  try {
    const saved = localStorage.getItem(CONTRIBUTOR_KEY);
    return owners.includes(saved) ? saved : owners[0];
  } catch (error) {
    setStorageProblem('Contributor selection could not be read from browser storage.', true);
    return owners[0];
  }
}

function persistMutation(mutator, action, summary) {
  if (storageReadOnly) {
    renderStatus();
    return false;
  }
  const nextState = JSON.parse(JSON.stringify(state));
  mutator(nextState);
  nextState.history.unshift({
    id: newId('history'),
    occurredAt: new Date().toISOString(),
    contributor: currentContributor,
    action: action,
    summary: summary
  });
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
  } catch (error) {
    setStorageProblem('Could not save this change to browser storage. The displayed records were not updated.', false);
    renderStatus();
    return false;
  }
  state = nextState;
  storageProblem = '';
  renderAll();
  return true;
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function fillSelect(select, values, allLabel) {
  select.replaceChildren();
  if (allLabel) {
    const option = makeElement('option', '', allLabel);
    option.value = '';
    select.appendChild(option);
  }
  values.forEach(function (value) {
    const option = makeElement('option', '', value);
    option.value = value;
    select.appendChild(option);
  });
}

function fillRiskScale(select) {
  fillSelect(select, ['1', '2', '3', '4', '5']);
}

function isoDays(value) {
  const parts = value.split('-').map(Number);
  return Math.floor(Date.UTC(parts[0], parts[1] - 1, parts[2]) / 86400000);
}

function dateDuration(start, end) {
  return Math.max(1, isoDays(end) - isoDays(start) + 1);
}

function formatDate(value) {
  if (!value) return '';
  const date = new Date(value + 'T00:00:00');
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

function formatTimestamp(value) {
  if (!value) return '';
  return new Date(value).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
}

function isOverdue(task) {
  if (task.status === 'Done' || !task.dueDate) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(task.dueDate + 'T00:00:00') < today;
}

function isDueThisWeek(task) {
  if (task.status === 'Done' || !task.dueDate) return false;
  const due = new Date(task.dueDate + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const nextWeek = new Date(today);
  nextWeek.setDate(nextWeek.getDate() + 7);
  return due >= today && due < nextWeek;
}

function riskScore(item) {
  return Number(item.probability) * Number(item.impact);
}

function riskBand(score) {
  const band = riskBands.find(function (item) { return score <= item.max; });
  return band ? band.name : 'Critical';
}

function addTable(container, headings, rows, emptyMessage) {
  container.replaceChildren();
  if (!rows.length) {
    container.appendChild(makeElement('div', 'empty', emptyMessage));
    return;
  }
  const table = makeElement('table');
  const thead = makeElement('thead');
  const headerRow = makeElement('tr');
  headings.forEach(function (heading) {
    headerRow.appendChild(makeElement('th', '', heading));
  });
  thead.appendChild(headerRow);
  table.appendChild(thead);
  const tbody = makeElement('tbody');
  rows.forEach(function (row) { tbody.appendChild(row); });
  table.appendChild(tbody);
  container.appendChild(table);
}

function addActionButtons(cell, editAction, deleteAction) {
  const edit = makeElement('button', 'link', 'Edit');
  edit.type = 'button';
  edit.disabled = storageReadOnly;
  edit.addEventListener('click', editAction);
  const remove = makeElement('button', 'link danger', 'Delete');
  remove.type = 'button';
  remove.disabled = storageReadOnly;
  remove.addEventListener('click', deleteAction);
  cell.appendChild(edit);
  cell.appendChild(remove);
}

function renderStatus() {
  statusLine.textContent = storageProblem || 'Local browser storage | Contributor labels are not verified; history is not tamper-proof.';
  statusLine.classList.toggle('status-warning', Boolean(storageProblem));
  document.querySelectorAll('form button[type="submit"]').forEach(function (button) {
    button.disabled = storageReadOnly;
  });
}

function renderSummary() {
  summaryCards.replaceChildren();
  const openTasks = state.tasks.filter(function (task) { return task.status !== 'Done'; });
  const pendingApprovals = state.governance.filter(function (item) { return item.status === 'Submitted'; }).length;
  const openIssues = state.raid.filter(function (item) { return item.type === 'Issue' && item.status !== 'Closed'; }).length;
  const elevatedRisks = state.raid.filter(function (item) {
    return item.type === 'Risk' && item.status !== 'Closed' && riskScore(item) >= 10;
  }).length;
  const blockedMilestones = state.milestones.filter(function (item) {
    return item.status !== 'Done' && item.predecessors.some(function (id) {
      const predecessor = state.milestones.find(function (milestone) { return milestone.id === id; });
      return predecessor && predecessor.status !== 'Done';
    });
  }).length;
  const cards = [
    { label: 'Open tasks', value: openTasks.length },
    { label: 'Overdue tasks', value: state.tasks.filter(isOverdue).length, alert: true },
    { label: 'Due this week', value: state.tasks.filter(isDueThisWeek).length },
    { label: 'Done', value: state.tasks.filter(function (task) { return task.status === 'Done'; }).length },
    { label: 'High / critical risks', value: elevatedRisks, alert: elevatedRisks > 0 },
    { label: 'Open issues', value: openIssues, alert: openIssues > 0 },
    { label: 'Blocked milestones', value: blockedMilestones, alert: blockedMilestones > 0 },
    { label: 'Pending approvals', value: pendingApprovals }
  ];
  cards.forEach(function (card) {
    const element = makeElement('div', card.alert ? 'card alert' : 'card');
    element.appendChild(makeElement('div', 'num', String(card.value)));
    element.appendChild(makeElement('div', 'lbl', card.label));
    summaryCards.appendChild(element);
  });
}

function getKanbanLane(status) {
  if (status === 'Blocked' || status === 'Rejected') return 'blocked';
  if (status === 'Done' || status === 'Closed' || status === 'Approved' || status === 'Complete') return 'done';
  if (status === 'In Progress' || status === 'Submitted') return 'progress';
  return 'todo';
}

function getKanbanItems() {
  const taskItems = state.tasks.map(function (task) {
    const dueLabel = isOverdue(task) ? 'Overdue · ' : 'Due ';
    return {
      type: 'Project task',
      title: task.name,
      status: task.status,
      lane: getKanbanLane(task.status),
      detail: task.project + ' · ' + task.owner + ' · ' + dueLabel + formatDate(task.dueDate) + ' · ' + Number(task.hoursEstimate || 0) + 'h · ' + (task.risk || 'Low') + ' risk'
    };
  });
  const raidItems = state.raid.map(function (item) {
    const score = item.type === 'Risk' ? ' · ' + riskScore(item) + ' / ' + riskBand(riskScore(item)) : '';
    return {
      type: 'RAID',
      title: item.title,
      status: item.status,
      lane: getKanbanLane(item.status),
      detail: item.type + ' · ' + item.project + ' · ' + item.owner + ' · Review ' + formatDate(item.date) + score
    };
  });
  const milestoneItems = state.milestones.map(function (item) {
    const blocked = isMilestoneBlocked(item);
    const predecessorText = blocked ? ' · Blocked by unfinished predecessor' : '';
    return {
      type: 'Milestone',
      title: item.name,
      status: item.status,
      lane: blocked ? 'blocked' : getKanbanLane(item.status),
      detail: item.project + ' · ' + item.owner + ' · Target ' + formatDate(item.targetDate) + predecessorText
    };
  });
  const governanceItems = state.governance.map(function (item) {
    return {
      type: 'Governance',
      title: item.title,
      status: item.status,
      lane: getKanbanLane(item.status),
      detail: item.type + ' · ' + item.project + ' · ' + item.contributor
    };
  });
  const ticketItems = developmentTickets.map(function (item) {
    return { type: 'Development ticket', title: item.title, status: item.status, lane: getKanbanLane(item.status), detail: item.detail };
  });
  const roadmapRecords = roadmapItems.map(function (item) {
    return { type: 'Roadmap', title: item.title, status: item.status, lane: getKanbanLane(item.status), detail: item.detail };
  });
  return taskItems.concat(raidItems, milestoneItems, governanceItems, ticketItems, roadmapRecords);
}

function renderKanban() {
  const query = kanbanSearch.value.trim().toLowerCase();
  const type = kanbanTypeFilter.value;
  const items = getKanbanItems().filter(function (item) {
    const text = (item.title + ' ' + item.detail + ' ' + item.status).toLowerCase();
    return (!type || item.type === type) && (!query || text.includes(query));
  });
  kanbanLanes.forEach(function (lane) {
    const container = byId('kanban-' + lane.id);
    const laneItems = items.filter(function (item) { return item.lane === lane.id; });
    byId('kanban-' + lane.id + '-count').textContent = String(laneItems.length);
    container.replaceChildren();
    if (!laneItems.length) {
      container.appendChild(makeElement('div', 'kanban-empty', 'No matching items.'));
      return;
    }
    laneItems.forEach(function (item) {
      const card = makeElement('article', 'kanban-card');
      const top = makeElement('div', 'kanban-card-top');
      top.appendChild(makeElement('span', 'kanban-type', item.type));
      top.appendChild(makeElement('span', 'kanban-status ' + lane.id, item.status));
      card.appendChild(top);
      card.appendChild(makeElement('h4', '', item.title));
      card.appendChild(makeElement('p', 'kanban-detail', item.detail));
      container.appendChild(card);
    });
  });
}

function renderProgress() {
  projectProgress.replaceChildren();
  state.projects.forEach(function (project) {
    const projectTasks = state.tasks.filter(function (task) { return task.project === project; });
    const completed = projectTasks.filter(function (task) { return task.status === 'Done'; }).length;
    const percent = projectTasks.length ? Math.round(completed / projectTasks.length * 100) : 0;
    const row = makeElement('div', 'progress-row');
    row.appendChild(makeElement('div', '', project));
    const bar = makeElement('div', 'bar');
    const fill = makeElement('span');
    fill.style.width = percent + '%';
    bar.appendChild(fill);
    row.appendChild(bar);
    row.appendChild(makeElement('div', '', percent + '%'));
    projectProgress.appendChild(row);
  });
}

function getFilteredTasks() {
  const query = searchInput.value.trim().toLowerCase();
  return state.tasks.filter(function (task) {
    if (query && !task.name.toLowerCase().includes(query)) return false;
    if (filterProject.value && task.project !== filterProject.value) return false;
    if (filterStatus.value && task.status !== filterStatus.value) return false;
    if (filterOwner.value && task.owner !== filterOwner.value) return false;
    if (filterOverdue.checked && !isOverdue(task)) return false;
    return true;
  });
}

function renderTasks() {
  taskList.replaceChildren();
  const filtered = getFilteredTasks();
  taskCount.textContent = filtered.length + (filtered.length === 1 ? ' task' : ' tasks');
  if (!filtered.length) {
    taskList.appendChild(makeElement('div', 'empty', 'No tasks match the current filters.'));
    return;
  }
  const table = makeElement('table');
  const thead = makeElement('thead');
  const headerRow = makeElement('tr');
  ['Task', 'Project', 'Owner', 'Due date', 'Priority', 'Risk', 'Est. hours', 'Status', 'Actions'].forEach(function (heading) {
    headerRow.appendChild(makeElement('th', '', heading));
  });
  thead.appendChild(headerRow);
  table.appendChild(thead);
  const tbody = makeElement('tbody');
  filtered.forEach(function (task) {
    const row = makeElement('tr', task.status === 'Done' ? 'done' : '');
    const nameCell = makeElement('td');
    nameCell.appendChild(makeElement('span', '', task.name));
    if (isOverdue(task)) nameCell.appendChild(makeElement('span', 'badge overdue', 'Overdue'));
    row.appendChild(nameCell);
    row.appendChild(makeElement('td', '', task.project));
    row.appendChild(makeElement('td', '', task.owner));
    row.appendChild(makeElement('td', '', formatDate(task.dueDate)));
    row.appendChild(makeElement('td', 'pri-' + task.priority, { '1': 'High', '2': 'Medium', '3': 'Low' }[task.priority] || 'Medium'));
    const riskCell = makeElement('td', 'risk risk-' + String(task.risk || 'Low').toLowerCase(), task.risk || 'Low');
    row.appendChild(riskCell);
    row.appendChild(makeElement('td', 'hours-cell', String(Number(task.hoursEstimate || 0))));

    const statusCell = makeElement('td');
    const statusSelect = makeElement('select');
    ['Not Started', 'In Progress', 'Done'].forEach(function (status) {
      const option = makeElement('option', '', status);
      option.value = status;
      option.selected = status === task.status;
      statusSelect.appendChild(option);
    });
    statusSelect.setAttribute('aria-label', 'Status for ' + task.name);
    statusSelect.disabled = storageReadOnly;
    statusSelect.addEventListener('change', function () {
      persistMutation(function (next) {
        const found = next.tasks.find(function (item) { return item.id === task.id; });
        if (found) found.status = statusSelect.value;
      }, 'Updated task', task.name + ' status changed to ' + statusSelect.value + '.');
    });
    statusCell.appendChild(statusSelect);
    row.appendChild(statusCell);

    const actions = makeElement('td');
    addActionButtons(actions, function () { startTaskEdit(task.id); }, function () {
      if (!window.confirm('Delete "' + task.name + '"?')) return;
      const saved = persistMutation(function (next) {
        next.tasks = next.tasks.filter(function (item) { return item.id !== task.id; });
      }, 'Deleted task', task.name + ' was deleted.');
      if (saved && editingTaskId === task.id) resetTaskForm();
    });
    row.appendChild(actions);
    tbody.appendChild(row);
  });
  table.appendChild(tbody);
  taskList.appendChild(table);
}

function renderWorkload() {
  const rows = owners.map(function (owner) {
    const openTasks = state.tasks.filter(function (task) { return task.owner === owner && task.status !== 'Done'; });
    const hours = openTasks.reduce(function (sum, task) { return sum + Number(task.hoursEstimate || 0); }, 0);
    const row = makeElement('tr');
    row.appendChild(makeElement('td', '', owner));
    row.appendChild(makeElement('td', '', String(openTasks.length)));
    row.appendChild(makeElement('td', '', hours.toFixed(1).replace(/\.0$/, '') + ' hours'));
    return row;
  });
  addTable(byId('owner-workload'), ['Owner', 'Open tasks', 'Estimated open effort'], rows, 'No owner workload to show.');
}

function renderRaid() {
  const rows = state.raid.slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); }).map(function (item) {
    const row = makeElement('tr');
    const itemCell = makeElement('td');
    itemCell.appendChild(makeElement('strong', '', item.title));
    itemCell.appendChild(makeElement('small', 'table-detail', item.details));
    row.appendChild(itemCell);
    row.appendChild(makeElement('td', '', item.type));
    row.appendChild(makeElement('td', '', item.project));
    row.appendChild(makeElement('td', '', item.owner));
    row.appendChild(makeElement('td', '', item.status));
    row.appendChild(makeElement('td', '', formatDate(item.date)));
    if (item.type === 'Risk') {
      const score = riskScore(item);
      row.appendChild(makeElement('td', 'score-' + riskBand(score).toLowerCase(), score + ' - ' + riskBand(score)));
    } else {
      row.appendChild(makeElement('td', '', '-'));
    }
    row.appendChild(makeElement('td', '', item.type === 'Risk' ? item.mitigation : '-'));
    const actions = makeElement('td');
    addActionButtons(actions, function () { startRaidEdit(item.id); }, function () {
      if (!window.confirm('Delete this ' + item.type.toLowerCase() + ' record?')) return;
      const saved = persistMutation(function (next) {
        next.raid = next.raid.filter(function (record) { return record.id !== item.id; });
      }, 'Deleted RAID item', item.type + ': ' + item.title + ' was deleted.');
      if (saved && editingRaidId === item.id) resetRaidForm();
    });
    row.appendChild(actions);
    return row;
  });
  addTable(raidList, ['Item', 'Type', 'Project', 'Owner', 'Status', 'Review / due', 'Risk score', 'Mitigation', 'Actions'], rows, 'No RAID records yet.');
}

function hasDependencyCycle(milestones) {
  const byId = new Map(milestones.map(function (item) { return [item.id, item]; }));
  const visiting = new Set();
  const visited = new Set();
  function visit(id) {
    if (visiting.has(id)) return true;
    if (visited.has(id)) return false;
    visiting.add(id);
    const item = byId.get(id);
    const dependencies = item ? item.predecessors : [];
    for (let index = 0; index < dependencies.length; index += 1) {
      if (byId.has(dependencies[index]) && visit(dependencies[index])) return true;
    }
    visiting.delete(id);
    visited.add(id);
    return false;
  }
  return milestones.some(function (item) { return visit(item.id); });
}

function criticalPathIds(projectMilestones) {
  const byId = new Map(projectMilestones.map(function (item) { return [item.id, item]; }));
  const successors = new Map(projectMilestones.map(function (item) { return [item.id, []]; }));
  projectMilestones.forEach(function (item) {
    item.predecessors.forEach(function (id) {
      if (successors.has(id)) successors.get(id).push(item.id);
    });
  });
  const duration = function (item) { return dateDuration(item.startDate, item.targetDate); };
  const earlyFinish = new Map();
  function calculateEarly(id) {
    if (earlyFinish.has(id)) return earlyFinish.get(id);
    const item = byId.get(id);
    const precedingFinish = item.predecessors.reduce(function (max, predecessorId) {
      return byId.has(predecessorId) ? Math.max(max, calculateEarly(predecessorId)) : max;
    }, 0);
    const finish = precedingFinish + duration(item);
    earlyFinish.set(id, finish);
    return finish;
  }
  projectMilestones.forEach(function (item) { calculateEarly(item.id); });
  const projectDuration = Math.max(0, ...earlyFinish.values());
  const lateFinish = new Map();
  function calculateLate(id) {
    if (lateFinish.has(id)) return lateFinish.get(id);
    const item = byId.get(id);
    const next = successors.get(id);
    const finish = next.length
      ? Math.min.apply(null, next.map(function (successorId) { return calculateLate(successorId) - duration(byId.get(successorId)); }))
      : projectDuration;
    lateFinish.set(id, finish);
    return finish;
  }
  projectMilestones.forEach(function (item) { calculateLate(item.id); });
  return new Set(projectMilestones.filter(function (item) {
    return lateFinish.get(item.id) - earlyFinish.get(item.id) === 0;
  }).map(function (item) { return item.id; }));
}

function isMilestoneBlocked(item) {
  return item.predecessors.some(function (id) {
    const predecessor = state.milestones.find(function (record) { return record.id === id; });
    return predecessor && predecessor.status !== 'Done';
  });
}

function renderMilestones() {
  const rows = state.milestones.slice().sort(function (a, b) {
    return String(a.startDate).localeCompare(String(b.startDate));
  }).map(function (item) {
    const path = criticalPathIds(state.milestones.filter(function (milestone) { return milestone.project === item.project; }));
    const blocked = isMilestoneBlocked(item);
    const overdue = item.status !== 'Done' && item.targetDate < dateFromOffset(0);
    const row = makeElement('tr', path.has(item.id) ? 'critical-row' : '');
    row.appendChild(makeElement('td', '', item.name));
    row.appendChild(makeElement('td', '', item.project));
    row.appendChild(makeElement('td', '', item.owner));
    row.appendChild(makeElement('td', '', formatDate(item.startDate)));
    row.appendChild(makeElement('td', '', formatDate(item.targetDate)));
    const stateLabel = blocked ? 'Blocked' : overdue ? 'Overdue' : item.status;
    row.appendChild(makeElement('td', blocked ? 'state-blocked' : overdue ? 'state-overdue' : '', stateLabel));
    const predecessorNames = item.predecessors.map(function (id) {
      const predecessor = state.milestones.find(function (record) { return record.id === id; });
      return predecessor ? predecessor.name : '';
    }).filter(Boolean).join(', ');
    row.appendChild(makeElement('td', '', predecessorNames || '-'));
    row.appendChild(makeElement('td', path.has(item.id) ? 'critical-label' : '', path.has(item.id) ? 'Critical path' : ''));
    const actions = makeElement('td');
    addActionButtons(actions, function () { startMilestoneEdit(item.id); }, function () {
      const dependents = state.milestones.filter(function (record) {
        return record.id !== item.id && record.predecessors.includes(item.id);
      });
      if (dependents.length) {
        milestoneError.textContent = 'This milestone is a predecessor for another milestone. Remove those links before deleting it.';
        return;
      }
      if (!window.confirm('Delete milestone "' + item.name + '"?')) return;
      const saved = persistMutation(function (next) {
        next.milestones = next.milestones.filter(function (record) { return record.id !== item.id; });
      }, 'Deleted milestone', item.name + ' was deleted.');
      if (saved && editingMilestoneId === item.id) resetMilestoneForm();
    });
    row.appendChild(actions);
    return row;
  });
  addTable(milestoneList, ['Milestone', 'Project', 'Owner', 'Start', 'Target', 'Status', 'Predecessors', 'Path', 'Actions'], rows, 'No milestones have been planned.');
}

function renderGovernance() {
  const rows = state.governance.slice().sort(function (a, b) {
    return String(b.updatedAt).localeCompare(String(a.updatedAt));
  }).map(function (item) {
    const row = makeElement('tr');
    row.appendChild(makeElement('td', '', item.type));
    const titleCell = makeElement('td');
    titleCell.appendChild(makeElement('strong', '', item.title));
    titleCell.appendChild(makeElement('small', 'table-detail', item.details));
    row.appendChild(titleCell);
    row.appendChild(makeElement('td', '', item.project));
    row.appendChild(makeElement('td', 'approval-' + item.status.toLowerCase().replace(/\s/g, '-'), item.status));
    row.appendChild(makeElement('td', '', item.contributor));
    row.appendChild(makeElement('td', '', formatTimestamp(item.updatedAt)));
    const actions = makeElement('td');
    addActionButtons(actions, function () { startGovernanceEdit(item.id); }, function () {
      if (!window.confirm('Delete this ' + item.type.toLowerCase() + ' record?')) return;
      const saved = persistMutation(function (next) {
        next.governance = next.governance.filter(function (record) { return record.id !== item.id; });
      }, 'Deleted governance record', item.type + ': ' + item.title + ' was deleted.');
      if (saved && editingGovernanceId === item.id) resetGovernanceForm();
    });
    row.appendChild(actions);
    return row;
  });
  addTable(governanceList, ['Type', 'Record', 'Project', 'Approval status', 'Recorded by', 'Updated', 'Actions'], rows, 'No project changes or decisions recorded.');
}

function renderHistory() {
  const rows = state.history.slice(0, 100).map(function (entry) {
    const row = makeElement('tr');
    row.appendChild(makeElement('td', '', formatTimestamp(entry.occurredAt)));
    row.appendChild(makeElement('td', '', entry.contributor));
    row.appendChild(makeElement('td', '', entry.action));
    row.appendChild(makeElement('td', '', entry.summary));
    return row;
  });
  addTable(byId('history-list'), ['When', 'Contributor label', 'Action', 'Record'], rows, 'No local changes recorded yet.');
}

function renderAll() {
  renderProjectOptions();
  renderSummary();
  renderKanban();
  renderProgress();
  renderTasks();
  renderRaid();
  renderMilestones();
  renderGovernance();
  renderWorkload();
  renderHistory();
  renderStatus();
  refreshPredecessors(selectedPredecessors());
}

resetSampleDataButton.addEventListener('click', function () {
  const confirmed = window.confirm('This replaces all saved projects, tasks, RAID records, milestones, decisions, change requests and local history with sample data. Your Recording as selection will stay. This cannot be undone. Continue?');
  if (!confirmed) return;
  const sampleState = makeSampleState();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleState));
  } catch (error) {
    setStorageProblem('Could not reset to sample data. Saved tracker records were not replaced.', false);
    renderStatus();
    return;
  }
  let legacyCleanupFailed = false;
  try {
    localStorage.removeItem(LEGACY_TASK_KEY);
  } catch (error) {
    legacyCleanupFailed = true;
  }
  state = sampleState;
  storageProblem = legacyCleanupFailed ? 'Sample data was reset, but older saved task data could not be cleared.' : '';
  storageReadOnly = false;
  projectForm.reset();
  clearFormError(projectError);
  resetTaskForm();
  resetRaidForm();
  resetMilestoneForm();
  resetGovernanceForm();
  searchInput.value = '';
  filterProject.value = '';
  filterStatus.value = '';
  filterOwner.value = '';
  filterOverdue.checked = false;
  kanbanTypeFilter.value = '';
  kanbanSearch.value = '';
  renderAll();
});

projectForm.addEventListener('submit', function (event) {
  event.preventDefault();
  clearFormError(projectError);
  const name = newProjectName.value.trim();
  if (!name) return setFormError(projectError, 'Enter a project name.', newProjectName);
  if (state.projects.some(function (project) { return project.toLowerCase() === name.toLowerCase(); })) {
    return setFormError(projectError, 'That project already exists.', newProjectName);
  }
  const saved = persistMutation(function (next) {
    next.projects.push(name);
  }, 'Added project', name + ' was added.');
  if (saved) {
    newProjectName.value = '';
    newProjectName.focus();
  }
});

function renderProjectOptions() {
  const projectControls = [
    { select: taskProject },
    { select: filterProject, allLabel: 'All projects' },
    { select: raidProject },
    { select: milestoneProject },
    { select: governanceProject }
  ];
  projectControls.forEach(function (control) {
    const selected = control.select.value;
    fillSelect(control.select, state.projects, control.allLabel);
    if (control.allLabel || state.projects.includes(selected)) control.select.value = selected;
  });
}

function clearFormError(errorElement) {
  errorElement.textContent = '';
}

function setFormError(errorElement, message, field) {
  errorElement.textContent = message;
  if (field) field.focus();
}

function resetTaskForm() {
  editingTaskId = null;
  taskForm.reset();
  taskPriority.value = '2';
  taskStatus.value = 'Not Started';
  taskRisk.value = 'Low';
  taskHours.value = '0';
  formHeading.textContent = 'Add a task';
  saveTask.textContent = 'Add task';
  cancelEdit.hidden = true;
  clearFormError(formError);
}

function startTaskEdit(id) {
  const task = state.tasks.find(function (item) { return item.id === id; });
  if (!task) return;
  editingTaskId = id;
  taskName.value = task.name;
  taskProject.value = task.project;
  taskOwner.value = task.owner;
  taskDueDate.value = task.dueDate;
  taskPriority.value = task.priority;
  taskStatus.value = task.status;
  taskRisk.value = task.risk || 'Low';
  taskHours.value = Number(task.hoursEstimate || 0);
  formHeading.textContent = 'Edit a task';
  saveTask.textContent = 'Save changes';
  cancelEdit.hidden = false;
  clearFormError(formError);
  byId('task-form-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
  taskName.focus();
}

taskForm.addEventListener('submit', function (event) {
  event.preventDefault();
  clearFormError(formError);
  const name = taskName.value.trim();
  const hours = Number(taskHours.value);
  if (!name) return setFormError(formError, 'Enter a task name.', taskName);
  if (!taskProject.value || !taskOwner.value || !taskDueDate.value) return setFormError(formError, 'Choose a project, owner and due date.', taskProject);
  if (!Number.isFinite(hours) || hours < 0 || hours > 10000) return setFormError(formError, 'Enter estimated hours from 0 to 10,000.', taskHours);
  const taskData = {
    name: name,
    project: taskProject.value,
    owner: taskOwner.value,
    dueDate: taskDueDate.value,
    priority: taskPriority.value,
    status: taskStatus.value,
    risk: taskRisk.value,
    hoursEstimate: hours
  };
  const summary = (editingTaskId ? 'Updated task: ' : 'Created task: ') + name + '.';
  const saved = persistMutation(function (next) {
    if (editingTaskId) {
      const existing = next.tasks.find(function (item) { return item.id === editingTaskId; });
      if (existing) Object.assign(existing, taskData);
    } else {
      next.tasks.unshift(Object.assign({ id: newId('task') }, taskData));
    }
  }, editingTaskId ? 'Updated task' : 'Created task', summary);
  if (saved) resetTaskForm();
});

cancelEdit.addEventListener('click', resetTaskForm);
searchInput.addEventListener('input', renderTasks);
filterProject.addEventListener('change', renderTasks);
filterStatus.addEventListener('change', renderTasks);
filterOwner.addEventListener('change', renderTasks);
filterOverdue.addEventListener('change', renderTasks);
kanbanTypeFilter.addEventListener('change', renderKanban);
kanbanSearch.addEventListener('input', renderKanban);

function resetRaidForm() {
  editingRaidId = null;
  raidForm.reset();
  raidStatus.value = 'Open';
  riskProbability.value = '3';
  riskImpact.value = '3';
  byId('raid-heading').textContent = 'Add a RAID item';
  saveRaid.textContent = 'Add RAID item';
  cancelRaid.hidden = true;
  clearFormError(raidError);
  toggleRiskFields();
}

function toggleRiskFields() {
  riskFields.hidden = raidType.value !== 'Risk';
}

function startRaidEdit(id) {
  const item = state.raid.find(function (record) { return record.id === id; });
  if (!item) return;
  editingRaidId = id;
  raidType.value = item.type;
  raidTitle.value = item.title;
  raidProject.value = item.project;
  raidOwner.value = item.owner;
  raidDate.value = item.date;
  raidStatus.value = item.status;
  riskProbability.value = String(item.probability || 3);
  riskImpact.value = String(item.impact || 3);
  riskMitigation.value = item.mitigation || '';
  raidDetails.value = item.details;
  byId('raid-heading').textContent = 'Edit a RAID item';
  saveRaid.textContent = 'Save changes';
  cancelRaid.hidden = false;
  toggleRiskFields();
  clearFormError(raidError);
  byId('raid-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

raidType.addEventListener('change', toggleRiskFields);
cancelRaid.addEventListener('click', resetRaidForm);
raidForm.addEventListener('submit', function (event) {
  event.preventDefault();
  clearFormError(raidError);
  const title = raidTitle.value.trim();
  const details = raidDetails.value.trim();
  if (!title) return setFormError(raidError, 'Enter a title.', raidTitle);
  if (!details) return setFormError(raidError, 'Enter details for this record.', raidDetails);
  if (!raidDate.value) return setFormError(raidError, 'Choose a review or due date.', raidDate);
  if (raidType.value === 'Risk' && !riskMitigation.value.trim()) return setFormError(raidError, 'Enter a mitigation or response for this risk.', riskMitigation);
  const itemData = {
    type: raidType.value,
    title: title,
    project: raidProject.value,
    owner: raidOwner.value,
    date: raidDate.value,
    status: raidStatus.value,
    probability: raidType.value === 'Risk' ? Number(riskProbability.value) : 0,
    impact: raidType.value === 'Risk' ? Number(riskImpact.value) : 0,
    mitigation: raidType.value === 'Risk' ? riskMitigation.value.trim() : '',
    details: details
  };
  const saved = persistMutation(function (next) {
    if (editingRaidId) {
      const existing = next.raid.find(function (record) { return record.id === editingRaidId; });
      if (existing) Object.assign(existing, itemData);
    } else {
      next.raid.unshift(Object.assign({ id: newId('raid') }, itemData));
    }
  }, editingRaidId ? 'Updated RAID item' : 'Created RAID item', itemData.type + ': ' + title + '.');
  if (saved) resetRaidForm();
});

function refreshPredecessors(selectedIds) {
  const selected = selectedIds || selectedPredecessors();
  const existing = state.milestones.filter(function (item) {
    return item.id !== editingMilestoneId && item.project === milestoneProject.value;
  });
  milestonePredecessors.replaceChildren();
  existing.forEach(function (item) {
    const option = makeElement('option', '', item.name + ' (' + item.project + ')');
    option.value = item.id;
    option.selected = selected.includes(item.id);
    milestonePredecessors.appendChild(option);
  });
}

function selectedPredecessors() {
  return Array.from(milestonePredecessors.options).filter(function (option) { return option.selected; }).map(function (option) { return option.value; });
}

function resetMilestoneForm() {
  editingMilestoneId = null;
  milestoneForm.reset();
  milestoneStatus.value = 'Not Started';
  byId('milestone-heading').textContent = 'Add a milestone';
  saveMilestone.textContent = 'Add milestone';
  cancelMilestone.hidden = true;
  clearFormError(milestoneError);
  refreshPredecessors([]);
}

function startMilestoneEdit(id) {
  const item = state.milestones.find(function (record) { return record.id === id; });
  if (!item) return;
  editingMilestoneId = id;
  milestoneName.value = item.name;
  milestoneProject.value = item.project;
  milestoneOwner.value = item.owner;
  milestoneStart.value = item.startDate;
  milestoneTarget.value = item.targetDate;
  milestoneStatus.value = item.status;
  refreshPredecessors(item.predecessors);
  byId('milestone-heading').textContent = 'Edit a milestone';
  saveMilestone.textContent = 'Save changes';
  cancelMilestone.hidden = false;
  clearFormError(milestoneError);
  byId('milestones-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

milestoneProject.addEventListener('change', function () { refreshPredecessors([]); });
cancelMilestone.addEventListener('click', resetMilestoneForm);
milestoneForm.addEventListener('submit', function (event) {
  event.preventDefault();
  clearFormError(milestoneError);
  const name = milestoneName.value.trim();
  const predecessors = selectedPredecessors();
  if (!name) return setFormError(milestoneError, 'Enter a milestone name.', milestoneName);
  if (!milestoneStart.value || !milestoneTarget.value) return setFormError(milestoneError, 'Choose both a start and target date.', milestoneStart);
  if (milestoneTarget.value < milestoneStart.value) return setFormError(milestoneError, 'Target date must be on or after the start date.', milestoneTarget);
  const recordId = editingMilestoneId || newId('milestone');
  const itemData = {
    id: recordId,
    name: name,
    project: milestoneProject.value,
    owner: milestoneOwner.value,
    startDate: milestoneStart.value,
    targetDate: milestoneTarget.value,
    status: milestoneStatus.value,
    predecessors: predecessors
  };
  const candidate = state.milestones.filter(function (item) { return item.id !== recordId; }).concat([itemData]);
  if (hasDependencyCycle(candidate)) return setFormError(milestoneError, 'These predecessor links create a cycle. Remove one or more links.', milestonePredecessors);
  const candidateById = new Map(candidate.map(function (item) { return [item.id, item]; }));
  const invalidLink = candidate.find(function (item) {
    return item.predecessors.some(function (id) {
      const predecessor = candidateById.get(id);
      return !predecessor || predecessor.project !== item.project || predecessor.targetDate > item.startDate;
    });
  });
  if (invalidLink) return setFormError(milestoneError, 'Predecessors must be in the same project and reach their target date before this milestone starts.', milestoneStart);
  const completedWithOpenPredecessor = candidate.find(function (item) {
    return item.status === 'Done' && item.predecessors.some(function (id) {
      const predecessor = candidateById.get(id);
      return predecessor && predecessor.status !== 'Done';
    });
  });
  if (completedWithOpenPredecessor) return setFormError(milestoneError, 'A milestone cannot be marked done while a predecessor is unfinished.', milestoneStatus);
  const saved = persistMutation(function (next) {
    if (editingMilestoneId) {
      const existing = next.milestones.find(function (item) { return item.id === editingMilestoneId; });
      if (existing) Object.assign(existing, itemData);
    } else {
      next.milestones.push(itemData);
    }
  }, editingMilestoneId ? 'Updated milestone' : 'Created milestone', name + ' (' + itemData.project + ').');
  if (saved) resetMilestoneForm();
});

function resetGovernanceForm() {
  editingGovernanceId = null;
  governanceForm.reset();
  governanceStatus.value = 'Draft';
  byId('governance-heading').textContent = 'Add a project change or decision';
  saveGovernance.textContent = 'Add record';
  cancelGovernance.hidden = true;
  clearFormError(governanceError);
}

function startGovernanceEdit(id) {
  const item = state.governance.find(function (record) { return record.id === id; });
  if (!item) return;
  editingGovernanceId = id;
  governanceType.value = item.type;
  governanceTitle.value = item.title;
  governanceProject.value = item.project;
  governanceStatus.value = item.status;
  governanceDetails.value = item.details;
  byId('governance-heading').textContent = 'Edit project change or decision';
  saveGovernance.textContent = 'Save changes';
  cancelGovernance.hidden = false;
  clearFormError(governanceError);
  byId('governance-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

cancelGovernance.addEventListener('click', resetGovernanceForm);
governanceForm.addEventListener('submit', function (event) {
  event.preventDefault();
  clearFormError(governanceError);
  const title = governanceTitle.value.trim();
  const details = governanceDetails.value.trim();
  if (!title) return setFormError(governanceError, 'Enter a title.', governanceTitle);
  if (!details) return setFormError(governanceError, 'Enter the change description or decision rationale.', governanceDetails);
  const now = new Date().toISOString();
  const recordData = {
    type: governanceType.value,
    title: title,
    project: governanceProject.value,
    details: details,
    status: governanceStatus.value,
    contributor: currentContributor,
    updatedAt: now
  };
  const saved = persistMutation(function (next) {
    if (editingGovernanceId) {
      const existing = next.governance.find(function (record) { return record.id === editingGovernanceId; });
      if (existing) Object.assign(existing, recordData);
    } else {
      next.governance.unshift(Object.assign({ id: newId('governance'), createdAt: now }, recordData));
    }
  }, editingGovernanceId ? 'Updated governance record' : 'Created governance record', recordData.type + ': ' + title + ' (' + recordData.status + ').');
  if (saved) resetGovernanceForm();
});

function setupOptions() {
  renderProjectOptions();
  fillSelect(taskOwner, owners);
  fillSelect(filterOwner, owners, 'All owners');
  fillSelect(raidOwner, owners);
  fillSelect(milestoneOwner, owners);
  fillSelect(contributorSelect, owners);
  fillRiskScale(riskProbability);
  fillRiskScale(riskImpact);
  contributorSelect.value = currentContributor;
  contributorSelect.addEventListener('change', function () {
    const previous = currentContributor;
    try {
      localStorage.setItem(CONTRIBUTOR_KEY, contributorSelect.value);
      currentContributor = contributorSelect.value;
      renderStatus();
    } catch (error) {
      contributorSelect.value = previous;
      setStorageProblem('Contributor selection could not be saved.', false);
      renderStatus();
    }
  });
  refreshPredecessors();
}

setupOptions();
renderAll();
