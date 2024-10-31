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
import LinkIcon from '@mui/icons-material/Link';
import LinkOffIcon from '@mui/icons-material/LinkOff';

import EntitiesReferenceDialog from '../../../../../common/entity/reference/EntitiesReferenceDialog';

import AuditButton from '../AuditButton';
import DataValue from './DataValue';

import useValue from '../hooks/useValue';

const HeaderTitle = styled('div')(() => ({
    textWrap: 'nowrap'
}));

const calculateVbrActionChanges = (
    entitiesIds = [],
    exclude = new Set()
) => entitiesIds.reduce((result, entityId) => {
    if (exclude.has(entityId)) {
        result.exclude.add(entityId);
    } else {
        result.include.add(entityId);
    }

    return result;
}, {
    exclude: new Set(),
    include: new Set()
});

const calculateVbrActions = (
    entitiesIds = [],
    exclude = [],
    include = []
) => {
    const {
        exclude: newExclude,
        include: newInclude
    } = calculateVbrActionChanges(entitiesIds, new Set(exclude || []));

    const result = {
        exclude,
        include
    };

    if (newExclude.size > 0 || newInclude.size > 0) {
        if (exclude && exclude.length && newExclude.size > 0) {
            result.exclude = exclude.filter(id => !newExclude.has(id));
        }

        if (newInclude.size > 0) {
            result.include = [
                ...(include || []),
                ...newInclude
            ];
        }
    }

    return result;
};

export default function TableField({
    loading = false,
    disabled = false,
    item = {},
    onLoadEntities,
    onChange
}) {
    const canChooseReferences = item.entityTypeId >= 0 && !!onLoadEntities && (item.add || item.link);

    const [value, changeValue] = useValue(item, onChange);
    const [chooseReferences, setChooseReferences] = useState(false);

    const remove = useCallback(id => changeValue(oldValue => {
        const newValue = {
            ...(oldValue || {})
        };

        newValue.rows = (oldValue?.rows || []).filter(row => row.id !== id);

        if (item.unlink) {
            const oldVbrActions = (oldValue?.vbrActions || {});

            const {
                exclude: newLink,
                include: newUnlink
            } = calculateVbrActions([id], oldVbrActions.link, oldVbrActions.unlink);

            newValue.vbrActions = {
                ...oldVbrActions,
                link: newLink,
                unlink: newUnlink
            };
        }

        return newValue;
    }), [item.unlink, changeValue]);

    const add = useCallback(entities => {
        changeValue(oldValue => {
            const rows = oldValue?.rows || [];
            const oldIds = rows.map(row => row.id);
            const entitiesToAdd = entities.filter(entity => !oldIds.includes(entity.id));

            if (entitiesToAdd.length === 0) {
                return oldValue;
            }

            const newValue = {
                ...(oldValue || {})
            };

            newValue.rows = rows.concat(entitiesToAdd
                .map(entity => item.previewMasks.reduce((newItem, previewMask) => {
                    newItem[previewMask] = entity[previewMask];
                    return newItem;
                }, {
                    id: entity.id
                })));

            if (item.link) {
                const oldVbrActions = (oldValue?.vbrActions || {});

                const {
                    exclude: newUnlink,
                    include: newLink
                } = calculateVbrActions(entitiesToAdd.map(entity => entity.id), oldVbrActions.unlink, oldVbrActions.link);

                newValue.vbrActions = {
                    ...oldVbrActions,
                    link: newLink,
                    unlink: newUnlink
                };
            }

            return newValue;
        });

        setChooseReferences(false);
    }, [changeValue, item.previewMasks, item.link]);

    const rows = value?.rows || [];

    return <>
        <Stack spacing={1}>
            <Stack direction="row" alignItems="center" spacing={0}>
                <Typography variant="subtitle1">{item.name}</Typography>
                {canChooseReferences && <>
                    {item.add && <Tooltip title="Add">
                        <IconButton
                            size="small"
                            color="primary"
                            disabled={disabled}
                            onClick={() => setChooseReferences(true)}
                        >
                            <AddIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>}
                    {item.link && <Tooltip title="Link">
                        <IconButton
                            size="small"
                            color="primary"
                            disabled={disabled}
                            onClick={() => setChooseReferences(true)}
                        >
                            <LinkIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>}
                </>}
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
                        {rows.length === 0 && <TableRow key="empty">
                            <TableCell colSpan={item.columns.length + (item.remove ? 1 : 0) + (item.unlink ? 1 : 0)} align="center">
                                <Typography variant="body2">Empty</Typography>
                            </TableCell>
                        </TableRow>}
                        {rows.map(row => <TableRow key={row.id}>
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
            onSelect={add} />}
    </>;
}