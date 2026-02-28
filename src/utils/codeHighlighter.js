import { EditorView, Decoration } from '@codemirror/view';
import { RangeSetBuilder } from '@codemirror/state';

export function getHighlightExtension(lineNumber) {
    let ext = EditorView.decorations.compute(['doc'], (state) => {
        const builder = new RangeSetBuilder();
        if (lineNumber != null && lineNumber > 0 && lineNumber <= state.doc.lines) {
            const line = state.doc.line(lineNumber);
            // In CodeMirror 6, line decorations are placed at the beginning of the line
            builder.add(line.from, line.from, Decoration.line({
                class: 'highlighted-line'
            }));
        }
        return builder.finish();
    });

    // Also change the background style of that line
    const themeExt = EditorView.baseTheme({
        ".highlighted-line": {
            backgroundColor: "rgba(100, 108, 255, 0.2) !important",
        }
    });

    return [ext, themeExt];
}
