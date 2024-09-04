import 'json-diff-kit/dist/viewer.css';

import {
    useState,
    useMemo,
    useCallback
} from "react";

import {
    styled
} from '@mui/material/styles';

import {
    Button,
    Typography,
    Stack,
    Dialog,
    DialogTitle,
    DialogActions,
    DialogContent
} from '@mui/material';

import {
    Differ,
    Viewer as DiffViewer
} from 'json-diff-kit';

import CodeEditor from '../../../common/CodeEditor';

const DiffViewerWrapper = styled('div')(() => ({
    textAlign: 'left'
}));

const MODES = {
    ORIGIN: 0,
    COMPARE: 1
};

const DIFFER = new Differ({
    arrayDiffMethod: 'lcs',
});

const VIEWER_PROPS = {
    lineNumbers: true,
    highlightInlineDiff: true,
    inlineDiffOptions: {
        mode: 'word',
        wordSeparator: ' '
    },
    hideUnchangedLines: true,
    syntaxHighlight: true
};

export default function AuditDetailsDialog({
    field = {
        id: 'unknown',
        name: 'Unknown'
    },
    cell = {
        current: undefined,
        from: undefined,
        to: undefined
    },
    onClose = () => {}
}) {
    const [mode, setMode] = useState(MODES.ORIGIN);

    const originCell = useMemo(() => ({
        current: field.settings?.showCurrent && cell.current ? JSON.stringify(cell.current, null, '\t') : '',
        from: field.settings?.showFrom && cell.from ? JSON.stringify(cell.from, null, '\t') : '',
        to: field.settings?.showTo && cell.to ? JSON.stringify(cell.to, null, '\t') : ''
    }), [field.settings, cell]);

    const compareModeEnabled = useMemo(() => field.settings?.showFrom && field.settings?.showTo, [field.settings]);

    const compareCell = useMemo(() => {
        if (mode !== MODES.COMPARE || !compareModeEnabled) {
            return undefined;
        }

        return DIFFER.diff(cell.from || null, cell.to || null);
    }, [mode, compareModeEnabled, cell.from, cell.to]);

    const changeMode = useCallback(() => setMode(mode => mode === MODES.ORIGIN ? MODES.COMPARE : MODES.ORIGIN), []);

    return <Dialog open maxWidth="xl" fullWidth onClose={onClose}>
        <DialogTitle>'{field.name}' details</DialogTitle>
        <DialogContent dividers>
            {mode === MODES.ORIGIN && <Stack spacing={1} direction="row">
                {field.settings?.showCurrent && <Stack spacing={1} flex={1}>
                    <Typography>Current</Typography>
                    <CodeEditor
                        readOnly
                        mode='json'
                        value={originCell.current} />
                </Stack>}
                {field.settings?.showFrom && <Stack spacing={1} flex={1}>
                    <Typography>From</Typography>
                    <CodeEditor
                        readOnly
                        mode='json'
                        value={originCell.from} />
                </Stack>}
                {field.settings?.showTo && <Stack spacing={1} flex={1}>
                    <Typography>To</Typography>
                    <CodeEditor
                        readOnly
                        mode='json'
                        value={originCell.to} />
                </Stack>}
            </Stack>}
            {mode === MODES.COMPARE && <DiffViewerWrapper>
                <DiffViewer
                    diff={compareCell}
                    {...VIEWER_PROPS} />
            </DiffViewerWrapper>}
        </DialogContent>
        <DialogActions>
            {compareModeEnabled && <Button
                variant="contained"
                color={mode === MODES.ORIGIN ? 'primary' : 'warning'}
                onClick={changeMode}
            >{mode === MODES.ORIGIN ? 'Compare' : 'Origin'}</Button>}
            <Button variant="outlined" onClick={onClose}>Close</Button>
        </DialogActions>
    </Dialog>
};