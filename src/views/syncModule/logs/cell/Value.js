import UuidValue from './UuidValue';
import JsonValue from './JsonValue';
import TimeValue from './TimeValue';
import OperationStatsValue from './OperationStatsValue';
import OperationStatusValue from './OperationStatusValue';
import ParentOperationValue from './ParentOperationValue';
import DefaultValue from './DefaultValue';

export default function Value({
    type = 'unknown',
    link,
    children
}) {
    switch (type) {
        case 'uuid':
            return <UuidValue>{children}</UuidValue>;
        case 'json':
            return <JsonValue>{children}</JsonValue>;
        case 'unixtime':
            return <TimeValue link={link}>{children}</TimeValue>;
        case 'operation_stats':
            return <OperationStatsValue>{children}</OperationStatsValue>;
        case 'operation_status':
            return <OperationStatusValue>{children}</OperationStatusValue>;
        case 'parent_operation':
            return <ParentOperationValue link={link}>{children}</ParentOperationValue>;
        default:
            return <DefaultValue link={link}>{children}</DefaultValue>;
    }
}