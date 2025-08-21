const checkAdmin = (req, res, next) => {
    const { loggedUsers } = res.locals
    const currentUser = loggedUsers.at(-1)
    if (!currentUser) {
        return res.status(401).json({ error: "User not logged in " })
    }
    if (currentUser.role !== 'admin') {
        return res.status(403).json({ error: "Only Admin has access" })
    }
    req.user = currentUser
    next()
}

module.exports = {checkAdmin}