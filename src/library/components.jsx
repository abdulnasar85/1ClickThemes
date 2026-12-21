import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';
import { ThemeBoundary, cx, useTheme } from './ThemeProvider.jsx';

function useScope(theme) {
  return useTheme(theme);
}

function rootStyle(scope, style) {
  return { ...scope.tokens, ...style };
}

/* ── Actions ─────────────────────────────────────────────────────────────── */

export const Button = forwardRef(function Button(
  {
    theme,
    variant = 'primary',
    size = 'md',
    block = false,
    loading = false,
    icon,
    iconRight,
    children,
    className = '',
    style,
    type = 'button',
    disabled = false,
    ...rest
  },
  ref,
) {
  const scope = useScope(theme);
  return (
    <ThemeBoundary value={scope}>
      <button
        ref={ref}
        type={type}
        className={cx(
          'oct-button',
          `oct-button--${variant}`,
          `oct-button--${size}`,
          block && 'oct-button--block',
          loading && 'is-loading',
          className,
        )}
        style={rootStyle(scope, style)}
        data-oct-theme={scope.theme}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...rest}
      >
        {loading ? <span className="oct-spinner" aria-hidden="true" /> : icon}
        {children}
        {!loading && iconRight}
      </button>
    </ThemeBoundary>
  );
});

export function Toolbar({ theme, align = 'start', className = '', style, children, ...rest }) {
  const scope = useScope(theme);
  return (
    <ThemeBoundary value={scope}>
      <div
        role="toolbar"
        className={cx('oct-toolbar', `oct-toolbar--${align}`, className)}
        style={rootStyle(scope, style)}
        data-oct-theme={scope.theme}
        {...rest}
      >
        {children}
      </div>
    </ThemeBoundary>
  );
}

/* ── Forms ───────────────────────────────────────────────────────────────── */

export function Field({
  theme,
  label,
  htmlFor,
  hint,
  error,
  noteId,
  required = false,
  optional = false,
  className = '',
  style,
  children,
  ...rest
}) {
  const scope = useScope(theme);
  const note = error || hint;
  return (
    <ThemeBoundary value={scope}>
      <div
        className={cx('oct-field', error && 'is-invalid', className)}
        style={rootStyle(scope, style)}
        data-oct-theme={scope.theme}
        {...rest}
      >
        {label && (
          <div className="oct-field__head">
            <label className="oct-field__label" htmlFor={htmlFor}>
              {label}
              {required && <span className="oct-field__required" aria-hidden="true"> *</span>}
            </label>
            {optional && <span className="oct-field__optional">Optional</span>}
          </div>
        )}
        {children}
        {note && (
          <p
            id={noteId}
            className={cx('oct-field__note', error ? 'oct-field__error' : 'oct-field__hint')}
            role={error ? 'alert' : undefined}
          >
            {note}
          </p>
        )}
      </div>
    </ThemeBoundary>
  );
}

export const Input = forwardRef(function Input(
  {
    theme,
    label,
    hint,
    error,
    id,
    required = false,
    optional = false,
    size = 'md',
    prefix,
    suffix,
    className = '',
    style,
    inputClassName = '',
    ...rest
  },
  ref,
) {
  const scope = useScope(theme);
  const autoId = useId();
  const inputId = id || autoId;
  const noteId = `${inputId}-note`;

  const control = (
    <div
      className={cx(
        'oct-input-wrap',
        `oct-input-wrap--${size}`,
        error && 'is-invalid',
        prefix && 'has-prefix',
        suffix && 'has-suffix',
        className,
      )}
      style={rootStyle(scope, style)}
      data-oct-theme={scope.theme}
    >
      {prefix && <span className="oct-input__affix">{prefix}</span>}
      <input
        ref={ref}
        id={inputId}
        className={cx('oct-input', inputClassName)}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={hint || error ? noteId : undefined}
        required={required}
        {...rest}
      />
      {suffix && <span className="oct-input__affix">{suffix}</span>}
    </div>
  );

  if (!label && !hint && !error) {
    return <ThemeBoundary value={scope}>{control}</ThemeBoundary>;
  }

  return (
    <Field
      theme={theme}
      label={label}
      htmlFor={inputId}
      hint={hint}
      error={error}
      noteId={noteId}
      required={required}
      optional={optional}
    >
      {control}
    </Field>
  );
});

export const Textarea = forwardRef(function Textarea(
  {
    theme,
    label,
    hint,
    error,
    id,
    required = false,
    optional = false,
    rows = 4,
    className = '',
    style,
    ...rest
  },
  ref,
) {
  const scope = useScope(theme);
  const autoId = useId();
  const inputId = id || autoId;
  const noteId = `${inputId}-note`;

  const control = (
    <textarea
      ref={ref}
      id={inputId}
      rows={rows}
      className={cx('oct-textarea', className)}
      style={rootStyle(scope, style)}
      data-oct-theme={scope.theme}
      aria-invalid={error ? 'true' : undefined}
      aria-describedby={hint || error ? noteId : undefined}
      required={required}
      {...rest}
    />
  );

  if (!label && !hint && !error) {
    return <ThemeBoundary value={scope}>{control}</ThemeBoundary>;
  }

  return (
    <Field
      theme={theme}
      label={label}
      htmlFor={inputId}
      hint={hint}
      error={error}
      noteId={noteId}
      required={required}
      optional={optional}
    >
      {control}
    </Field>
  );
});

function normalizeOptions(options = []) {
  return options.map((option) => {
    if (typeof option === 'object' && option !== null) {
      return {
        value: option.value ?? option.label ?? '',
        label: option.label ?? String(option.value ?? ''),
        disabled: Boolean(option.disabled),
      };
    }
    return { value: option, label: String(option), disabled: false };
  });
}

export const Select = forwardRef(function Select(
  {
    theme,
    label,
    hint,
    error,
    id,
    required = false,
    optional = false,
    options = [],
    placeholder,
    className = '',
    style,
    ...rest
  },
  ref,
) {
  const scope = useScope(theme);
  const autoId = useId();
  const inputId = id || autoId;
  const noteId = `${inputId}-note`;
  const normalized = normalizeOptions(options);

  const control = (
    <select
      ref={ref}
      id={inputId}
      className={cx('oct-select', className)}
      style={rootStyle(scope, style)}
      data-oct-theme={scope.theme}
      aria-invalid={error ? 'true' : undefined}
      aria-describedby={hint || error ? noteId : undefined}
      required={required}
      {...rest}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {normalized.map((option) => (
        <option key={String(option.value)} value={option.value} disabled={option.disabled}>
          {option.label}
        </option>
      ))}
    </select>
  );

  if (!label && !hint && !error) {
    return <ThemeBoundary value={scope}>{control}</ThemeBoundary>;
  }

  return (
    <Field
      theme={theme}
      label={label}
      htmlFor={inputId}
      hint={hint}
      error={error}
      noteId={noteId}
      required={required}
      optional={optional}
    >
      {control}
    </Field>
  );
});

export const Checkbox = forwardRef(function Checkbox(
  {
    theme,
    label,
    description,
    hint,
    error,
    id,
    className = '',
    style,
    ...rest
  },
  ref,
) {
  const scope = useScope(theme);
  const autoId = useId();
  const inputId = id || autoId;
  const noteId = `${inputId}-note`;
  return (
    <ThemeBoundary value={scope}>
      <div
        className={cx('oct-checkbox-field', className)}
        style={rootStyle(scope, style)}
        data-oct-theme={scope.theme}
      >
        <label className="oct-checkbox" htmlFor={inputId}>
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            className="oct-checkbox__input"
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={hint || error ? noteId : undefined}
            {...rest}
          />
          {(label || description) && (
            <span className="oct-checkbox__copy">
              {label && <span className="oct-checkbox__label">{label}</span>}
              {description && <span className="oct-checkbox__description">{description}</span>}
            </span>
          )}
        </label>
        {(hint || error) && (
          <p
            id={noteId}
            className={cx('oct-field__note', error ? 'oct-field__error' : 'oct-field__hint')}
            role={error ? 'alert' : undefined}
          >
            {error || hint}
          </p>
        )}
      </div>
    </ThemeBoundary>
  );
});

export function RadioGroup({
  theme,
  label,
  name,
  options = [],
  value,
  defaultValue,
  onChange,
  hint,
  error,
  required = false,
  orientation = 'vertical',
  className = '',
  style,
  ...rest
}) {
  const scope = useScope(theme);
  const autoName = useId();
  const noteId = `${autoName}-note`;
  const groupName = name || autoName;
  const normalized = normalizeOptions(options);
  const [internal, setInternal] = useState(defaultValue ?? normalized[0]?.value ?? '');
  const current = value !== undefined ? value : internal;

  const select = (next) => {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };

  return (
    <ThemeBoundary value={scope}>
      <fieldset
        className={cx('oct-radio-group', className)}
        style={rootStyle(scope, style)}
        data-oct-theme={scope.theme}
        data-orientation={orientation}
        aria-describedby={hint || error ? noteId : undefined}
        {...rest}
      >
        {label && (
          <legend className="oct-field__label">
            {label}
            {required && <span className="oct-field__required" aria-hidden="true"> *</span>}
          </legend>
        )}
        <div className="oct-radio-group__options">
          {normalized.map((option) => (
            <label className="oct-radio" key={String(option.value)}>
              <input
                type="radio"
                name={groupName}
                value={option.value}
                checked={current === option.value}
                onChange={() => select(option.value)}
                disabled={option.disabled}
                className="oct-radio__input"
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
        {(hint || error) && (
          <p
            id={noteId}
            className={cx('oct-field__note', error ? 'oct-field__error' : 'oct-field__hint')}
            role={error ? 'alert' : undefined}
          >
            {error || hint}
          </p>
        )}
      </fieldset>
    </ThemeBoundary>
  );
}

function FormControl({ field, value, onValueChange, theme }) {
  const common = {
    theme,
    label: field.label,
    hint: field.hint,
    error: field.error,
    required: field.required,
    placeholder: field.placeholder,
    name: field.name,
  };

  switch (field.type) {
    case 'textarea':
      return (
        <Textarea
          {...common}
          rows={field.rows || 4}
          value={value ?? ''}
          onChange={(event) => onValueChange(event.target.value)}
        />
      );
    case 'select':
      return (
        <Select
          {...common}
          options={field.options || []}
          value={value ?? ''}
          onChange={(event) => onValueChange(event.target.value)}
        />
      );
    case 'checkbox':
      return (
        <Checkbox
          theme={theme}
          label={field.label}
          description={field.description || field.hint}
          name={field.name}
          checked={Boolean(value)}
          onChange={(event) => onValueChange(event.target.checked)}
          hint={field.description ? field.hint : undefined}
          error={field.error}
          required={field.required}
        />
      );
    case 'radio':
      return (
        <RadioGroup
          theme={theme}
          label={field.label}
          name={field.name}
          options={field.options || []}
          value={value ?? ''}
          onChange={onValueChange}
          hint={field.hint}
          error={field.error}
          required={field.required}
        />
      );
    default:
      return (
        <Input
          {...common}
          type={field.type || 'text'}
          value={value ?? ''}
          onChange={(event) => onValueChange(event.target.value)}
        />
      );
  }
}

function initialFieldValue(field) {
  if (field.defaultValue !== undefined) return field.defaultValue;
  if (field.type === 'checkbox') return Boolean(field.defaultChecked);
  if (field.type === 'select') {
    const first = (field.options || [])[0];
    return first && typeof first === 'object' ? first.value ?? '' : first ?? '';
  }
  return '';
}

export function Form({
  theme,
  eyebrow,
  title,
  description,
  fields = [],
  values,
  defaultValues = {},
  onChange,
  onSubmit,
  submitLabel = 'Save changes',
  cancelLabel,
  onCancel,
  columns = 2,
  footer,
  className = '',
  style,
  children,
  ...rest
}) {
  const scope = useScope(theme);
  const [internalValues, setInternalValues] = useState(() => ({ ...defaultValues }));
  const controlled = values !== undefined;
  const currentValues = controlled ? values : internalValues;

  const setFieldValue = (name, value) => {
    const nextValues = { ...currentValues, [name]: value };
    if (!controlled) setInternalValues(nextValues);
    onChange?.(name, value, nextValues);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const defaults = Object.fromEntries(
      fields.map((field) => [field.name, initialFieldValue(field)]),
    );
    onSubmit?.({ ...defaults, ...currentValues }, event);
  };

  return (
    <ThemeBoundary value={scope}>
      <form
        className={cx('oct-form', className)}
        style={rootStyle(scope, style)}
        data-oct-theme={scope.theme}
        onSubmit={handleSubmit}
        {...rest}
      >
        {(eyebrow || title || description) && (
          <header className="oct-form__header">
            {eyebrow && <span className="oct-eyebrow">{eyebrow}</span>}
            {title && <h2 className="oct-form__title">{title}</h2>}
            {description && <p className="oct-form__description">{description}</p>}
          </header>
        )}

        {fields.length > 0 && (
          <div className="oct-form__grid" data-columns={columns}>
            {fields.map((field) => (
              <div
                key={field.name}
                className={cx('oct-form__cell', field.colSpan === 2 && 'oct-form__field--wide')}
              >
                <FormControl
                  field={field}
                  value={currentValues[field.name] ?? initialFieldValue(field)}
                  onValueChange={(value) => setFieldValue(field.name, value)}
                  theme={theme}
                />
              </div>
            ))}
          </div>
        )}

        {children}

        {(footer || cancelLabel || submitLabel) && (
          <footer className="oct-form__actions">
            {footer || (
              <>
                {cancelLabel && (
                  <Button theme={theme} type="button" variant="ghost" onClick={onCancel}>
                    {cancelLabel}
                  </Button>
                )}
                {submitLabel && (
                  <Button theme={theme} type="submit" variant="primary">
                    {submitLabel}
                  </Button>
                )}
              </>
            )}
          </footer>
        )}
      </form>
    </ThemeBoundary>
  );
}

/* ── Data display ────────────────────────────────────────────────────────── */

function normalizeColumns(columns = []) {
  return columns.map((column, index) => {
    if (typeof column === 'string') return { key: column, label: column };
    return {
      key: column.key ?? column.dataKey ?? column.label ?? String(index),
      label: column.label ?? column.key ?? String(index),
      align: column.align,
      width: column.width,
      render: column.render,
    };
  });
}

export function Table({
  theme,
  columns = [],
  rows = [],
  caption,
  footer,
  density = 'comfortable',
  striped = true,
  hover = true,
  showHeader = true,
  empty = 'No records to show.',
  className = '',
  style,
  ...rest
}) {
  const scope = useScope(theme);
  const normalizedColumns = useMemo(() => normalizeColumns(columns), [columns]);

  return (
    <ThemeBoundary value={scope}>
      <div
        className={cx('oct-table-wrap', className)}
        style={rootStyle(scope, style)}
        data-oct-theme={scope.theme}
        {...rest}
      >
        <table
          className={cx(
            'oct-table',
            striped && 'oct-table--striped',
            hover && 'oct-table--hover',
            density === 'compact' && 'oct-table--compact',
          )}
        >
          {caption && <caption>{caption}</caption>}
          {showHeader && (
            <thead>
              <tr>
                {normalizedColumns.map((column) => (
                  <th
                    key={column.key}
                    scope="col"
                    style={{ textAlign: column.align, width: column.width }}
                  >
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td className="oct-table__empty" colSpan={Math.max(normalizedColumns.length, 1)}>
                  {empty}
                </td>
              </tr>
            ) : (
              rows.map((row, rowIndex) => (
                <tr key={row.id ?? row.key ?? rowIndex}>
                  {normalizedColumns.map((column) => (
                    <td key={column.key} style={{ textAlign: column.align }}>
                      {column.render ? column.render(row, rowIndex) : row[column.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
          {footer && (
            <tfoot>
              <tr>
                <td colSpan={Math.max(normalizedColumns.length, 1)}>{footer}</td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </ThemeBoundary>
  );
}

export function Card({
  theme,
  eyebrow,
  title,
  description,
  media,
  footer,
  as: Tag = 'article',
  className = '',
  style,
  children,
  ...rest
}) {
  const scope = useScope(theme);
  return (
    <ThemeBoundary value={scope}>
      <Tag
        className={cx('oct-card', className)}
        style={rootStyle(scope, style)}
        data-oct-theme={scope.theme}
        data-card={scope.themeInfo.style.card}
        data-shadow={scope.themeInfo.style.shadow}
        {...rest}
      >
        {media && <div className="oct-card__media">{media}</div>}
        {eyebrow && <span className="oct-eyebrow">{eyebrow}</span>}
        {title && <h3 className="oct-card__title">{title}</h3>}
        {description && <p className="oct-card__description">{description}</p>}
        {children}
        {footer && <footer className="oct-card__footer">{footer}</footer>}
      </Tag>
    </ThemeBoundary>
  );
}

export function Badge({ theme, tone = 'accent', className = '', style, children, ...rest }) {
  const scope = useScope(theme);
  return (
    <ThemeBoundary value={scope}>
      <span
        className={cx('oct-badge', `oct-badge--${tone}`, className)}
        style={rootStyle(scope, style)}
        data-oct-theme={scope.theme}
        {...rest}
      >
        {children}
      </span>
    </ThemeBoundary>
  );
}

export function Stat({
  theme,
  label,
  value,
  change,
  trend,
  hint,
  className = '',
  style,
  ...rest
}) {
  const scope = useScope(theme);
  return (
    <ThemeBoundary value={scope}>
      <div
        className={cx('oct-stat', className)}
        style={rootStyle(scope, style)}
        data-oct-theme={scope.theme}
        {...rest}
      >
        {label && <span className="oct-stat__label">{label}</span>}
        {value !== undefined && <strong className="oct-stat__value">{value}</strong>}
        {(change || trend) && (
          <span className={cx('oct-stat__change', trend && `is-${trend}`)}>
            {trend === 'up' && <span aria-hidden="true">▲ </span>}
            {trend === 'down' && <span aria-hidden="true">▼ </span>}
            {change}
          </span>
        )}
        {hint && <span className="oct-stat__hint">{hint}</span>}
      </div>
    </ThemeBoundary>
  );
}

/* ── Feedback ────────────────────────────────────────────────────────────── */

export function Alert({
  theme,
  tone = 'info',
  title,
  icon,
  onDismiss,
  dismissLabel = 'Dismiss',
  className = '',
  style,
  children,
  ...rest
}) {
  const scope = useScope(theme);
  return (
    <ThemeBoundary value={scope}>
      <div
        role={tone === 'danger' || tone === 'warning' ? 'alert' : 'status'}
        className={cx('oct-alert', `oct-alert--${tone}`, className)}
        style={rootStyle(scope, style)}
        data-oct-theme={scope.theme}
        {...rest}
      >
        {icon && <span className="oct-alert__icon" aria-hidden="true">{icon}</span>}
        <div className="oct-alert__copy">
          {title && <strong className="oct-alert__title">{title}</strong>}
          {children && <div className="oct-alert__body">{children}</div>}
        </div>
        {onDismiss && (
          <button
            type="button"
            className="oct-alert__dismiss"
            onClick={onDismiss}
            aria-label={dismissLabel}
          >
            ×
          </button>
        )}
      </div>
    </ThemeBoundary>
  );
}

export function EmptyState({
  theme,
  icon,
  title = 'Nothing here yet',
  description,
  action,
  className = '',
  style,
  children,
  ...rest
}) {
  const scope = useScope(theme);
  return (
    <ThemeBoundary value={scope}>
      <div
        className={cx('oct-empty', className)}
        style={rootStyle(scope, style)}
        data-oct-theme={scope.theme}
        {...rest}
      >
        {icon && <div className="oct-empty__icon" aria-hidden="true">{icon}</div>}
        <h3 className="oct-empty__title">{title}</h3>
        {description && <p className="oct-empty__description">{description}</p>}
        {children}
        {action && <div className="oct-empty__action">{action}</div>}
      </div>
    </ThemeBoundary>
  );
}

/* ── Navigation ──────────────────────────────────────────────────────────── */

export function Tabs({
  theme,
  items = [],
  activeId,
  defaultActiveId,
  onChange,
  label = 'Tabs',
  className = '',
  style,
  ...rest
}) {
  const scope = useScope(theme);
  const baseId = useId();
  const [internal, setInternal] = useState(() => defaultActiveId ?? items[0]?.id);
  const current = activeId !== undefined ? activeId : internal;
  const activeItem = items.find((item) => item.id === current) || items[0];

  const select = (id) => {
    if (activeId === undefined) setInternal(id);
    onChange?.(id);
  };

  const onKeyDown = (event, index) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % items.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + items.length) % items.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = items.length - 1;
    select(items[nextIndex].id);
    event.currentTarget.parentElement?.querySelectorAll('[role="tab"]')[nextIndex]?.focus();
  };

  return (
    <ThemeBoundary value={scope}>
      <div
        className={cx('oct-tabs', className)}
        style={rootStyle(scope, style)}
        data-oct-theme={scope.theme}
        {...rest}
      >
        <div className="oct-tabs__list" role="tablist" aria-label={label}>
          {items.map((item, index) => {
            const selected = item.id === activeItem?.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`${baseId}-tab-${item.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${item.id}`}
                tabIndex={selected ? 0 : -1}
                className={cx('oct-tabs__tab', selected && 'is-active')}
                onClick={() => select(item.id)}
                onKeyDown={(event) => onKeyDown(event, index)}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        {activeItem && (
          <div
            className="oct-tabs__panel"
            role="tabpanel"
            id={`${baseId}-panel-${activeItem.id}`}
            aria-labelledby={`${baseId}-tab-${activeItem.id}`}
            tabIndex={0}
          >
            {activeItem.content}
          </div>
        )}
      </div>
    </ThemeBoundary>
  );
}

export function Accordion({
  theme,
  items = [],
  defaultOpenIds = [],
  allowMultiple = true,
  className = '',
  style,
  ...rest
}) {
  const scope = useScope(theme);
  const [open, setOpen] = useState(() => new Set(defaultOpenIds));

  const toggle = (id, nextOpen) => {
    setOpen((previous) => {
      if (nextOpen) {
        if (previous.has(id)) return previous;
        const next = allowMultiple ? new Set(previous) : new Set();
        next.add(id);
        return next;
      }
      if (!previous.has(id)) return previous;
      const next = new Set(previous);
      next.delete(id);
      return next;
    });
  };

  return (
    <ThemeBoundary value={scope}>
      <div
        className={cx('oct-accordion', className)}
        style={rootStyle(scope, style)}
        data-oct-theme={scope.theme}
        {...rest}
      >
        {items.map((item) => (
          <details
            key={item.id}
            className="oct-accordion__item"
            open={open.has(item.id)}
            onToggle={(event) => toggle(item.id, event.currentTarget.open)}
          >
            <summary className="oct-accordion__summary">{item.title}</summary>
            <div className="oct-accordion__content">{item.content}</div>
          </details>
        ))}
      </div>
    </ThemeBoundary>
  );
}

export function Breadcrumbs({
  theme,
  items = [],
  separator = '/',
  ariaLabel = 'Breadcrumb',
  className = '',
  style,
  ...rest
}) {
  const scope = useScope(theme);
  return (
    <ThemeBoundary value={scope}>
      <nav
        className={cx('oct-breadcrumbs', className)}
        style={rootStyle(scope, style)}
        data-oct-theme={scope.theme}
        aria-label={ariaLabel}
        {...rest}
      >
        <ol>
          {items.map((item, index) => {
            const current = index === items.length - 1;
            let content = item.label;
            if (!current && item.href) {
              content = (
                <a href={item.href} onClick={item.onClick}>
                  {item.label}
                </a>
              );
            } else if (!current && item.onClick) {
              content = (
                <button type="button" className="oct-breadcrumbs__button" onClick={item.onClick}>
                  {item.label}
                </button>
              );
            }
            return (
              <li key={`${item.label}-${index}`}>
                <span className={cx('oct-breadcrumbs__item', current && 'is-current')} aria-current={current ? 'page' : undefined}>
                  {content}
                </span>
                {!current && <span className="oct-breadcrumbs__separator" aria-hidden="true">{separator}</span>}
              </li>
            );
          })}
        </ol>
      </nav>
    </ThemeBoundary>
  );
}

function paginationItems(page, pageCount) {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, index) => index + 1);
  const pages = new Set([1, pageCount, page - 1, page, page + 1]);
  const sorted = [...pages].filter((value) => value >= 1 && value <= pageCount).sort((a, b) => a - b);
  const output = [];
  sorted.forEach((value, index) => {
    if (index > 0 && value - sorted[index - 1] > 1) output.push('ellipsis');
    output.push(value);
  });
  return output;
}

export function Pagination({
  theme,
  page,
  defaultPage = 1,
  pageCount = 1,
  onChange,
  className = '',
  style,
  ...rest
}) {
  const scope = useScope(theme);
  const total = Math.max(1, pageCount);
  const [internal, setInternal] = useState(() => Math.min(Math.max(1, defaultPage), total));
  const rawCurrent = page !== undefined ? page : internal;
  const current = Math.min(Math.max(1, rawCurrent), total);
  const items = useMemo(() => paginationItems(current, total), [current, total]);

  const change = (next) => {
    const clamped = Math.min(Math.max(1, next), total);
    if (page === undefined) setInternal(clamped);
    onChange?.(clamped);
  };

  return (
    <ThemeBoundary value={scope}>
      <nav
        className={cx('oct-pagination', className)}
        style={rootStyle(scope, style)}
        data-oct-theme={scope.theme}
        aria-label="Pagination"
        {...rest}
      >
        <button
          type="button"
          className="oct-pagination__button"
          onClick={() => change(current - 1)}
          disabled={current <= 1}
          aria-label="Previous page"
        >
          ←
        </button>
        {items.map((item, index) =>
          item === 'ellipsis' ? (
            <span className="oct-pagination__ellipsis" key={`ellipsis-${index}`} aria-hidden="true">…</span>
          ) : (
            <button
              type="button"
              key={item}
              className={cx('oct-pagination__button', item === current && 'is-active')}
              aria-current={item === current ? 'page' : undefined}
              onClick={() => change(item)}
            >
              {item}
            </button>
          ),
        )}
        <button
          type="button"
          className="oct-pagination__button"
          onClick={() => change(current + 1)}
          disabled={current >= total}
          aria-label="Next page"
        >
          →
        </button>
        <span className="oct-pagination__status">
          Page {current} of {total}
        </span>
      </nav>
    </ThemeBoundary>
  );
}

/* ── Layout ──────────────────────────────────────────────────────────────── */

export function PageHeader({
  theme,
  eyebrow,
  title,
  description,
  actions,
  headingLevel = 1,
  className = '',
  style,
  children,
  ...rest
}) {
  const scope = useScope(theme);
  const level = Math.min(6, Math.max(1, Number(headingLevel) || 1));
  const Heading = `h${level}`;
  return (
    <ThemeBoundary value={scope}>
      <header
        className={cx('oct-page-header', className)}
        style={rootStyle(scope, style)}
        data-oct-theme={scope.theme}
        {...rest}
      >
        <div className="oct-page-header__copy">
          {eyebrow && <span className="oct-eyebrow">{eyebrow}</span>}
          {title && <Heading className="oct-page-header__title">{title}</Heading>}
          {description && <p className="oct-page-header__description">{description}</p>}
          {children}
        </div>
        {actions && <div className="oct-page-header__actions">{actions}</div>}
      </header>
    </ThemeBoundary>
  );
}

export function SectionHeader({
  theme,
  eyebrow,
  title,
  description,
  actions,
  headingLevel = 2,
  className = '',
  style,
  children,
  ...rest
}) {
  const scope = useScope(theme);
  const level = Math.min(6, Math.max(1, Number(headingLevel) || 2));
  const Heading = `h${level}`;
  return (
    <ThemeBoundary value={scope}>
      <header
        className={cx('oct-section-header', className)}
        style={rootStyle(scope, style)}
        data-oct-theme={scope.theme}
        {...rest}
      >
        <div className="oct-section-header__copy">
          {eyebrow && <span className="oct-eyebrow">{eyebrow}</span>}
          {title && <Heading className="oct-section-header__title">{title}</Heading>}
          {description && <p className="oct-section-header__description">{description}</p>}
          {children}
        </div>
        {actions && <div className="oct-section-header__actions">{actions}</div>}
      </header>
    </ThemeBoundary>
  );
}

/* ── Overlay ─────────────────────────────────────────────────────────────── */

export function Modal({
  theme,
  open = false,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
  className = '',
  style,
  ...rest
}) {
  const scope = useScope(theme);
  const dialogRef = useRef(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open && typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleClose = (event) => {
    if (event.target !== event.currentTarget) return;
    onClose?.();
  };

  const handleBackdrop = (event) => {
    if (event.target === dialogRef.current) onClose?.();
  };

  return (
    <ThemeBoundary value={scope}>
      <dialog
        ref={dialogRef}
        className={cx('oct-modal', `oct-modal--${size}`, className)}
        style={rootStyle(scope, style)}
        data-oct-theme={scope.theme}
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descriptionId : undefined}
        onClose={handleClose}
        onClick={handleBackdrop}
        {...rest}
      >
        <div className="oct-modal__panel">
          <header className="oct-modal__header">
            <div>
              {title && <h2 className="oct-modal__title" id={titleId}>{title}</h2>}
              {description && <p className="oct-modal__description" id={descriptionId}>{description}</p>}
            </div>
            {onClose && (
              <button type="button" className="oct-modal__close" onClick={onClose} aria-label="Close dialog">
                ×
              </button>
            )}
          </header>
          <div className="oct-modal__body">{children}</div>
          {footer && <footer className="oct-modal__footer">{footer}</footer>}
        </div>
      </dialog>
    </ThemeBoundary>
  );
}
