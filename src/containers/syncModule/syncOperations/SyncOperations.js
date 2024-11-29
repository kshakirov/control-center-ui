import {
    useState,
    useEffect
} from 'react';

import axios from 'axios';

import MENUS from '../../../navigation/menus';

import SyncOperationsView from '../../../views/syncModule/syncOperations/SyncOperations';

export default function SyncOperations() {
    const [syncOperationsLoading, setSyncOperationsLoading] = useState(true);
    const [syncOperations, setSyncOperations] = useState([]);
    const [pipes, setPipes] = useState([]);
    const [entityTypes, setEntityTypes] = useState([]);
    const [directions, setDirections] = useState([]);

    useEffect(() => {
        setSyncOperationsLoading(true);
        axios.get('/operations')
            .then(res => {
                setSyncOperations(res.data?.operations || []);
                setDirections(res.data?.directions || []);
                setEntityTypes(res.data?.entityTypes || []);
                setPipes(res.data?.pipes || []);
            })
            .catch(e => console.log(e))
            .finally(() => setSyncOperationsLoading(false));
    }, []);

    return <SyncOperationsView
        menu={MENUS.SYNC}
        loading={syncOperationsLoading}
        syncOperations={syncOperations}
        pipes={pipes}
        entityTypes={entityTypes}
        directions={directions} />;
}