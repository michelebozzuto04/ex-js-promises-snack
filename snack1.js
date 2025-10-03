/* 🏆 Snack 1
Ottieni il titolo di un post con una Promise.

Crea una funzione getPostTitle(id) che accetta un id e restituisce una Promise che recupera 
il titolo di un post dal link https://dummyjson.com/posts/{id}

🎯 Bonus: Ottieni l'intero post con l'autore
Crea una funzione getPost(id) che recupera l'intero post. Concatena una seconda chiamata che 
aggiunge una proprietà user che contiene i dati dell'autore, recuperati dalla chiamata https://dummyjson.com/users/{post.userId}. */

const getPostTitle = (id) => new Promise((resolve, reject) => {
    fetch(`https://dummyjson.com/posts/${id}`)
        .then(res => resolve(res.json()))
        .catch(err => reject(err))
})
    .then(res => console.log(res.title))
    .catch(err => console.error(err))



const getPost = (id) => new Promise((resolve, reject) => {
    fetch(`https://dummyjson.com/posts/${id}`)
        .then(res => res.json())
        // {risposta post}
        .then(
            post => new Promise((resolve, reject) => {
                fetch(`https://dummyjson.com/users/${post.userId}`)
                    .then(res => res.json())
                    // {risposta utente}
                    .then(user => resolve({ ...post, user }))
                    .catch(error => reject(error))
            })
                .then(res => resolve(res))
                .catch(error => reject(error))
        )
        .catch(error => reject(error))
})
    .then(res => console.log(res))
    .catch(err => console.error(err))



getPostTitle(4)
getPost(30)