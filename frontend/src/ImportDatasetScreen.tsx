import { useEffect, useMemo, useRef, useState } from 'react';
import type { ClipboardEvent, ReactNode } from 'react';
import {
  DATASET_STEPWISE_METHODS,
  DATASET_TRANSFORMATIONS,
  createImportedDatasetState,
  datasetGroups,
  importedAnalysisVariables,
  importedGroupChoices,
  importedUnknownVariables,
  importedVariableChoices,
  parseDataset,
  parseDatasetNumber
} from './importDataset';
import type { DatasetPreflight, ImportedDatasetState } from './importDataset';
import { SHAPE_OPTION_HELP, SHAPE_STEPWISE_OPTION_HELP } from './shapeDetails';
import type { ViewMode } from './viewMode';
import { viewModeLabel } from './viewMode';

type ImportDatasetScreenProps = {
  state: ImportedDatasetState | null;
  onChange: (state: ImportedDatasetState | null) => void;
  busy: boolean;
  runIssue: string | null;
  onRun: () => void;
  onOpenMeasurements: () => void;
  problem?: DatasetPreflight | null;
  runError?: string | null;
};

type DatasetControls = {
  state: ImportedDatasetState;
  onChange: (state: ImportedDatasetState) => void;
  busy: boolean;
};

const PREVIEW_ROWS = 8;
const PREVIEW_COLUMNS = 100;
const CHOICE_PAGE_SIZE = 100;

export const IMPORTED_RUN_ISSUE_ID = 'imported-run-issue';

export function ImportedRunButton({
  onRun, issue, busy, reading = false, className = 'primary'
}: {
  onRun: () => void;
  issue: string | null;
  busy: boolean;
  reading?: boolean;
  className?: string;
}) {
  return (
    <button
      className={`${className} imported-run-button`}
      type="button"
      onClick={() => { if (!busy && !reading && !issue) onRun(); }}
      disabled={busy || reading}
      aria-disabled={issue ? true : undefined}
      aria-busy={busy}
      aria-describedby={issue ? IMPORTED_RUN_ISSUE_ID : undefined}
      title={issue ?? undefined}
    >
      {busy ? 'Processing…' : 'Run Analysis'}
    </button>
  );
}

export default function ImportDatasetScreen({
  state, onChange, busy, runIssue, onRun, onOpenMeasurements, problem, runError
}: ImportDatasetScreenProps) {
  const [reading, setReading] = useState(false);
  const [fileError, setFileError] = useState('');
  const [editOpen, setEditOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const readSequence = useRef(0);

  const currentSource = state?.source;
  useEffect(() => {
    setReading(false);
    return () => { readSequence.current += 1; };
  }, [currentSource]);

  async function loadFile(file: File) {
    const request = ++readSequence.current;
    setReading(true);
    setFileError('');
    try {
      const text = new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer());
      const next = createImportedDatasetState(file.name, parseDataset(text));
      if (readSequence.current !== request) return;
      setEditOpen(next.groupColumn < 0 || next.groups.length < 2 || next.variables.length === 0);
      onChange(next);
    } catch (failure) {
      if (readSequence.current !== request) return;
      setFileError(failure instanceof TypeError
        ? 'Save the file as UTF-8 CSV or tab-delimited text, then try again.'
        : failure instanceof Error ? failure.message : 'The file could not be read.');
    } finally {
      if (readSequence.current === request) setReading(false);
    }
  }

  const disabled = busy || reading;
  const data = state?.source.data;
  const analysisVariables = state ? importedAnalysisVariables(state) : [];
  const variableNames = data ? analysisVariables.map((column) => data.headers[column]) : [];
  const displayedVariables = variableNames.slice(0, 6).join(', ');
  const groups = state?.groups;
  const groupColumn = state?.groupColumn;
  const selectedRows = useMemo(() => {
    if (!groups || groupColumn === undefined || !data) return 0;
    const selected = new Set(groups);
    return data.rows.reduce((count, row) => count + Number(selected.has(row[groupColumn])), 0);
  }, [groups, groupColumn, data]);
  return (
    <div className="stack dataset-workspace">
      <section className="panel">
        <div className="section-title-row dataset-summary-heading">
          <h3>{state ? <span data-i18n-skip="true">{state.source.name}</span> : 'Choose a reference dataset'}</h3>
          <div className="import-actions">
            <label className="file-button">
              {state ? 'Replace dataset' : 'Choose dataset'}
              <input type="file" accept=".csv,.tsv,.txt,text/csv,text/plain,text/tab-separated-values" disabled={disabled} onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = '';
                if (file) void loadFile(file);
              }} />
            </label>
            <a className="secondary" href={`${import.meta.env.BASE_URL}fordisc-reference-dataset-template.csv`} download>
              Download blank CSV template
            </a>
            {state && <button className="secondary" type="button" disabled={disabled} onClick={() => {
              setFileError('');
              setEditOpen(false);
              onChange(null);
            }}>Clear dataset</button>}
          </div>
        </div>
        {!state && <p>Load a UTF-8 CSV or tab-delimited file with one row per reference individual and at least two groups. Rename the template’s measurement columns and enter numeric values, leaving missing measurements blank. Use unique IDs or remove the ID column.</p>}
        {reading && <p className="inline-status-text" role="status">Reading dataset…</p>}
        {state && data && <>
          <dl className="dataset-summary">
            <div><dt>Rows selected</dt><dd>{selectedRows} of {data.rows.length}</dd></div>
            <div><dt>Group column</dt><dd data-i18n-skip="true">{data.headers[state.groupColumn] ?? 'Choose a column'}</dd></div>
            <div><dt>Record IDs</dt><dd data-i18n-skip="true">{data.headers[state.idColumn] ?? 'Data row numbers'}</dd></div>
            <div><dt>Reference groups</dt><dd>{state.groups.length}</dd></div>
            <div><dt>Variables for this run</dt><dd data-i18n-skip="true">{displayedVariables || 'None'}{variableNames.length > 6 && ` + ${variableNames.length - 6} more`}</dd></div>
          </dl>
          <div className="import-actions dataset-run-actions">
            <ImportedRunButton onRun={onRun} issue={runIssue} busy={busy} reading={reading} />
            <button className="secondary" type="button" disabled={disabled} onClick={onOpenMeasurements}>Enter an unknown</button>
          </div>
        </>}
        {(fileError || runError) && <div className="warning-panel" role="alert">{fileError || runError}</div>}
        {problem?.error && <div className="warning-panel" role="alert">
          <strong>{problem.error}</strong>
          {problem.dependent_columns.length > 0 && <ul>
            {problem.dependent_columns.map((column) => <li key={column} data-i18n-skip="true">{variableNames[column]}</li>)}
          </ul>}
          {problem.counts.length > 0 && <p>
            Complete reference rows by group <span data-i18n-skip="true">
              {problem.counts.map(({ group, complete, total }) => `${group} ${complete}/${total}`).join(', ')}
            </span>
          </p>}
          {state && problem.dependent_columns.length > 0 && <button className="secondary compact-action" type="button" disabled={disabled}
            onClick={() => {
              const dependent = new Set(analysisVariables.filter((_, index) => problem.dependent_columns.includes(index)));
              onChange(state.classifyUnknown
                ? { ...state, unknownExcluded: [...new Set([...state.unknownExcluded, ...dependent])] }
                : { ...state, variables: state.variables.filter((column) => !dependent.has(column)) });
            }}>
            Remove dependent variables
          </button>}
        </div>}
      </section>
      {state && data && <>
        <details className="panel" open={editOpen} onToggle={(event) => setEditOpen(event.currentTarget.open)}>
          <summary>Edit selections</summary>
          {editOpen && <DatasetSelections state={state} onChange={onChange} busy={disabled} />}
        </details>
        <details className="panel table-panel" onToggle={(event) => setPreviewOpen(event.currentTarget.open)}>
          <summary>Data preview</summary>
          {previewOpen && <>
            <p className="helper-text">Showing the first {Math.min(PREVIEW_ROWS, data.rows.length)} rows{data.headers.length > PREVIEW_COLUMNS ? ` and ${PREVIEW_COLUMNS} columns` : ''}.</p>
            <div className="scroll-table dataset-table" tabIndex={0} role="region" aria-label="Imported data preview">
              <table>
                <caption className="sr-only">Imported data preview</caption>
                <thead><tr>{data.headers.slice(0, PREVIEW_COLUMNS).map((header) => <th scope="col" key={header} data-i18n-skip="true">{header}</th>)}</tr></thead>
                <tbody>{data.rows.slice(0, PREVIEW_ROWS).map((row, index) => <tr key={index}>
                  {row.slice(0, PREVIEW_COLUMNS).map((value, column) => <td key={column} data-i18n-skip="true">{value}</td>)}
                </tr>)}</tbody>
              </table>
            </div>
          </>}
        </details>
      </>}
    </div>
  );
}

function DatasetSelections({ state, onChange, busy }: DatasetControls) {
  const { source: { data }, groupColumn, idColumn, groups, variables } = state;
  const availableGroups = useMemo(() => datasetGroups(data, groupColumn), [data, groupColumn]);
  const eligibleGroups = useMemo(() => importedGroupChoices(data, groupColumn), [data, groupColumn]);
  const numericColumns = useMemo(() => importedVariableChoices(data, groupColumn, idColumn), [data, groupColumn, idColumn]);

  function changeMapping(nextGroup: number, nextId: number) {
    const eligible = importedGroupChoices(data, nextGroup);
    const nextVariables = importedVariableChoices(data, nextGroup, nextId);
    const nextVariableSet = new Set(nextVariables);
    const retainedVariables = variables.filter((column) => nextVariableSet.has(column));
    onChange({
      ...state,
      groupColumn: nextGroup,
      idColumn: nextId,
      groups: nextGroup === groupColumn ? groups : eligible,
      variables: variables.length && variables.length === numericColumns.length
        ? nextVariables : retainedVariables,
      excludeIdsText: nextId === idColumn ? state.excludeIdsText : ''
    });
  }

  return (
    <fieldset className="dataset-fieldset dataset-selection-fields" disabled={busy}>
      <legend className="sr-only">Columns, reference groups, and variables</legend>
      <div className="options-grid compact-options-grid">
        <label className="field-label">Group column
          <select value={groupColumn} onChange={(event) => {
            const column = Number(event.target.value);
            changeMapping(column, column === idColumn ? -1 : idColumn);
          }}>
            <option value={-1}>Choose a column</option>
            {data.headers.map((header, column) => <option key={column} value={column} data-i18n-skip="true">{header}</option>)}
          </select>
        </label>
        <label className="field-label">Record ID column
          <select value={idColumn} onChange={(event) => changeMapping(groupColumn, Number(event.target.value))}>
            <option value={-1}>Use data row numbers</option>
            {data.headers.map((header, column) => column !== groupColumn
              && <option key={column} value={column} data-i18n-skip="true">{header}</option>)}
          </select>
        </label>
      </div>
      {groupColumn >= 0 && <DatasetSelection
        label="Reference groups" choices={eligibleGroups} selected={groups}
        choiceLabel={(group) => `${group} (${availableGroups.get(group)})`}
        onChange={(selected) => onChange({ ...state, groups: selected })}
      />}
      {groupColumn >= 0 && (availableGroups.size > eligibleGroups.length
        || data.rows.some((row) => !row[groupColumn])) && <p className="helper-text">
        Rows with blank group labels or labels longer than 120 characters are excluded.
      </p>}
      <DatasetSelection
        label="Numeric variables" choices={numericColumns} selected={variables}
        choiceLabel={(column) => data.headers[column]}
        onChange={(selected) => onChange({ ...state, variables: selected })}
      />
      <p className="helper-text">Reference analysis uses rows with values for every selected variable. Blank, NA, N/A, and NaN count as missing.</p>
    </fieldset>
  );
}

function DatasetSelection<T extends string | number>({
  label, choices, selected, choiceLabel, onChange
}: {
  label: string; choices: T[]; selected: T[];
  choiceLabel: (choice: T) => string; onChange: (selected: T[]) => void;
}) {
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(CHOICE_PAGE_SIZE);
  const selectedSet = new Set(selected);
  const filter = query.trim().toLowerCase();
  const matching = filter ? choices.filter((choice) => choiceLabel(choice).toLowerCase().includes(filter)) : choices;
  const visible = matching.slice(0, visibleCount);
  return (
    <>
      <div className="section-title-row dataset-group-heading">
        <h4>{label} ({selected.length} selected)</h4>
        {choices.length > 0 && <div className="dataset-bulk-actions">
          <button className="secondary compact-action" type="button" aria-label={`Select all ${label.toLowerCase()}`}
            disabled={selected.length === choices.length}
            onClick={() => onChange(choices)}>Select all</button>
          <button className="secondary compact-action" type="button" aria-label={`Clear ${label.toLowerCase()} selection`} disabled={!selected.length}
            onClick={() => onChange([])}>Clear selection</button>
        </div>}
      </div>
      {(choices.length > CHOICE_PAGE_SIZE || query) && (
        <label className="field-label dataset-search">Filter {label.toLowerCase()}
          <input type="search" value={query} onChange={(event) => {
            setQuery(event.target.value);
            setVisibleCount(CHOICE_PAGE_SIZE);
          }} />
        </label>
      )}
      {visible.length > 0 ? <div className="dataset-options" role="group" aria-label={label}>
        {visible.map((choice) => <label key={choice} className="dataset-choice">
          <input type="checkbox" checked={selectedSet.has(choice)}
            onChange={(event) => {
              if (event.target.checked) selectedSet.add(choice);
              else selectedSet.delete(choice);
              onChange(choices.filter((item) => selectedSet.has(item)));
            }} />
          <span data-i18n-skip="true">{choiceLabel(choice)}</span>
        </label>)}
      </div> : <p className="helper-text">{filter ? 'No selections match this filter.' : 'No eligible columns or groups found.'}</p>}
      {visible.length < matching.length && (
        <button className="secondary compact-action" type="button" onClick={() => setVisibleCount(visibleCount + CHOICE_PAGE_SIZE)}>
          Show more {label.toLowerCase()} ({visible.length} of {matching.length})
        </button>
      )}
    </>
  );
}

export function ImportedMeasurementEntry({ state, onChange, busy }: DatasetControls) {
  const [pasteError, setPasteError] = useState('');
  const selected = new Set(importedUnknownVariables(state));

  function updateMeasurements(updates: Record<number, string>) {
    onChange({
      ...state,
      classifyUnknown: true,
      unknown: { ...state.unknown, ...updates },
      unknownExcluded: state.unknownExcluded.filter((column) => !(column in updates))
    });
    setPasteError('');
  }

  function pasteMeasurements(event: ClipboardEvent<HTMLInputElement>, start: number) {
    const pasted = event.clipboardData.getData('text/plain').replace(/(?:\r\n|\r|\n)$/, '');
    if (!/[\t\r\n]/.test(pasted)) return;
    event.preventDefault();
    const values = pasted.split(/\r\n|[\t\r\n]/).map((value) => value.trim());
    const columns = state.variables.slice(start, start + values.length);
    if (columns.length !== values.length || values.some((value) => value.length > 128)) {
      setPasteError('The pasted values do not fit the selected variable fields.');
      return;
    }
    updateMeasurements(Object.fromEntries(columns.map((column, index) => [column, values[index]])));
  }

  return (
    <fieldset className="panel dataset-fieldset dataset-workspace" disabled={busy}>
      <legend className="sr-only">Unknown measurements</legend>
      <div className="section-title-row dataset-summary-heading">
        <h3>Unknown measurements</h3>
        <button className="secondary compact-action" type="button" disabled={!Object.values(state.unknown).some(Boolean)} onClick={() => {
          setPasteError('');
          onChange({ ...state, classifyUnknown: false, unknown: {}, unknownExcluded: [] });
        }}>Clear measurements</button>
      </div>
      <label className="dataset-choice">
        <input type="checkbox" checked={state.classifyUnknown} onChange={(event) => onChange({ ...state, classifyUnknown: event.target.checked })} />
        <span>Classify an unknown</span>
      </label>
      {state.variables.length ? <>
        <p className="helper-text">Enter values or paste a spreadsheet row or column in the displayed order. Uncheck Use to exclude a measurement from this analysis.</p>
        {state.classifyUnknown && <p className="helper-text" role="status">
          {selected.size} {selected.size === 1 ? 'variable' : 'variables'} selected for this run.
        </p>}
        <div className="measurement-grid-compact dataset-measurements">
          {state.variables.map((column, index) => {
            const name = state.source.data.headers[column];
            const value = state.unknown[column] ?? '';
            const number = parseDatasetNumber(value);
            const included = selected.has(column);
            const invalid = state.classifyUnknown && included
              && (typeof number !== 'number' || (state.transformation !== 'none' && number <= 0));
            const inputId = `imported-measurement-${column}`;
            return <div key={column} className={`measurement-cell${invalid ? ' cell-error' : ''}`}>
              <div className="measurement-cell-top">
                <label htmlFor={inputId} data-i18n-skip="true"><code>{name}</code></label>
                <label className="dataset-choice dataset-measurement-use">
                  <input type="checkbox" checked={included} disabled={!value.trim()} aria-label={`Use ${name} in analysis`}
                    onChange={(event) => {
                      onChange({
                        ...state,
                        unknownExcluded: event.target.checked
                          ? state.unknownExcluded.filter((excluded) => excluded !== column)
                          : [...state.unknownExcluded, column]
                      });
                    }} />
                  Use
                </label>
              </div>
              <input id={inputId} className="value-input compact-value-input" inputMode="decimal" maxLength={128} value={value}
                aria-invalid={invalid || undefined} onPaste={(event) => pasteMeasurements(event, index)}
                onChange={(event) => updateMeasurements({ [column]: event.target.value })} />
            </div>;
          })}
        </div>
      </> : <p className="helper-text">Select variables in Import Dataset to enter an unknown.</p>}
      {pasteError && <p className="warning-panel" role="alert">{pasteError}</p>}
    </fieldset>
  );
}

type DatasetDisplayOptions = {
  viewMode: ViewMode;
  onViewModeChange: (value: ViewMode) => void;
  sortGroupsMode: 'distance' | 'group_name';
  onSortGroupsModeChange: (value: 'distance' | 'group_name') => void;
  classificationMatrixMode: 'counts' | 'percentages';
  onClassificationMatrixModeChange: (value: 'counts' | 'percentages') => void;
  typicalityDisplay: { f: boolean; chi: boolean; ranked: boolean };
  onToggleTypicalityDisplay: (key: 'f' | 'chi' | 'ranked') => void;
};

export function ImportedAnalysisOptions({
  state, onChange, busy, viewMode, onViewModeChange, sortGroupsMode, onSortGroupsModeChange,
  classificationMatrixMode, onClassificationMatrixModeChange, typicalityDisplay, onToggleTypicalityDisplay,
  exclusionActions, additionalControls
}: DatasetControls & DatasetDisplayOptions & { exclusionActions?: ReactNode; additionalControls?: ReactNode }) {
  const viewingMode = viewModeLabel(viewMode);
  const method = state.groups.length === 2 ? 'DFA' : state.groups.length >= 3 ? 'CVA' : '';
  return (
    <div className="options-workspace fordics-options-surface imported-analysis-options">
      <section className="options-hero-panel">
        <div>
          <p className="options-kicker">Analysis settings</p>
          <h3>Analysis Options</h3>
        </div>
      </section>

      <div className="options-command-grid imported-options-command-grid">
        <fieldset className="panel option-panel option-panel-primary dataset-fieldset" aria-labelledby="imported-core-options" disabled={busy}>
          <h3 id="imported-core-options">Core analysis</h3>
          <div className="options-form compact-field-stack">
            <div className="mini-field-grid">
              <label className="field-label">Outlier threshold
                <input className="seven-digit-input" value={state.outlierThreshold} inputMode="decimal" maxLength={40}
                  aria-describedby="imported-outlier-threshold-help"
                  onChange={(event) => onChange({ ...state, outlierThreshold: event.target.value })} />
              </label>
              <label className="field-label">Nearest neighbors
                <input className="seven-digit-input" value={state.nearestNeighborCount} inputMode="numeric" maxLength={40}
                  onChange={(event) => onChange({ ...state, nearestNeighborCount: event.target.value })} />
              </label>
            </div>
            <p id="imported-outlier-threshold-help" className="helper-text">The outlier threshold flags reference records for review.</p>
          </div>
        </fieldset>

        <fieldset className="panel option-panel exclude-option-panel dataset-fieldset" aria-labelledby="imported-exclude-ids-heading" disabled={busy}>
          <div className="section-title-row">
            <h3 id="imported-exclude-ids-heading">Exclude IDs</h3>
            <button className="secondary compact-action" type="button" disabled={!state.excludeIdsText.trim()}
              onClick={() => onChange({ ...state, excludeIdsText: '' })}>Clear exclusions</button>
          </div>
          <label className="sr-only" htmlFor="import-dataset-exclude-ids">Reference IDs to exclude</label>
          <textarea id="import-dataset-exclude-ids" className="exclude-ids-box" value={state.excludeIdsText}
            aria-describedby="imported-exclude-ids-instructions" placeholder="Enter one ID per line"
            onChange={(event) => onChange({ ...state, excludeIdsText: event.target.value })} />
          <p id="imported-exclude-ids-instructions" className="helper-text">Enter one reference ID per line.</p>
          {exclusionActions}
        </fieldset>
      </div>

      {additionalControls}

      <fieldset className="panel option-panel fordics-options-expansion-panel dataset-fieldset" aria-labelledby="imported-additional-options" disabled={busy}>
        <div className="section-title-row">
          <h3 id="imported-additional-options">Additional analysis options</h3>
        </div>
        <div className="legacy-option-grid">
          <div className="legacy-option-card active-legacy-option-card" role="group" aria-labelledby="import-dataset-transformation">
            <h4 id="import-dataset-transformation">Transformations</h4>
            {DATASET_TRANSFORMATIONS.map(({ value, label }) => (
              <label key={value}><input type="radio" name="import-dataset-transformation" checked={state.transformation === value}
                onChange={() => onChange({ ...state, transformation: value })} /> {label}</label>
            ))}
            {state.transformation === 'log' && <p className="helper-text">Log uses the natural log × 100. Nonpositive reference values count as missing.</p>}
            {state.transformation === 'shape' && <p className="helper-text">
              {SHAPE_OPTION_HELP}{state.stepwise !== 'none' && ` ${SHAPE_STEPWISE_OPTION_HELP}`}
            </p>}
          </div>
          <div className="legacy-option-card active-legacy-option-card stepwise-option-card" role="group" aria-labelledby="import-dataset-stepwise">
            <h4 id="import-dataset-stepwise">Stepwise selection</h4>
            {DATASET_STEPWISE_METHODS.map(({ value, label, threshold }) => (
              <label key={value}><input type="radio" name="import-dataset-stepwise" checked={state.stepwise === value}
                onChange={() => onChange({ ...state, stepwise: value, stepwiseThreshold: threshold })} /> {label}</label>
            ))}
            {state.stepwise !== 'none' && <>
              <p className="helper-text">
                {importedAnalysisVariables(state).length} candidate variables for this run. Min and Max control how many the model may retain.
              </p>
              <div className="stepwise-settings-grid">
                <label className="field-label">Min
                  <input className="stepwise-short-input" aria-label="Minimum variables" value={state.stepwiseMinVars} inputMode="numeric" maxLength={40}
                    onChange={(event) => onChange({ ...state, stepwiseMinVars: event.target.value })} />
                </label>
                <label className="field-label">Max
                  <input className="stepwise-short-input" aria-label="Maximum variables" value={state.stepwiseMaxVars} inputMode="numeric" placeholder="Auto" maxLength={40}
                    onChange={(event) => onChange({ ...state, stepwiseMaxVars: event.target.value })} />
                </label>
                <label className="field-label">Step
                  <input className="stepwise-step-input" value={state.stepwiseThreshold} inputMode="decimal" maxLength={40}
                    onChange={(event) => onChange({ ...state, stepwiseThreshold: event.target.value })} />
                </label>
              </div>
              <div className="stepwise-secondary-options" role="group" aria-label="Weighting">
                <label><input type="radio" name="import-dataset-stepwise-weighting" checked={state.stepwiseWeighting === 'unweighted'}
                  onChange={() => onChange({ ...state, stepwiseWeighting: 'unweighted' })} /> Unweighted</label>
                <label><input type="radio" name="import-dataset-stepwise-weighting" checked={state.stepwiseWeighting === 'weighted'}
                  onChange={() => onChange({ ...state, stepwiseWeighting: 'weighted' })} /> Weighted</label>
              </div>
              <label className="stepwise-turbo-row"><input type="checkbox" checked={state.stepwiseTurbo}
                onChange={(event) => onChange({ ...state, stepwiseTurbo: event.target.checked })} /> Turbo</label>
            </>}
          </div>
          <div className="legacy-option-card active-legacy-option-card" role="group" aria-labelledby="imported-sort-groups">
            <h4 id="imported-sort-groups">Sort groups</h4>
            <label><input type="radio" name="imported-sort-groups" checked={sortGroupsMode === 'distance'}
              onChange={() => onSortGroupsModeChange('distance')} /> Distance</label>
            <label><input type="radio" name="imported-sort-groups" checked={sortGroupsMode === 'group_name'}
              onChange={() => onSortGroupsModeChange('group_name')} /> Group name</label>
          </div>
          <div className="legacy-option-card active-legacy-option-card classify-case-option-card">
            <h4>Classify Case</h4>
            <label><input type="checkbox" checked={state.classifyUnknown}
              onChange={(event) => onChange({ ...state, classifyUnknown: event.target.checked })} /> Classify an unknown</label>
            <small className="helper-text">Unchecked runs reference-group classification only.</small>
            <h4 className="compact-subheading" id="imported-classification-rate">Classification Rate Estimation</h4>
            <div className="imported-rate-options" role="group" aria-labelledby="imported-classification-rate">
              <label><input type="radio" name="imported-classification-rate" checked={state.rate === 'loocv'}
                onChange={() => onChange({ ...state, rate: 'loocv' })} /> LOO (Jackknife; 1, N-1)</label>
              <label><input type="radio" name="imported-classification-rate" checked={state.rate === 'resubstitution'}
                onChange={() => onChange({ ...state, rate: 'resubstitution' })} /> Resubstitution (N, N)</label>
            </div>
          </div>
          <div className="legacy-option-card active-legacy-option-card" role="group" aria-labelledby="imported-classification-matrix">
            <h4 id="imported-classification-matrix">Classification matrix</h4>
            <label><input type="radio" name="imported-classification-matrix" checked={classificationMatrixMode === 'counts'}
              onChange={() => onClassificationMatrixModeChange('counts')} /> Counts</label>
            <label><input type="radio" name="imported-classification-matrix" checked={classificationMatrixMode === 'percentages'}
              onChange={() => onClassificationMatrixModeChange('percentages')} /> Percentages</label>
          </div>
          <div className="legacy-option-card active-legacy-option-card" role="group" aria-labelledby="imported-typicality-probabilities">
            <h4 id="imported-typicality-probabilities">Typicality probabilities</h4>
            <label><input type="checkbox" checked={typicalityDisplay.f} onChange={() => onToggleTypicalityDisplay('f')} /> Typ. F</label>
            <label><input type="checkbox" checked={typicalityDisplay.chi} onChange={() => onToggleTypicalityDisplay('chi')} /> Chi-square</label>
            <label><input type="checkbox" checked={typicalityDisplay.ranked} onChange={() => onToggleTypicalityDisplay('ranked')} /> Ranked</label>
          </div>
          <div className="legacy-option-card active-legacy-option-card viewing-mode-option-card" role="group" aria-labelledby="imported-viewing-mode">
            <h4 id="imported-viewing-mode">Viewing mode</h4>
            <label><input type="radio" name="imported-viewing-mode" checked={viewMode === 'standard'}
              onChange={() => onViewModeChange('standard')} /> {viewModeLabel('standard')}</label>
            <small className="helper-text">Current light interface and Apricot-based graph colors.</small>
            <label><input type="radio" name="imported-viewing-mode" checked={viewMode === 'high_contrast'}
              onChange={() => onViewModeChange('high_contrast')} /> {viewModeLabel('high_contrast')}</label>
            <small className="helper-text">Navy interface with soft-white text and subdued borders.</small>
            <label><input type="radio" name="imported-viewing-mode" checked={viewMode === 'color_vision'}
              onChange={() => onViewModeChange('color_vision')} /> {viewModeLabel('color_vision')}</label>
            <small className="helper-text">Graph colors, marker shapes, line styles, and patterns help distinguish groups.</small>
            <label><input type="radio" name="imported-viewing-mode" checked={viewMode === 'low_vision'}
              onChange={() => onViewModeChange('low_vision')} /> {viewModeLabel('low_vision')}</label>
            <small className="helper-text">Charcoal background with high-contrast text and visible focus outlines.</small>
            <span className="view-mode-current" role="status">Current: {viewingMode}{method && ` · ${method}`}</span>
          </div>
        </div>
      </fieldset>
    </div>
  );
}
