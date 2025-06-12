import {
    useEffect,
    useState,
    useCallback
} from "react";

import axios from 'axios';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

import AboutView from '../../../views/system/about/About';

import {
    version as APP_VERSION,
    buildTimestamp as APP_BUILD_TIMESTAMP
} from '../../../buildInfo';

import {
    SYSTEM as MENU
} from '../../../navigation/menus';

import useDocumentTitle from '../../hooks/useDocumentTitle';

import slugifyUtils from '../../../views/common/utils/slugify';

const AboutContainer = () => {
    const [loading, setLoading] = useState(true);
    const [messageData, setMessageData] = useState(undefined);
    const [components, setComponents] = useState([]);

    useEffect(() => {
        setLoading(true);

        axios.get('/system/about')
            .then(({
                data
            }) => {
                const components = data.releases?.map(release => ({
                    ...release,
                    id: slugifyUtils.slugify(release.name)
                })) || [];

                components.push({
                    id: 'control-center-ui',
                    name: 'Control Center (UI)',
                    version: APP_VERSION,
                    timestamp: APP_BUILD_TIMESTAMP
                });

                setComponents(components);
            })
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }))
            .finally(() => setLoading(false));
    }, []);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle('About');

    return <>
        <AboutView
            menu={MENU}
            loading={loading}
            components={components} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
}

export default AboutContainer;
