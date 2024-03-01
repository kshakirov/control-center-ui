import {
    useCallback,
    useMemo
} from 'react';

import {
    Box,
    Grid,
    Stack
} from '@mui/material';

import VALUE_TYPES from '../utils/valueTypes';
import ARRAY_DATA_TYPES from '../utils/arrayDataTypes';

import GridItem from '../../../common/GridItem';

import General from './general/General';
import Constraints from './constraints/Constraints';
import Validators from './validators/Validators';
import Enums from './enums/Enums';
import Properties from './properties/Properties';

export default function Main({
    loading = false,
    disabled = false,
    attribute = {},
    validators = [],
    entityTypes = [],
    vbrEntityTypes = {},
    validationState = {},
    onChange = () => {},
    onTabChange = () => {}
}) {
    const constraints = useMemo(() => attribute.constraints || {}, [attribute.constraints]);

    const onConstraintsChange = useCallback(changedConstraints => {
        onChange({
            constraints: {
                ...constraints,
                ...changedConstraints
            }
        });
    }, [constraints, onChange]);

    return <Box>
        <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
                <GridItem>
                    <Stack spacing={2}>
                        <General
                            loading={loading}
                            disabled={disabled}
                            attribute={attribute}
                            entityTypes={entityTypes}
                            vbrEntityTypes={vbrEntityTypes}
                            validationState={validationState}
                            onChange={onChange}
                            onTabChange={onTabChange} />
                        <Constraints
                            loading={loading}
                            disabled={disabled}
                            constraints={constraints}
                            onChange={onConstraintsChange} />
                    </Stack>
                </GridItem>
            </Grid>
            <Grid item xs={12} md={6}>
                <Stack spacing={2}>
                    <GridItem>
                        <Validators
                            loading={loading}
                            disabled={disabled}
                            attribute={attribute}
                            validators={validators}
                            onChange={onChange} />
                    </GridItem>
                    {(attribute.type === VALUE_TYPES.ENUM.id || (attribute.type === VALUE_TYPES.ARRAY.id && attribute.arrayDataType === ARRAY_DATA_TYPES.ENUM.id)) && <GridItem>
                        <Enums
                            loading={loading}
                            disabled={disabled}
                            attribute={attribute}
                            onChange={onChange} />
                    </GridItem>}
                    <GridItem>
                        <Properties
                            loading={loading}
                            disabled={disabled}
                            attribute={attribute}
                            onChange={onChange} />
                    </GridItem>
                </Stack>
            </Grid>
        </Grid>
    </Box>;
}