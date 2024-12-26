import axios from 'axios';

const create = () => ({
    loadAll: ({
        size = -1
    }) => {
        let url = '/user-favorites';
        if (size > 0) {
            url += `?size=${size}`;
        }

        return axios.get(url).then(({
            data
        }) => data)
    }
});

export default create;