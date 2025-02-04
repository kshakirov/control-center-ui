const TYPES = {
    USER: 'user',
    USER_ROLE: 'user_role'
};

const createOptions = (
    users = [],
    userRoles = []
) => users.map(user => ({
    id: `user:${user.id}`,
    name: `${user.name} (User)`,
    type: TYPES.USER,
    rawId: user.id
})).concat(userRoles.map(userRole => ({
    id: `role:${userRole.id}`,
    name: `${userRole.name} (User role)`,
    type: TYPES.USER_ROLE,
    rawId: userRole.id
})));

const utils = {
    TYPES,
    createOptions
};

export default utils;