const checkLogin = (req, res, next) => {
    const { email, password } = req.body
    const { users } = res.locals
    const foundUser = users.find(u => u.email === email && u.password === password)
    if(!foundUser) {
        return res.status(422).json({error: 'Wrong username or password'})
    }
    next()
}

module.exports = {checkLogin}