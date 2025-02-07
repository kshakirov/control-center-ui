const create = (
    user = {}
) => ({
    admin: user.isAdmin || false
});

export default create;