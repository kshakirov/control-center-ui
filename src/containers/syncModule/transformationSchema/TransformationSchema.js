import {
    useState,
    useEffect,
    useMemo,
    useCallback
} from 'react';

import {
    useParams,
    useNavigate
} from 'react-router-dom';

import {
    Alert,
    Snackbar
} from '@mui/material';

import axios from 'axios';

import MENUS from '../menus';

import AppBar from '../../../PimsAppBar';
import TransformationSchemaView from '../../../views/syncModule/transformationSchema/TransformationSchema';

const testAttributes = [
    {
        "id": 82,
        "name": "AdSafe"
    },
    {
        "id": 353,
        "name": "Application"
    },
    {
        "id": 364,
        "name": "Base"
    },
    {
        "id": 17,
        "name": "Brand",
        "referencedEntityTypeId": 12
    },
    {
        "id": 28,
        "name": "Bullet 1"
    },
    {
        "id": 29,
        "name": "Bullet 2"
    },
    {
        "id": 30,
        "name": "Bullet 3"
    },
    {
        "id": 31,
        "name": "Bullet 4"
    },
    {
        "id": 32,
        "name": "Bullet 5"
    },
    {
        "id": 33,
        "name": "Bullet 6"
    },
    {
        "id": 270,
        "name": "Bullet Coating"
    },
    {
        "id": 271,
        "name": "Bullet Length"
    },
    {
        "id": 100,
        "name": "Bullet Model"
    },
    {
        "id": 9,
        "name": "Bullet Type"
    },
    {
        "id": 360,
        "name": "Caliber"
    },
    {
        "id": 7,
        "name": "Caliber EXT"
    },
    {
        "id": 50,
        "name": "Caliber/Gauge"
    },
    {
        "id": 268,
        "name": "Cannelure"
    },
    {
        "id": 294,
        "name": "Capacity"
    },
    {
        "id": 361,
        "name": "Cartridge Name"
    },
    {
        "id": 86,
        "name": "Case Type"
    },
    {
        "id": 295,
        "name": "Color"
    },
    {
        "id": 285,
        "name": "Condition"
    },
    {
        "id": 88,
        "name": "Corrosive"
    },
    {
        "id": 98,
        "name": "Country of Origin"
    },
    {
        "id": 300,
        "name": "Crimp Style"
    },
    {
        "id": 273,
        "name": "Diameter"
    },
    {
        "id": 359,
        "name": "Diameter UOM"
    },
    {
        "id": 357,
        "name": "Die Set"
    },
    {
        "id": 358,
        "name": "Die Type"
    },
    {
        "id": 299,
        "name": "Die Type Old"
    },
    {
        "id": 441,
        "name": "Die Types",
        "referencedEntityTypeId": 110
    },
    {
        "id": 267,
        "name": "Firearm Type"
    },
    {
        "id": 90,
        "name": "G1 Ballistic Coefficient"
    },
    {
        "id": 269,
        "name": "G7 Ballistic Coefficient"
    },
    {
        "id": 355,
        "name": "Gender"
    },
    {
        "id": 354,
        "name": "Grade"
    },
    {
        "id": 34,
        "name": "Grain Weight"
    },
    {
        "id": 292,
        "name": "Hazmat Class"
    },
    {
        "id": 307,
        "name": "Heated"
    },
    {
        "id": 26,
        "name": "Item Height (Inch)"
    },
    {
        "id": 25,
        "name": "Item Length (Inch)"
    },
    {
        "id": 24,
        "name": "Item Weight (LB)"
    },
    {
        "id": 27,
        "name": "Item Width (Inch)"
    },
    {
        "id": 85,
        "name": "Lead Free"
    },
    {
        "id": 12,
        "name": "Long Description"
    },
    {
        "id": 97,
        "name": "Long Description  (HTML - PV)"
    },
    {
        "id": 373,
        "name": "Manage Stock Woo"
    },
    {
        "id": 23,
        "name": "Manufacturer",
        "referencedEntityTypeId": 16
    },
    {
        "id": 363,
        "name": "Manufacturer Part Number"
    },
    {
        "id": 296,
        "name": "Material"
    },
    {
        "id": 76,
        "name": "Metadata",
        "referencedEntityTypeId": 33
    },
    {
        "id": 11,
        "name": "Muzzle Energy (FT/LB)"
    },
    {
        "id": 10,
        "name": "Muzzle Velocity (FPS)"
    },
    {
        "id": 8,
        "name": "New Caliber Name"
    },
    {
        "id": 160,
        "name": "Non Toxic"
    },
    {
        "id": 298,
        "name": "Number of Dies"
    },
    {
        "id": 159,
        "name": "Number of Pellets"
    },
    {
        "id": 147,
        "name": "OpenErp Id"
    },
    {
        "id": 345,
        "name": "PARENT WOO ID"
    },
    {
        "id": 84,
        "name": "Pack Config"
    },
    {
        "id": 342,
        "name": "Parent Product",
        "referencedEntityTypeId": 6
    },
    {
        "id": 344,
        "name": "Parent WOO Id"
    },
    {
        "id": 297,
        "name": "Press Type"
    },
    {
        "id": 284,
        "name": "Primed"
    },
    {
        "id": 87,
        "name": "Primer"
    },
    {
        "id": 3,
        "name": "Product ID"
    },
    {
        "id": 99,
        "name": "Product Model"
    },
    {
        "id": 5,
        "name": "Product Type"
    },
    {
        "id": 14,
        "name": "Quantity"
    },
    {
        "id": 272,
        "name": "Recommended Twist Rate"
    },
    {
        "id": 89,
        "name": "Reloadable"
    },
    {
        "id": 94,
        "name": "Reporting Category",
        "referencedEntityTypeId": 13
    },
    {
        "id": 356,
        "name": "Ring/Base Style"
    },
    {
        "id": 438,
        "name": "SEO Categories",
        "referencedEntityTypeId": 101
    },
    {
        "id": 91,
        "name": "Sectional Density"
    },
    {
        "id": 156,
        "name": "Shell Length"
    },
    {
        "id": 302,
        "name": "Shellholder Included"
    },
    {
        "id": 13,
        "name": "Short Description"
    },
    {
        "id": 157,
        "name": "Shot Size"
    },
    {
        "id": 158,
        "name": "Shot Weight"
    },
    {
        "id": 352,
        "name": "Size"
    },
    {
        "id": 293,
        "name": "Style-Series"
    },
    {
        "id": 304,
        "name": "Tank Height (Inch)"
    },
    {
        "id": 305,
        "name": "Tank Length (Inch)"
    },
    {
        "id": 306,
        "name": "Tank Width (Inch)"
    },
    {
        "id": 372,
        "name": "Tax Class Woo"
    },
    {
        "id": 371,
        "name": "Tax Status Woo"
    },
    {
        "id": 301,
        "name": "Thread Size"
    },
    {
        "id": 4,
        "name": "Title"
    },
    {
        "id": 95,
        "name": "Type"
    },
    {
        "id": 362,
        "name": "UPC"
    },
    {
        "id": 384,
        "name": "Variable Application",
        "referencedEntityTypeId": 103
    },
    {
        "id": 349,
        "name": "Variable Attribute Enumbs"
    },
    {
        "id": 348,
        "name": "Variable Attributes",
        "referencedEntityTypeId": 18
    },
    {
        "id": 396,
        "name": "Variable Caliber/Gauge",
        "referencedEntityTypeId": 106
    },
    {
        "id": 388,
        "name": "Variable Quantity",
        "referencedEntityTypeId": 104
    },
    {
        "id": 392,
        "name": "Variable Shot Size",
        "referencedEntityTypeId": 105
    },
    {
        "id": 426,
        "name": "Variable Size",
        "referencedEntityTypeId": 102
    },
    {
        "id": 83,
        "name": "Velocity Class"
    },
    {
        "id": 71,
        "name": "Virtual Images",
        "referencedEntityTypeId": 32
    },
    {
        "id": 303,
        "name": "Voltage"
    },
    {
        "id": 92,
        "name": "WARNING: 1"
    },
    {
        "id": 93,
        "name": "WARNING: 2"
    },
    {
        "id": 379,
        "name": "WOO Categories",
        "referencedEntityTypeId": 101
    },
    {
        "id": 43,
        "name": "Woocommerce Id"
    }
];

export default function TransformationSchema() {
    const {
        id
    } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState(undefined);
    const [error, setError] = useState(undefined);
    const [transformationSchema, setTransformationSchema] = useState(() => ({
        id: id
    }));
    const [entityTypes, setEntityTypes] = useState([]);
    const [entityTypeAttributes, setEntityTypeAttributes] = useState([]);
    const [targetEntityTypeAttributes, setTargetEntityTypeAttributes] = useState([]);
    const [converters, setConverters] = useState([]);
    
    useEffect(() => {
        setLoading(true);

        axios.get(`/sync-module/transformation-schemas/${id}`)
            .then(({
                data
            }) => {
                setTransformationSchema(data?.transformationSchema || {
                    id: id
                });
                setEntityTypes(data?.entityTypes || []);
                setEntityTypeAttributes(data?.entityTypeAttributes || []);
                setTargetEntityTypeAttributes(data?.targetEntityTypeAttributes || []);
                setConverters(data?.converters || []);
            })
            .catch(e => {
                setError(e.response?.data?.error || e.message);
                // TODO Remove
                setTransformationSchema({
                    id: id,
                    name: 'Test',
                    direction: 'import',
                    entityTypeId: 6,
                    schema: [
                        {
                            inputs: [
                                {
                                    value: {
                                        typeId: 'json-path',
                                        value: 'my_path'
                                    },
                                    default: {
                                        typeId: 'boolean'
                                    }
                                },
                                {
                                    value: {
                                        typeId: 'none'
                                    },
                                    default: {
                                        typeId: 'string'
                                    }
                                }
                            ],
                            output: {
                                typeId: 'json-path'
                            }
                        },
                        {
                            inputs: [
                                {
                                    value: {
                                        typeId: 'json-path',
                                        value: 'Test'
                                    },
                                    default: {
                                        typeId: 'json'
                                    }
                                }
                            ],
                            output: {
                                typeId: 'json-path'
                            }
                        }
                    ]
                });

                setEntityTypes([
                    {
                        id: 6,
                        name: 'Product'
                    },
                    {
                        id: 16,
                        name: 'Manufacturer'
                    }
                ]);

                setEntityTypeAttributes(testAttributes);
                setTargetEntityTypeAttributes(testAttributes);

                setConverters([
                    {
                        id: 1,
                        name: 'Test 1'
                    },
                    {
                        id: 2,
                        name: 'Test 2'
                    },
                    {
                        id: 3,
                        name: 'Test 3'
                    },
                    {
                        id: 4,
                        name: 'Test 5'
                    }
                ]);
            })
            .finally(() => setLoading(false));
    }, [id]);

    const breadcrumbs = useMemo(() => {
        return [{
            key: 'transformationSchemas',
            title: 'Transformation schemas',
            url: 'transformation-schemas'
        }, {
            key: 'transformationSchema',
            title: transformationSchema.name || transformationSchema.id
        }];
    }, [transformationSchema]);

    const save = useCallback((data, rawData) => {
        return 'OK';

        /*return axios.post('/sync-module/transformation-schemas', data)
            .then(({
                data: responseData
            }) => responseData?.transformationSchema && setTransformationSchema({
                ...(rawData || {}),
                ...responseData.transformationSchema
            }))
            .catch(error => {
                setError(error.response?.data?.error || error.message);
                throw error;
            });*/
    }, []);

    const copy = useCallback(() => {
        return 'TODO';
    }, []);

    const close = useCallback(() => navigate({
        pathname: '/transformation-schemas'
    }), [navigate]);

    const entityTypeAttributesResolver = useCallback(
        entityTypeId => entityTypeId >= 0 ? axios.get(`/attributes/entity-type/${entityTypeId}`).then(({
            data
        }) => data) : Promise.resolve([]),[]);

    const closeMessage = useCallback(() => setMessage(undefined), []);
    const closeError = useCallback(() => setError(undefined), []);

    return <>
        <AppBar menus={MENUS} />
        <TransformationSchemaView
            breadcrumbs={breadcrumbs}
            loading={loading}
            transformationSchema={transformationSchema}
            entityTypes={entityTypes}
            entityTypeAttributes={entityTypeAttributes}
            targetEntityTypeAttributes={targetEntityTypeAttributes}
            converters={converters}
            onSave={save}
            onCopy={copy}
            onClose={close}
            entityTypeAttributesResolver={entityTypeAttributesResolver} />
        <Snackbar open={!!message} autoHideDuration={6000} onClose={closeMessage}>
            <Alert severity="info" variant="filled" onClose={closeMessage}>{message}</Alert>
        </Snackbar>
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
