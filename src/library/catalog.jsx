import { useState } from 'react';
import {
  Accordion,
  Alert,
  Badge,
  Breadcrumbs,
  Button,
  Card,
  Checkbox,
  EmptyState,
  Form,
  Input,
  Modal,
  PageHeader,
  Pagination,
  RadioGroup,
  SectionHeader,
  Select,
  Stat,
  Table,
  Tabs,
  Textarea,
  Toolbar,
} from './components.jsx';

export const COMPONENT_GROUPS = [
  { id: 'actions', label: 'Actions' },
  { id: 'forms', label: 'Forms' },
  { id: 'data', label: 'Data display' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'navigation', label: 'Navigation' },
  { id: 'layout', label: 'Layouts' },
];

const sampleColumns = [
  { key: 'city', label: 'City' },
  { key: 'region', label: 'Region' },
  { key: 'signal', label: 'Signal' },
  { key: 'value', label: 'Value', align: 'right' },
  { key: 'status', label: 'Status' },
];

const sampleRows = [
  { key: 'sf', city: 'San Francisco', region: 'United States', signal: 'Search', value: 128, status: 'Accelerating' },
  { key: 'tokyo', city: 'Tokyo', region: 'Asia', signal: 'Returning', value: 96, status: 'Steady' },
  { key: 'rome', city: 'Rome', region: 'Europe', signal: 'Discovery', value: 74, status: 'Needs care' },
];

const sampleFields = [
  { name: 'workspace', label: 'Workspace name', type: 'text', placeholder: 'Acme Studio', defaultValue: 'Golden Gate Studio', required: true, colSpan: 2 },
  { name: 'region', label: 'Primary region', type: 'select', options: ['United States', 'Europe', 'Asia', 'Africa'], defaultValue: 'Europe', hint: 'Used for billing and theme defaults.' },
  { name: 'email', label: 'Contact email', type: 'email', placeholder: 'you@example.com', defaultValue: 'hello@example.com', required: true },
  { name: 'notes', label: 'Notes', type: 'textarea', rows: 3, placeholder: 'Anything we should know?', colSpan: 2 },
  { name: 'updates', label: 'Product updates', type: 'checkbox', description: 'Send a short monthly note about new cities and components.', defaultChecked: true },
];

const sampleTabs = [
  { id: 'overview', label: 'Overview', content: 'Every component inherits the palette, typography, radius and shadow of the theme passed to it.' },
  { id: 'tokens', label: 'Tokens', content: 'Tokens are read from the same metadata that generates the standalone theme CSS.' },
  { id: 'usage', label: 'Usage', content: 'Pass a theme slug to a component or wrap a whole subtree in ThemeProvider.' },
];

const sampleAccordion = [
  { id: 'start', title: 'Can I mix themes?', content: 'Yes. Each component reads its own theme prop, so two cards on one page can use different cities.' },
  { id: 'ssr', title: 'Does it need a stylesheet?', content: 'No. Import the component library CSS once; color, type and shape tokens arrive as inline custom properties.' },
  { id: 'a11y', title: 'Is it accessible?', content: 'Controls keep native semantics: labels, roles, focus rings, pressed states and keyboard navigation.' },
];

const sampleCrumbs = [
  { label: 'Home', href: '#home' },
  { label: 'Components', href: '#components' },
  { label: 'Components' },
];

const snippetEscape = (value = '') => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const jsonBlock = (name, value) => `const ${name} = ${JSON.stringify(value, null, 2)};\n`;

function ModalPreview({ theme, title, description, body, size, showFooter }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button theme={theme} onClick={() => setOpen(true)}>
        Open modal
      </Button>
      <Modal
        theme={theme}
        open={open}
        onClose={() => setOpen(false)}
        title={title}
        description={description}
        size={size}
        footer={
          showFooter ? (
            <>
              <Button variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setOpen(false)}>Confirm</Button>
            </>
          ) : null
        }
      >
        <p>{body}</p>
      </Modal>
    </>
  );
}

export const COMPONENT_CATALOG = [
  {
    id: 'button',
    name: 'Button',
    group: 'actions',
    description: 'Themed action button with variants, sizes, loading and icon slots.',
    defaults: {
      children: 'Save changes',
      variant: 'primary',
      size: 'md',
      block: false,
      loading: false,
      disabled: false,
    },
    controls: [
      { prop: 'children', label: 'Label', type: 'text', help: 'Button content.' },
      { prop: 'variant', label: 'Variant', type: 'select', options: ['primary', 'secondary', 'ghost', 'danger'], help: 'Visual hierarchy.' },
      { prop: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'], help: 'Button padding and type size.' },
      { prop: 'block', label: 'Full width', type: 'boolean', help: 'Stretch to the container width.' },
      { prop: 'loading', label: 'Loading', type: 'boolean', help: 'Shows a spinner and disables clicks.' },
      { prop: 'disabled', label: 'Disabled', type: 'boolean', help: 'Prevents interaction.' },
    ],
    render: (props) => <Button {...props} />,
    snippet: (props, theme) =>
      `<Button theme="${theme}" variant="${props.variant}" size="${props.size}"${props.block ? ' block' : ''}${props.loading ? ' loading' : ''}${props.disabled ? ' disabled' : ''}>${snippetEscape(props.children)}</Button>`,
  },
  {
    id: 'toolbar',
    name: 'Toolbar',
    group: 'actions',
    description: 'Groups related action buttons with consistent spacing and alignment.',
    defaults: { align: 'start' },
    controls: [
      { prop: 'align', label: 'Align', type: 'select', options: ['start', 'center', 'end', 'between'], help: 'Horizontal alignment of the actions.' },
    ],
    render: (props) => (
      <Toolbar {...props}>
        <Button variant="primary">Save</Button>
        <Button variant="secondary">Preview</Button>
        <Button variant="ghost">Cancel</Button>
      </Toolbar>
    ),
    snippet: (props, theme) =>
      `<Toolbar theme="${theme}" align="${props.align}">\n  <Button variant="primary">Save</Button>\n  <Button variant="secondary">Preview</Button>\n  <Button variant="ghost">Cancel</Button>\n</Toolbar>`,
  },
  {
    id: 'input',
    name: 'Input',
    group: 'forms',
    description: 'Labelled single-line input with hint, error, prefix/suffix and sizes.',
    defaults: {
      label: 'Email address',
      placeholder: 'you@example.com',
      type: 'email',
      size: 'md',
      hint: 'We only use this for receipts.',
      error: '',
      optional: false,
      disabled: false,
    },
    controls: [
      { prop: 'label', label: 'Label', type: 'text', help: 'Field label.' },
      { prop: 'placeholder', label: 'Placeholder', type: 'text', help: 'Empty-state hint inside the input.' },
      { prop: 'type', label: 'Type', type: 'select', options: ['text', 'email', 'password', 'number', 'search', 'url', 'tel'], help: 'Native input type.' },
      { prop: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'], help: 'Control density.' },
      { prop: 'hint', label: 'Hint', type: 'text', help: 'Helper copy below the field.' },
      { prop: 'error', label: 'Error', type: 'text', help: 'Validation message; replaces the hint.' },
      { prop: 'optional', label: 'Optional', type: 'boolean', help: 'Shows an Optional marker next to the label.' },
      { prop: 'disabled', label: 'Disabled', type: 'boolean', help: 'Disables the input.' },
    ],
    render: (props) => <Input {...props} />,
    snippet: (props, theme) =>
      `<Input\n  theme="${theme}"\n  label="${snippetEscape(props.label)}"\n  type="${props.type}"\n  placeholder="${snippetEscape(props.placeholder)}"\n ${props.hint ? ` hint="${snippetEscape(props.hint)}"` : ''}${props.error ? `\n  error="${snippetEscape(props.error)}"` : ''}${props.optional ? '\n  optional' : ''}${props.disabled ? '\n  disabled' : ''}\n/>`,
  },
  {
    id: 'textarea',
    name: 'Textarea',
    group: 'forms',
    description: 'Multi-line text field with label, hint, error and configurable rows.',
    defaults: {
      label: 'Notes',
      placeholder: 'Tell us what you need…',
      rows: 4,
      hint: '',
      error: '',
      optional: true,
    },
    controls: [
      { prop: 'label', label: 'Label', type: 'text', help: 'Field label.' },
      { prop: 'placeholder', label: 'Placeholder', type: 'text', help: 'Empty-state hint.' },
      { prop: 'rows', label: 'Rows', type: 'number', help: 'Visible text rows.' },
      { prop: 'hint', label: 'Hint', type: 'text', help: 'Helper copy below the field.' },
      { prop: 'error', label: 'Error', type: 'text', help: 'Validation message.' },
      { prop: 'optional', label: 'Optional', type: 'boolean', help: 'Shows an Optional marker.' },
    ],
    render: (props) => <Textarea {...props} />,
    snippet: (props, theme) =>
      `<Textarea\n  theme="${theme}"\n  label="${snippetEscape(props.label)}"\n  rows={${props.rows}}\n  placeholder="${snippetEscape(props.placeholder)}"${props.hint ? `\n  hint="${snippetEscape(props.hint)}"` : ''}${props.error ? `\n  error="${snippetEscape(props.error)}"` : ''}${props.optional ? '\n  optional' : ''}\n/>`,
  },
  {
    id: 'select',
    name: 'Select',
    group: 'forms',
    description: 'Native select with options, placeholder and validation states.',
    defaults: {
      label: 'Region',
      options: ['United States', 'Europe', 'Asia', 'Africa'],
      placeholder: 'Choose a region',
      hint: 'Themes are grouped by these regions.',
      error: '',
      disabled: false,
    },
    controls: [
      { prop: 'label', label: 'Label', type: 'text', help: 'Field label.' },
      { prop: 'placeholder', label: 'Placeholder', type: 'text', help: 'First disabled-looking empty option.' },
      { prop: 'options', label: 'Options (JSON)', type: 'json', help: 'Array of strings or { value, label } objects.' },
      { prop: 'hint', label: 'Hint', type: 'text', help: 'Helper copy below the field.' },
      { prop: 'error', label: 'Error', type: 'text', help: 'Validation message.' },
      { prop: 'disabled', label: 'Disabled', type: 'boolean', help: 'Disables the select.' },
    ],
    render: (props) => <Select {...props} />,
    snippet: (props, theme) =>
      `${jsonBlock('options', props.options)}\n<Select\n  theme="${theme}"\n  label="${snippetEscape(props.label)}"\n  options={options}\n  placeholder="${snippetEscape(props.placeholder)}"${props.hint ? `\n  hint="${snippetEscape(props.hint)}"` : ''}${props.disabled ? '\n  disabled' : ''}\n/>`,
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    group: 'forms',
    description: 'Checkbox with label, supporting description and validation copy.',
    defaults: {
      label: 'Email me about new themes',
      description: 'One short note when a new city ships.',
      hint: '',
      error: '',
      checked: false,
      disabled: false,
    },
    controls: [
      { prop: 'label', label: 'Label', type: 'text', help: 'Primary checkbox label.' },
      { prop: 'description', label: 'Description', type: 'text', help: 'Secondary supporting copy.' },
      { prop: 'hint', label: 'Hint', type: 'text', help: 'Helper copy below the checkbox.' },
      { prop: 'error', label: 'Error', type: 'text', help: 'Validation message.' },
      { prop: 'checked', label: 'Checked', type: 'boolean', help: 'Initial checked state.' },
      { prop: 'disabled', label: 'Disabled', type: 'boolean', help: 'Disables the checkbox.' },
    ],
    render: ({ checked, ...props }) => <Checkbox key={String(checked)} {...props} defaultChecked={checked} />,
    snippet: (props, theme) =>
      `<Checkbox\n  theme="${theme}"\n  label="${snippetEscape(props.label)}"\n  description="${snippetEscape(props.description)}"${props.hint ? `\n  hint="${snippetEscape(props.hint)}"` : ''}${props.error ? `\n  error="${snippetEscape(props.error)}"` : ''}${props.checked ? '\n  defaultChecked' : ''}${props.disabled ? '\n  disabled' : ''}\n/>`,
  },
  {
    id: 'radio-group',
    name: 'RadioGroup',
    group: 'forms',
    description: 'Accessible radio group with horizontal or vertical orientation.',
    defaults: {
      label: 'Plan',
      options: ['Starter', 'Studio', 'Agency'],
      defaultValue: 'Studio',
      hint: 'Switch plans at any time.',
      error: '',
      orientation: 'vertical',
    },
    controls: [
      { prop: 'label', label: 'Label', type: 'text', help: 'Fieldset legend.' },
      { prop: 'options', label: 'Options (JSON)', type: 'json', help: 'Array of strings or { value, label } objects.' },
      { prop: 'defaultValue', label: 'Default value', type: 'text', help: 'Initially selected option.' },
      { prop: 'hint', label: 'Hint', type: 'text', help: 'Helper copy.' },
      { prop: 'error', label: 'Error', type: 'text', help: 'Validation message.' },
      { prop: 'orientation', label: 'Orientation', type: 'select', options: ['vertical', 'horizontal'], help: 'Stack or inline the options.' },
    ],
    render: (props) => <RadioGroup key={`${props.defaultValue}-${props.orientation}`} {...props} />,
    snippet: (props, theme) =>
      `${jsonBlock('options', props.options)}\n<RadioGroup\n  theme="${theme}"\n  label="${snippetEscape(props.label)}"\n  options={options}\n  defaultValue="${snippetEscape(props.defaultValue)}"\n  orientation="${props.orientation}"${props.hint ? `\n  hint="${snippetEscape(props.hint)}"` : ''}\n/>`,
  },
  {
    id: 'form',
    name: 'Form',
    group: 'forms',
    description: 'Metadata-driven form that renders fields and actions from a field list.',
    defaults: {
      eyebrow: 'Profile',
      title: 'Workspace details',
      description: 'Field metadata describes each input; values stay in component state.',
      fields: sampleFields,
      submitLabel: 'Save changes',
      cancelLabel: 'Cancel',
      columns: 2,
    },
    controls: [
      { prop: 'eyebrow', label: 'Eyebrow', type: 'text', help: 'Small kicker above the title.' },
      { prop: 'title', label: 'Title', type: 'text', help: 'Form heading.' },
      { prop: 'description', label: 'Description', type: 'textarea', help: 'Supporting copy.' },
      { prop: 'fields', label: 'Fields (JSON)', type: 'json', help: 'Array of { name, label, type, ... } field descriptors.' },
      { prop: 'submitLabel', label: 'Submit label', type: 'text', help: 'Primary button text.' },
      { prop: 'cancelLabel', label: 'Cancel label', type: 'text', help: 'Optional secondary button text.' },
      { prop: 'columns', label: 'Columns', type: 'select', options: [1, 2, 3], help: 'Grid columns for fields.' },
    ],
    render: (props) => <Form {...props} columns={Number(props.columns)} />,
    snippet: (props, theme) =>
      `${jsonBlock('fields', props.fields)}\n<Form\n  theme="${theme}"\n  eyebrow="${snippetEscape(props.eyebrow)}"\n  title="${snippetEscape(props.title)}"\n  description="${snippetEscape(props.description)}"\n  fields={fields}\n  columns={${props.columns}}\n  submitLabel="${snippetEscape(props.submitLabel)}"\n  cancelLabel="${snippetEscape(props.cancelLabel)}"\n  onSubmit={(values) => console.log(values)}\n/>`,
  },
  {
    id: 'table',
    name: 'Table',
    group: 'data',
    description: 'Responsive data table with column metadata, density, striping and footer.',
    defaults: {
      caption: 'Quarterly signals',
      columns: sampleColumns,
      rows: sampleRows,
      density: 'comfortable',
      striped: true,
      hover: true,
      showHeader: true,
      footer: '3 records · updated today',
      empty: 'No records to show.',
    },
    controls: [
      { prop: 'caption', label: 'Caption', type: 'text', help: 'Accessible caption above the table.' },
      { prop: 'columns', label: 'Columns (JSON)', type: 'json', help: 'Array of { key, label, align?, width? } descriptors.' },
      { prop: 'rows', label: 'Rows (JSON)', type: 'json', help: 'Array of row objects keyed by column key.' },
      { prop: 'density', label: 'Density', type: 'select', options: ['comfortable', 'compact'], help: 'Row padding.' },
      { prop: 'striped', label: 'Striped', type: 'boolean', help: 'Zebra striping.' },
      { prop: 'hover', label: 'Hover rows', type: 'boolean', help: 'Highlight row on hover.' },
      { prop: 'showHeader', label: 'Show header', type: 'boolean', help: 'Render the column header row.' },
      { prop: 'footer', label: 'Footer', type: 'text', help: 'Summary copy below the table.' },
      { prop: 'empty', label: 'Empty message', type: 'text', help: 'Copy shown when rows is empty.' },
    ],
    render: (props) => <Table {...props} />,
    snippet: (props, theme) =>
      `${jsonBlock('columns', props.columns)}${jsonBlock('rows', props.rows)}\n<Table\n  theme="${theme}"\n  caption="${snippetEscape(props.caption)}"\n  columns={columns}\n  rows={rows}\n  density="${props.density}"\n  striped={${props.striped}}\n  hover={${props.hover}}\n  footer="${snippetEscape(props.footer)}"\n/>`,
  },
  {
    id: 'card',
    name: 'Card',
    group: 'data',
    description: 'Themed content card with eyebrow, title, description and action footer.',
    defaults: {
      eyebrow: 'Theme card',
      title: 'Golden hour in Lisbon',
      description: 'Trams climbing past tiled facades while the river catches the last warm light.',
      showFooter: true,
    },
    controls: [
      { prop: 'eyebrow', label: 'Eyebrow', type: 'text', help: 'Small kicker.' },
      { prop: 'title', label: 'Title', type: 'text', help: 'Card heading.' },
      { prop: 'description', label: 'Description', type: 'textarea', help: 'Supporting copy.' },
      { prop: 'showFooter', label: 'Show footer', type: 'boolean', help: 'Include action buttons in the footer.' },
    ],
    render: ({ showFooter, ...props }) => (
      <Card
        {...props}
        footer={
          showFooter ? (
            <>
              <Button variant="primary">Explore</Button>
              <Button variant="ghost">Save</Button>
            </>
          ) : null
        }
      />
    ),
    snippet: (props, theme) =>
      `<Card\n  theme="${theme}"\n  eyebrow="${snippetEscape(props.eyebrow)}"\n  title="${snippetEscape(props.title)}"\n  description="${snippetEscape(props.description)}"\n  footer={${props.showFooter ? '<>\n    <Button variant="primary">Explore</Button>\n    <Button variant="ghost">Save</Button>\n  </>' : 'null'}}\n/>`,
  },
  {
    id: 'badge',
    name: 'Badge',
    group: 'data',
    description: 'Compact label available in accent, neutral, outline and status tones.',
    defaults: { children: 'New', tone: 'accent' },
    controls: [
      { prop: 'children', label: 'Label', type: 'text', help: 'Badge content.' },
      { prop: 'tone', label: 'Tone', type: 'select', options: ['accent', 'neutral', 'outline', 'success', 'warning', 'danger'], help: 'Semantic color.' },
    ],
    render: (props) => <Badge {...props} />,
    snippet: (props, theme) => `<Badge theme="${theme}" tone="${props.tone}">${snippetEscape(props.children)}</Badge>`,
  },
  {
    id: 'stat',
    name: 'Stat',
    group: 'data',
    description: 'Metric tile with label, large value, trend change and hint.',
    defaults: {
      label: 'Monthly visitors',
      value: '48,290',
      change: '12.4%',
      trend: 'up',
      hint: 'Compared with last month',
    },
    controls: [
      { prop: 'label', label: 'Label', type: 'text', help: 'Metric name.' },
      { prop: 'value', label: 'Value', type: 'text', help: 'Primary number or value.' },
      { prop: 'change', label: 'Change', type: 'text', help: 'Delta label.' },
      { prop: 'trend', label: 'Trend', type: 'select', options: ['', 'up', 'down'], help: 'Adds an arrow and semantic color.' },
      { prop: 'hint', label: 'Hint', type: 'text', help: 'Footnote copy.' },
    ],
    render: (props) => <Stat {...props} />,
    snippet: (props, theme) =>
      `<Stat\n  theme="${theme}"\n  label="${snippetEscape(props.label)}"\n  value="${snippetEscape(props.value)}"\n  change="${snippetEscape(props.change)}"\n  trend="${props.trend}"${props.hint ? `\n  hint="${snippetEscape(props.hint)}"` : ''}\n/>`,
  },
  {
    id: 'alert',
    name: 'Alert',
    group: 'feedback',
    description: 'Inline status message with semantic tones and optional dismiss button.',
    defaults: {
      tone: 'info',
      title: 'Heads up',
      children: 'Theme tokens are read from the shared metadata, so every component stays in sync.',
      showDismiss: false,
    },
    controls: [
      { prop: 'tone', label: 'Tone', type: 'select', options: ['info', 'success', 'warning', 'danger'], help: 'Semantic intent.' },
      { prop: 'title', label: 'Title', type: 'text', help: 'Alert heading.' },
      { prop: 'children', label: 'Body', type: 'textarea', help: 'Supporting message.' },
      { prop: 'showDismiss', label: 'Dismissible', type: 'boolean', help: 'Show a dismiss button.' },
    ],
    render: ({ showDismiss, ...props }) => (
      <Alert {...props} onDismiss={showDismiss ? () => {} : undefined} />
    ),
    snippet: (props, theme) =>
      `<Alert\n  theme="${theme}"\n  tone="${props.tone}"\n  title="${snippetEscape(props.title)}"${props.showDismiss ? '\n  onDismiss={() => setOpen(false)}' : ''}\n>\n  ${snippetEscape(props.children)}\n</Alert>`,
  },
  {
    id: 'empty-state',
    name: 'EmptyState',
    group: 'feedback',
    description: 'Friendly empty state with icon, title, description and optional action.',
    defaults: {
      icon: '✦',
      title: 'No saved themes',
      description: 'Pick a city from the library and it will show up here.',
      showAction: true,
    },
    controls: [
      { prop: 'icon', label: 'Icon', type: 'text', help: 'Short glyph or symbol.' },
      { prop: 'title', label: 'Title', type: 'text', help: 'Empty-state heading.' },
      { prop: 'description', label: 'Description', type: 'textarea', help: 'Supporting copy.' },
      { prop: 'showAction', label: 'Show action', type: 'boolean', help: 'Show a primary button.' },
    ],
    render: ({ showAction, ...props }) => (
      <EmptyState
        {...props}
        action={showAction ? <Button variant="primary">Browse themes</Button> : null}
      />
    ),
    snippet: (props, theme) =>
      `<EmptyState\n  theme="${theme}"\n  icon="${snippetEscape(props.icon)}"\n  title="${snippetEscape(props.title)}"\n  description="${snippetEscape(props.description)}"${props.showAction ? '\n  action={<Button variant="primary">Browse themes</Button>}' : ''}\n/>`,
  },
  {
    id: 'tabs',
    name: 'Tabs',
    group: 'navigation',
    description: 'Keyboard-accessible tabs with arrow-key navigation and panel content.',
    defaults: { label: 'Theme details', items: sampleTabs, defaultActiveId: 'overview' },
    controls: [
      { prop: 'label', label: 'Aria label', type: 'text', help: 'Accessible name for the tab list.' },
      { prop: 'items', label: 'Items (JSON)', type: 'json', help: 'Array of { id, label, content }.' },
      { prop: 'defaultActiveId', label: 'Default active id', type: 'text', help: 'Initially selected tab id.' },
    ],
    render: (props) => <Tabs key={props.defaultActiveId} {...props} />,
    snippet: (props, theme) =>
      `${jsonBlock('items', props.items)}\n<Tabs theme="${theme}" label="${snippetEscape(props.label)}" items={items} defaultActiveId="${snippetEscape(props.defaultActiveId)}" />`,
  },
  {
    id: 'accordion',
    name: 'Accordion',
    group: 'navigation',
    description: 'Disclosure list built on native details/summary elements.',
    defaults: { items: sampleAccordion, allowMultiple: true, defaultOpenIds: ['start'] },
    controls: [
      { prop: 'items', label: 'Items (JSON)', type: 'json', help: 'Array of { id, title, content }.' },
      { prop: 'allowMultiple', label: 'Allow multiple', type: 'boolean', help: 'Keep several panels open at once.' },
      { prop: 'defaultOpenIds', label: 'Open ids (JSON)', type: 'json', help: 'Array of initially open item ids.' },
    ],
    render: (props) => <Accordion key={JSON.stringify(props.defaultOpenIds)} {...props} />,
    snippet: (props, theme) =>
      `${jsonBlock('items', props.items)}\n<Accordion\n  theme="${theme}"\n  items={items}\n  allowMultiple={${props.allowMultiple}}\n  defaultOpenIds={${JSON.stringify(props.defaultOpenIds)}}\n/>`,
  },
  {
    id: 'breadcrumbs',
    name: 'Breadcrumbs',
    group: 'navigation',
    description: 'Hierarchical trail with links, current page and custom separator.',
    defaults: { items: sampleCrumbs, separator: '/' },
    controls: [
      { prop: 'items', label: 'Items (JSON)', type: 'json', help: 'Array of { label, href? }; the last item is the current page.' },
      { prop: 'separator', label: 'Separator', type: 'text', help: 'Character between items.' },
    ],
    render: (props) => (
      <Breadcrumbs
        {...props}
        items={props.items.map((item) => {
          const { href, ...rest } = item;
          return href ? { ...rest, onClick: () => {} } : rest;
        })}
      />
    ),
    snippet: (props, theme) =>
      `${jsonBlock('items', props.items)}\n<Breadcrumbs theme="${theme}" items={items} separator="${snippetEscape(props.separator)}" />`,
  },
  {
    id: 'pagination',
    name: 'Pagination',
    group: 'navigation',
    description: 'Page controls with ellipsis, active state and previous/next arrows.',
    defaults: { defaultPage: 3, pageCount: 12 },
    controls: [
      { prop: 'defaultPage', label: 'Default page', type: 'number', help: 'Initially selected page.' },
      { prop: 'pageCount', label: 'Page count', type: 'number', help: 'Total pages.' },
    ],
    render: (props) => <Pagination key={`${props.defaultPage}-${props.pageCount}`} {...props} />,
    snippet: (props, theme) =>
      `<Pagination\n  theme="${theme}"\n  defaultPage={${props.defaultPage}}\n  pageCount={${props.pageCount}}\n  onChange={(page) => console.log(page)}\n/>`,
  },
  {
    id: 'page-header',
    name: 'PageHeader',
    group: 'layout',
    description: 'Page-level heading block with eyebrow, description and actions.',
    defaults: {
      eyebrow: 'Components',
      title: 'Design with any city',
      description: 'A reusable React library driven by the same theme metadata as the standalone stylesheets.',
      showActions: true,
      headingLevel: 1,
    },
    controls: [
      { prop: 'eyebrow', label: 'Eyebrow', type: 'text', help: 'Small kicker above the title.' },
      { prop: 'title', label: 'Title', type: 'text', help: 'Heading text.' },
      { prop: 'description', label: 'Description', type: 'textarea', help: 'Supporting copy.' },
      { prop: 'showActions', label: 'Show actions', type: 'boolean', help: 'Add example action buttons.' },
      { prop: 'headingLevel', label: 'Heading level', type: 'select', options: [1, 2, 3], help: 'HTML heading tag.' },
    ],
    render: ({ showActions, headingLevel, ...props }) => (
      <PageHeader
        {...props}
        headingLevel={Number(headingLevel)}
        actions={
          showActions ? (
            <>
              <Button variant="primary">Browse themes</Button>
              <Button variant="ghost">Read docs</Button>
            </>
          ) : null
        }
      />
    ),
    snippet: (props, theme) =>
      `<PageHeader\n  theme="${theme}"\n  eyebrow="${snippetEscape(props.eyebrow)}"\n  title="${snippetEscape(props.title)}"\n  description="${snippetEscape(props.description)}"${props.showActions ? '\n  actions={<Button variant="primary">Browse themes</Button>}' : ''}\n/>`,
  },
  {
    id: 'section-header',
    name: 'SectionHeader',
    group: 'layout',
    description: 'Section heading block for grouping cards, tables or forms.',
    defaults: {
      eyebrow: 'Gallery',
      title: 'Section heading',
      description: 'Pair with cards, tables or forms to keep hierarchy consistent.',
      showActions: true,
      headingLevel: 2,
    },
    controls: [
      { prop: 'eyebrow', label: 'Eyebrow', type: 'text', help: 'Small kicker above the title.' },
      { prop: 'title', label: 'Title', type: 'text', help: 'Heading text.' },
      { prop: 'description', label: 'Description', type: 'textarea', help: 'Supporting copy.' },
      { prop: 'showActions', label: 'Show actions', type: 'boolean', help: 'Add example action buttons.' },
      { prop: 'headingLevel', label: 'Heading level', type: 'select', options: [2, 3, 4], help: 'HTML heading tag.' },
    ],
    render: ({ showActions, headingLevel, ...props }) => (
      <SectionHeader
        {...props}
        headingLevel={Number(headingLevel)}
        actions={showActions ? <Button variant="secondary" size="sm">View all</Button> : null}
      />
    ),
    snippet: (props, theme) =>
      `<SectionHeader\n  theme="${theme}"\n  eyebrow="${snippetEscape(props.eyebrow)}"\n  title="${snippetEscape(props.title)}"\n  description="${snippetEscape(props.description)}"${props.showActions ? '\n  actions={<Button variant="secondary" size="sm">View all</Button>}' : ''}\n/>`,
  },
  {
    id: 'modal',
    name: 'Modal',
    group: 'layout',
    description: 'Native dialog with focus trapping, Escape to close and backdrop dismissal.',
    defaults: {
      title: 'Apply this theme?',
      description: 'The selected city will be used for every component in the preview.',
      body: 'You can change or remove the theme at any time.',
      size: 'md',
      showFooter: true,
    },
    controls: [
      { prop: 'title', label: 'Title', type: 'text', help: 'Dialog heading.' },
      { prop: 'description', label: 'Description', type: 'text', help: 'Supporting copy under the title.' },
      { prop: 'body', label: 'Body', type: 'textarea', help: 'Dialog content.' },
      { prop: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'], help: 'Dialog max width.' },
      { prop: 'showFooter', label: 'Show footer', type: 'boolean', help: 'Show cancel/confirm actions.' },
    ],
    render: (props) => <ModalPreview {...props} />,
    snippet: (props, theme) =>
      `<Modal\n  theme="${theme}"\n  open={open}\n  onClose={() => setOpen(false)}\n  title="${snippetEscape(props.title)}"\n  description="${snippetEscape(props.description)}"\n  size="${props.size}"\n${props.showFooter ? '  footer={<>\n    <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>\n    <Button onClick={() => setOpen(false)}>Confirm</Button>\n  </>}\n' : ''}>\n  <p>${snippetEscape(props.body)}</p>\n</Modal>`,
  },
];

export const CATALOG_BY_ID = new Map(COMPONENT_CATALOG.map((entry) => [entry.id, entry]));
