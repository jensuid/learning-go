import CodeMirror from '@uiw/react-codemirror';
import { go } from '@codemirror/lang-go';
import { EditorView } from '@codemirror/view';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { tags as t } from '@lezer/highlight';

const editorTheme = EditorView.theme({
  '&': { backgroundColor: '#142b27', color: '#dce7df', fontSize: '13px', height: '100%' },
  '.cm-content': { fontFamily: "'DM Mono', monospace", padding: '18px 0', caretColor: '#d9ed9b' },
  '.cm-gutters': { backgroundColor: '#142b27', color: '#8fa399', border: 'none', paddingLeft: '8px', fontFamily: "'DM Mono', monospace" },
  '.cm-activeLine': { backgroundColor: '#ffffff0a' },
  '.cm-activeLineGutter': { backgroundColor: '#ffffff0a', color: '#c9d5c9' },
  '.cm-cursor': { borderLeftColor: '#d9ed9b' },
  '.cm-selectionBackground, &.cm-focused .cm-selectionBackground': { backgroundColor: '#d9ed9b25 !important' },
  '.cm-line': { padding: '0 18px 0 10px' },
  '.cm-scroller': { fontFamily: "'DM Mono', monospace", lineHeight: '1.75' },
}, { dark: true });

const highlightStyle = HighlightStyle.define([
  { tag: [t.comment, t.lineComment, t.blockComment], color: '#8fa399', fontStyle: 'italic' },
  { tag: [t.keyword, t.definitionKeyword, t.moduleKeyword, t.controlKeyword, t.operatorKeyword, t.modifier], color: '#d3a6e8' },
  { tag: [t.string, t.special(t.string), t.regexp], color: '#b8d98a' },
  { tag: [t.number, t.bool, t.null, t.atom], color: '#f3a17c' },
  { tag: [t.variableName, t.propertyName, t.attributeName], color: '#e6b3b9' },
  { tag: [t.function(t.variableName), t.function(t.propertyName), t.labelName], color: '#9bb8ff' },
  { tag: [t.typeName, t.className, t.namespace, t.standard(t.typeName)], color: '#f0cc86' },
  { tag: [t.operator, t.punctuation, t.separator, t.bracket], color: '#8bd5e6' },
  { tag: t.meta, color: '#8fa399' },
  { tag: t.invalid, color: '#ff9b9b' },
]);

export default function CodeEditor({ value, onChange, minHeight = '320px' }: { value: string; onChange?: (value: string) => void; minHeight?: string }) {
  return <CodeMirror
    value={value}
    onChange={onChange}
    extensions={[
      go(),
      editorTheme,
      syntaxHighlighting(highlightStyle),
      EditorView.contentAttributes.of({ 'aria-label': 'Editor kode Go', tabindex: '0' }),
    ]}
    theme="none"
    indentWithTab={false}
    minHeight={minHeight}
    basicSetup={{ lineNumbers: true, foldGutter: false, highlightActiveLine: true, autocompletion: true, syntaxHighlighting: false }}
  />;
}
