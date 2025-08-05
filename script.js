document.addEventListener('DOMContentLoaded', () => {
    const postForm = document.getElementById('post-form');
    const postInput = document.getElementById('post-input');
    const postsContainer = document.getElementById('posts-container');
    const STORAGE_KEY = 'community-posts';

    // Load messages from local storage
    const loadPosts = () => {
        const posts = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        postsContainer.innerHTML = '';
        posts.forEach(post => createPostCard(post));
    };

    // Create a new post card HTML element
    const createPostCard = (post) => {
        const postCard = document.createElement('div');
        postCard.classList.add('post-card');
        postCard.innerHTML = `
            <p class="post-content">${post.content}</p>
            <span class="post-meta">Posted on ${new Date(post.timestamp).toLocaleString()}</span>
        `;
        postsContainer.prepend(postCard); // Add new posts to the top
    };

    // Handle form submission
    postForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const content = postInput.value.trim();

        if (content) {
            const newPost = {
                content: content,
                timestamp: Date.now()
            };

            // Save new post to local storage
            const posts = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
            posts.push(newPost);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));

            // Create and display the new post
            createPostCard(newPost);

            // Clear the input field
            postInput.value = '';
        }
    });

    // Initial load
    loadPosts();
});