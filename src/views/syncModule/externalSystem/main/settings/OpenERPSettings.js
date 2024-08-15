import FormControInput from '../../../../common/FormControlInput';

export default function OpenERPSettings({
    loading = false,
    disabled = false,
    data = {},
    validationState = {},
    onChange = () => {}
}) {
    return <>
        <FormControInput
            id="external-system-openerp-login"
            label="Login"
            loading={loading}
            disabled={disabled}
            error={!!validationState.login}
            helper={validationState.login}
            value={data.login}
            onChange={login => onChange({
                login: login
            })} />
        <FormControInput
            id="external-system-openerp-password"
            label="Password"
            loading={loading}
            disabled={disabled}
            error={!!validationState.password}
            helper={validationState.password}
            value={data.password}
            onChange={password => onChange({
                password: password
            })} />
        <FormControInput
            id="external-system-openerp-database"
            label="Database"
            loading={loading}
            disabled={disabled}
            error={!!validationState.database}
            helper={validationState.database}
            value={data.database}
            onChange={database => onChange({
                database: database
            })} />
        <FormControInput
            id="external-system-openerp-batch-size"
            label="Batch size"
            type="number"
            loading={loading}
            disabled={disabled}
            error={!!validationState.batchSize}
            helper={validationState.batchSize}
            value={data.batchSize}
            onChange={batchSize => onChange({
                batchSize: batchSize
            })} />
    </>;
}