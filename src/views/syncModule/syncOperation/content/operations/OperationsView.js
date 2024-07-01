import {
    useMemo
} from 'react';

import TableOperations from './table/TableOperations';

export default function OperationsView({
    loading = false,
    syncOperation = {},
    operations = []
}) {
    const operationsAsMapById = useMemo(() => (operations || []).reduce((result, operation) => {
        result.set(operation.id, operation);
        return result;
    }, new Map()), [operations]);

    const selectedOperationIds = useMemo(() => syncOperation.operationIds || [], [syncOperation.operationIds]);

    const selectedOperations = useMemo(() => selectedOperationIds.map(selectedOperationId => operationsAsMapById.get(selectedOperationId) || ({
        id: selectedOperationId
    })), [selectedOperationIds, operationsAsMapById]);

    return <TableOperations
        loading={loading}
        operations={selectedOperations} />;
}