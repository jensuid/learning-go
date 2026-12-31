import CodeMirror from '@uiw/react-codemirror';
import { go } from '@codemirror/lang-go';
import { EditorView } from '@codemirror/view';

const theme = EditorView.theme({
  '&': { backgroundColor: '#142b27', color: '#dce7df', fontSize: '13px', height: '100%' },
  '.cm-content': { fontFamily: "'DM Mono', monospace", padding: '18px 0', caretColor: '#d9ed9b' },
  '.cm-gutters': { backgroundColor: '#142b27', color: '#617a70', border: 'none', paddingLeft: '8px', fontFamily: "'DM Mono', monospace" },
  '.cm-activeLine': { backgroundColor: '#ffffff05' },
  '.cm-activeLineGutter': { backgroundColor: '#ffffff05', color: '#b8c8bc' },
  '.cm-cursor': { borderLeftColor: '#d9ed9b' },
  '.cm-selectionBackground, &.cm-focused .cm-selectionBackground': { backgroundColor: '#d9ed9b25 !important' },
  '.cm-line': { padding: '0 18px 0 10px' },
  '.cm-scroller': { fontFamily: "'DM Mono', monospace", lineHeight: '1.75' },
}, { dark: true });

export default function CodeEditor({ value, onChange, minHeight = '320px' }: { value: string; onChange?: (value: string) => void; minHeight?: string }) {
  return <CodeMirror value={value} onChange={onChange} extensions={[go(), theme, EditorView.contentAttributes.of({ 'aria-label': 'Editor kode Go' })]} theme="dark" minHeight={minHeight} basicSetup={{ lineNumbers: true, foldGutter: false, highlightActiveLine: true, autocompletion: true }} />;
}
