import {
    useState,
    useCallback
} from 'react';

import {
    styled
} from '@mui/material/styles';

import {
    Stack,
    IconButton,
    Tooltip,
    Typography,
    Paper,
    FormHelperText,
    TableContainer,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';
import ClearIcon from '@mui/icons-material/Clear';
import LinkOffIcon from '@mui/icons-material/LinkOff';

import EntitiesReferenceDialog from '../../../../../common/entity/reference/EntitiesReferenceDialog';

import AuditButton from '../AuditButton';
import DataValue from './DataValue';

import useValue from '../hooks/useValue';

const HeaderTitle = styled('div')(() => ({
    textWrap: 'nowrap'
}));

export default function TableField({
    loading = false,
    disabled = false,
    item = {},
    onLoadEntities,
    onChange
}) {
    const canChooseReferences = item.entityTypeId >= 0 && item.add && !!onLoadEntities;

    const [value, changeValue] = useValue(item, onChange);
    const [chooseReferences, setChooseReferences] = useState(false);

    const remove = useCallback(id => changeValue(oldValue => oldValue.filter(oldItem => oldItem.id !== id)), [changeValue]);

    const selectValue = useCallback(entities => {
        changeValue(oldValue => {
            const oldIds = oldValue.map(oldItem => oldItem.id);

            return oldValue.concat(entities
                .filter(entity => !oldIds.includes(entity.id))
                .map(entity => item.previewMasks.reduce((newItem, previewMask) => {
                    newItem[previewMask] = entity[previewMask];
                    return newItem;
                }, {
                    id: entity.id
                })));
        });

        setChooseReferences(false);
    }, [changeValue, item.previewMasks]);

    return <>
        <Stack spacing={1}>
            <Stack direction="row" alignItems="center" spacing={0}>
                <Typography variant="subtitle1">{item.name}</Typography>
                {canChooseReferences && <Tooltip title="Add">
                    <IconButton
                        size="small"
                        color="primary"
                        disabled={disabled}
                        onClick={() => setChooseReferences(true)}
                    >
                        <AddIcon fontSize="small" />
                    </IconButton>
                </Tooltip>}
                <AuditButton
                    disabled={loading || disabled} />
            </Stack>
            {item.errors && <Stack>
                {item.errors.map(error => <FormHelperText key={error} error>{error}</FormHelperText>)}
            </Stack>}
            <TableContainer component={Paper}>
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            {item.columns.map(column => <TableCell key={column.path}>
                                <HeaderTitle>{column.name}</HeaderTitle>
                            </TableCell>)}
                            {item.remove && <TableCell key="remove" align="center" width="100px">
                                <HeaderTitle>Remove</HeaderTitle>
                            </TableCell>}
                            {item.unlink && <TableCell key="unlink" align="center" width="100px">
                                <HeaderTitle>Unlink</HeaderTitle>
                            </TableCell>}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {value.length === 0 && <TableRow key="empty">
                            <TableCell colSpan={item.columns.length + (item.remove ? 1 : 0) + (item.unlink ? 1 : 0)} align="center">
                                <Typography variant="body2">Empty</Typography>
                            </TableCell>
                        </TableRow>}
                        {value.map(row => <TableRow key={row.id}>
                            {item.columns.map(column => <TableCell key={column.path}>
                                <DataValue
                                    type={column.type}
                                    entityTypeId={item.entityTypeId}
                                    path={column.path}
                                >{row[column.path]}</DataValue>
                            </TableCell>)}
                            {item.remove && <TableCell key="remove" align="center">
                                <IconButton
                                    size="small"
                                    color="error"
                                    disabled={disabled}
                                    onClick={() => remove(row.id)}
                                >
                                    <ClearIcon fontSize="small" />
                                </IconButton>
                            </TableCell>}
                            {item.unlink && <TableCell key="unlink" align="center">
                                <IconButton
                                    size="small"
                                    color="error"
                                    disabled={disabled}
                                    onClick={() => remove(row.id)}
                                >
                                    <LinkOffIcon fontSize="small" />
                                </IconButton>
                            </TableCell>}
                        </TableRow>)}
                    </TableBody>
                </Table>
            </TableContainer>
        </Stack>
        {chooseReferences && <EntitiesReferenceDialog
            multiple
            entityTypeId={item.entityTypeId}
            masks={item.masks}
            onLoadData={onLoadEntities}
            onClose={() => setChooseReferences(false)}
            onSelect={selectValue} />}
    </>;
}