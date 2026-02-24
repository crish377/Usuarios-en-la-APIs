const API_URL = "https://jsonplaceholder.typicode.com/users";
const container = document.getElementById("usersContainer");

// Crear tarjeta de usuario
function createCard(user) {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <div class="field"><span class="label">ID:</span> ${user.id}</div>
        <div class="field"><span class="label">Nombre:</span> ${user.name}</div>
        <div class="field"><span class="label">Username:</span> ${user.username}</div>
        <div class="field"><span class="label">Email:</span> ${user.email}</div>
        <div class="field"><span class="label">Dirección:</span> 
            ${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}
        </div>
        <div class="field"><span class="label">Phone:</span> ${user.phone}</div>
        <div class="field"><span class="label">Website:</span> 
            <a href="http://${user.website}" target="_blank">${user.website}</a>
        </div>
        <div class="field"><span class="label">Company:</span> ${user.company.name}</div>

        <!-- Contenedor para posts -->
        <div class="posts-container"></div>
    `;

    // Click en usuario → cargar posts
    card.addEventListener("click", () => loadPosts(user.id, card));

    return card;
}

// Cargar posts de un usuario
async function loadPosts(userId, card) {
    const postsContainer = card.querySelector(".posts-container");

    // Toggle: si ya hay posts, se ocultan
    if (postsContainer.innerHTML !== "") {
        postsContainer.innerHTML = "";
        return;
    }

    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
        const posts = await response.json();

        postsContainer.innerHTML = ""; // limpiar antes de agregar
        posts.forEach(post => {
            const postElement = document.createElement("div");
            postElement.className = "post";

            postElement.innerHTML = `
                <h4>${post.title}</h4>
                <p>${post.body}</p>
                <div class="comments-container"></div>
            `;

            // Click en post → cargar comentarios
            postElement.addEventListener("click", (e) => {
                e.stopPropagation(); // evita que se cierre el posts-container
                loadComments(post.id, postElement);
            });

            postsContainer.appendChild(postElement);
        });

    } catch (error) {
        postsContainer.innerHTML = "Error al cargar posts";
    }
}

// Cargar comentarios de un post
async function loadComments(postId, postElement) {
    const commentsContainer = postElement.querySelector(".comments-container");

    // Toggle: si ya hay comentarios, se ocultan
    if (commentsContainer.innerHTML !== "") {
        commentsContainer.innerHTML = "";
        return;
    }

    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`);
        const comments = await response.json();

        commentsContainer.innerHTML = ""; // limpiar antes de agregar
        comments.forEach(comment => {
            const commentElement = document.createElement("div");
            commentElement.className = "comment";

            commentElement.innerHTML = `
                <strong>${comment.name}</strong> (${comment.email})
                <p>${comment.body}</p>
            `;

            commentsContainer.appendChild(commentElement);
        });

    } catch (error) {
        commentsContainer.innerHTML = "Error al cargar comentarios";
    }
}

// Fetch usuarios
fetch(API_URL)
    .then(res => res.json())
    .then(users => {
        users.forEach(user => {
            container.appendChild(createCard(user));
        });
    })
    .catch(err => {
        container.innerHTML = "Error al cargar datos";
    });