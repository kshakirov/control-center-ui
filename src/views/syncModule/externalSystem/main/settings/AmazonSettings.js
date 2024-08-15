import FormControInput from '../../../../common/FormControlInput';

export default function AmazonSettings({
    loading = false,
    disabled = false,
    data = {},
    validationState = {},
    onChange = () => {}
}) {
    return <>
        <FormControInput
            id="external-system-amazon-access-key"
            label="Access key"
            loading={loading}
            disabled={disabled}
            error={!!validationState.accessKey}
            helper={validationState.accessKey}
            value={data.accessKey}
            onChange={accessKey => onChange({
                accessKey: accessKey
            })} />
        <FormControInput
            id="external-system-amazon-secret-key"
            label="Secret key"
            loading={loading}
            disabled={disabled}
            error={!!validationState.secretKey}
            helper={validationState.secretKey}
            value={data.secretKey}
            onChange={secretKey => onChange({
                secretKey: secretKey
            })} />
        <FormControInput
            id="external-system-amazon-application-name"
            label="Application name"
            loading={loading}
            disabled={disabled}
            error={!!validationState.applicationName}
            helper={validationState.applicationName}
            value={data.applicationName}
            onChange={applicationName => onChange({
                applicationName: applicationName
            })} />
        <FormControInput
            id="external-system-amazon-application-version"
            label="Application version"
            loading={loading}
            disabled={disabled}
            error={!!validationState.applicationVersion}
            helper={validationState.applicationVersion}
            value={data.applicationVersion}
            onChange={applicationVersion => onChange({
                applicationVersion: applicationVersion
            })} />
        <FormControInput
            id="external-system-amazon-service-url"
            label="Service url"
            loading={loading}
            disabled={disabled}
            error={!!validationState.serviceUrl}
            helper={validationState.serviceUrl}
            value={data.serviceUrl}
            onChange={serviceUrl => onChange({
                serviceUrl: serviceUrl
            })} />
        <FormControInput
            id="external-system-amazon-seller-id"
            label="Seller id"
            loading={loading}
            disabled={disabled}
            error={!!validationState.sellerId}
            helper={validationState.sellerId}
            value={data.sellerId}
            onChange={sellerId => onChange({
                sellerId: sellerId
            })} />
        <FormControInput
            id="external-system-amazon-auth-token"
            label="Auth token"
            loading={loading}
            disabled={disabled}
            error={!!validationState.authToken}
            helper={validationState.authToken}
            value={data.authToken}
            onChange={authToken => onChange({
                authToken: authToken
            })} />
    </>;
}