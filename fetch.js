fetch('http://localhost:7777/register', {
    method: "POST",
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
        name: 'david',
        age: 25,
        email: 'manucharyandavid@gmail.com',
        password: 'Dav?2000'
    })
})
    .then(res => res.json())
    .then(data => console.log(data))



fetch('http://localhost:7777/delete', {
    method: 'DELETE'
})
    .then(res => res.json())
    .then(data => console.log(data))



fetch('http://localhost:7777/login', {
    method: "POST",
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
        email: 'manucharyandavid@gmail.com',
        password: 'Dav?2000'
    })
})
    .then(res => res.json())
    .then(data => console.log(data))