const work = (() => {
    setTimeout(() => {
        console.log("Loading users...")

        setTimeout(() => {
            console.log("Loading posts...");
            
            setTimeout(() => {
                console.log("Done!");
                
            }, 1000)
        }, 1000)
    }, 1000)
})

work()

const BASE_URL = 'https://jsonplaceholder.typicode.com'


fetch(`${BASE_URL}/users`)
  .then(response => {
    if (!response.ok) throw new Error('Users fetch xato!');
    return response.json(); 
  })
  .then(users => {
    const firstUserId = users[0].id; 
    return fetch(`${BASE_URL}/posts?userId=${firstUserId}`);
  })
  .then(response => {
    if (!response.ok) throw new Error('Posts fetch xato!');
    return response.json();
  })
  .then(posts => {
   
    posts.slice(0, 5).forEach((post, index) => {
      console.log(`${index + 1}: ${post.title}`);
    });
  })
  .catch(err => {
    console.error('Xatolik:', err.message);
  });



const usersPromise = fetch(`${BASE_URL}/users`).then(res => res.json());
const postsPromise = fetch(`${BASE_URL}/posts`).then(res => res.json());
const commentsPromise = fetch(`${BASE_URL}/comments`).then(res => res.json());


Promise.all([usersPromise, postsPromise, commentsPromise])
  .then(([users, posts, comments]) => {
    console.log("USers :X");
    console.log("Post : Y");
    console.log("Comments : Z");
  })
  .catch(err => {
    console.error('Xatolik yuz berdi:', err.message);
  });
