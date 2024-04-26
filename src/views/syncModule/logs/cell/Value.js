import UuidValue from './UuidValue';
import JsonValue from './JsonValue';
import TimeValue from './TimeValue';
import OperationStatsValue from './OperationStatsValue';
import OperationStatusValue from './OperationStatusValue';
import DefaultValue from './DefaultValue';

export default function Value({
    cell = {}
}) {
    switch (cell.type.name) {
        case 'uuid':
            return <UuidValue>{cell.value}</UuidValue>;
        case 'json':
            return <JsonValue>{cell.value}</JsonValue>;
        case 'unixtime':
            return <TimeValue>{cell.value}</TimeValue>;
        case 'operation_stats':
            return <OperationStatsValue>{cell.value}</OperationStatsValue>;
        case 'operation_status':
            return <OperationStatusValue>{cell.value}</OperationStatusValue>;
        default:
            return <DefaultValue>{cell.value?.toString()}</DefaultValue>;
    }
}