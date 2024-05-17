import {
    useState,
    useMemo,
    useCallback
} from 'react';

import {
    Stack,
    ButtonGroup,
    Button,
    Typography,
    Divider
} from '@mui/material';

import PimsBreadcrumbs from "../../common/Breadcrumbs.js";
import GridItem from '../../common/GridItem.js';
import SingleSelect from '../../common/SingleSelect';

import Stats from './stats/Stats';
import Audit from './audit/Audit';

const ENTITY_TYPE_ALL = {
    id: 'all',
    name: 'All'
};

export default function UnapprovedUpdates({
    breadcrumbs = [],
    loading = false,
    auditLoading = false,
    unapprovedUpdates = {},
    onQueryChange,
    onApprove,
    onDecline
}) {
    const [processing, setProcessing] = useState(false);

    const entityTypes = useMemo(() => [
        ENTITY_TYPE_ALL,
        ...(unapprovedUpdates.entityTypes || [])
    ], [unapprovedUpdates.entityTypes]);
    
    const [selectedEntityTypeId, setSelectedEntityTypeId] = useState(ENTITY_TYPE_ALL.id);

    const changeEntityType = useCallback(entityTypeId => {
        setSelectedEntityTypeId(entityTypeId);

        onQueryChange && onQueryChange({
            ...(entityTypeId !== ENTITY_TYPE_ALL.id && {
                entityTypeId: entityTypeId
            }),
            pagination: {
                page: 0,
                rowsPerPage: unapprovedUpdates.audit?.entries?.pagination?.rowsPerPage
            }
        });
    }, [onQueryChange, unapprovedUpdates.audit?.entries?.pagination?.rowsPerPage]);

    const changePagination = useCallback(pagination => {
        onQueryChange && onQueryChange({
            ...(selectedEntityTypeId !== ENTITY_TYPE_ALL.id && {
                entityTypeId: selectedEntityTypeId
            }),
            pagination: {
                page: pagination.page,
                rowsPerPage: pagination.pageSize
            }
        });
    }, [onQueryChange, selectedEntityTypeId]);

    const process = useCallback(callback => {
        if (!callback) {
            return;
        }

        setProcessing(true);

        const result = callback();
        if (result instanceof Promise) {
            result.finally(() => setProcessing(false));
        } else {
            setProcessing(false);
        }
    }, []);

    const approve = useCallback(() => process(onApprove), [process, onApprove]);
    const decline = useCallback(() => process(onDecline), [process, onDecline]);

    return <Stack spacing={2}>
        <GridItem>
            <PimsBreadcrumbs breadcrumbs={breadcrumbs} />
        </GridItem>
        <GridItem>
            <Stack spacing={2}>
                <Stack spacing={2} direction="row">
                    <Typography alignContent="center" textAlign="left">{unapprovedUpdates.id}</Typography>
                    {(unapprovedUpdates.stats?.requiresApproval || loading) && (onApprove || onDecline) ? <ButtonGroup variant="contained">
                        {onApprove && <Button color="success" disabled={loading || processing} onClick={approve}>Approve</Button>}
                        {onDecline && <Button color="error" disabled={loading || processing} onClick={decline}>Decline</Button>}
                    </ButtonGroup> : <></>}
                </Stack>
                <Divider flexItem />
                <Stats
                    loading={loading}
                    stats={unapprovedUpdates.stats} />
            </Stack>
        </GridItem>
        {(unapprovedUpdates.stats?.requiresApproval || loading) && <GridItem>
            <Stack spacing={2}>
                <SingleSelect
                    id="entity-type"
                    label="Entity type"
                    loading={loading}
                    disabled={auditLoading || processing}
                    menuItems={entityTypes}
                    value={selectedEntityTypeId}
                    onChange={changeEntityType} />
                <Audit
                    loading={loading || auditLoading}
                    audit={unapprovedUpdates.audit}
                    onPaginationChange={changePagination} />
            </Stack>
        </GridItem>}
    </Stack>;
}