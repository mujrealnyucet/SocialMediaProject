/* Auth */
// login
async function testLogin() {
  const res = await fetch("http://127.0.0.1:3000/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: "sheep", password: "123456" }),
    credentials: "include",
  });
  //console.log(await res.json());
}

testLogin();

async function fetchPosts() {
  try {
    const res = await fetch("http://127.0.0.1:3000/posts", { credentials: "include" });

    if (!res.ok) {
      console.log("HTTP error:", res.status);
      return;
    }

    const data = await res.text();

    return data;

  } catch (err) {
    console.log("Fetch failed:", err);
  }
}

// TODO: error handling so this doesn't blow the whole thing up
const posts = JSON.parse(await fetchPosts())

const postWall = document.querySelector(`.the-wall`)

posts.forEach(element => {
  const postItem = document.createElement('div')
  postItem.dataset.id = element.id;
  const date = new Date(element.createdtime);

  const formatted = date.toLocaleString("cs-CZ", {
    day: "numeric",
    month: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  postItem.innerHTML =
    `
                  <div class="post-card">
                    <div class="user-header">
                        <img src="data/pfps/${element.author.id}.jpg" alt="${element.author.firstname} ${element.author.lastname}">
                        <a>${element.author.firstname} ${element.author.lastname}</a>
                    </div>
                    <div class="post-body">
                        <p>${element.body}</p>
                    </div>
                    <div class="post-footer">
                        <div>
                            <img src="data/assets/like.svg" alt="">
                            <a href="">${element.likecount}</a>
                        </div>
                        <p> ${formatted}</p>
                    </div>
                </div>
  `
  postWall.appendChild(postItem)
});

/* Likes */
// Attach once to the parent container, not inside the forEach
postWall.addEventListener('click', async (e) => {
  const likeBtn = e.target.closest('.post-footer div'); // matches the like div
  if (!likeBtn) return;

  const postItem = likeBtn.closest('.post-card').parentElement; // back to postItem
  const postId = postItem.dataset.id;

  try {
    const res = await fetch(`http://127.0.0.1:3000/likes/post/${postId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: "include"
    });

    if (res.ok) {
      const updated = await res.json();

      const countEl = likeBtn.querySelector('a');
      const current = parseInt(countEl.textContent) || 0;

      countEl.textContent = updated.liked ? current + 1 : current - 1;
    }
  } catch (err) {
    console.error('Failed to like post:', err);
  }
});

/* Post creating */
const form = document.getElementById('post-create-form')

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
        await createPost();
    } catch (err) {
        console.error(err);
    }
});


async function createPost() {
  const file = document.getElementById('imageupload').files[0];
  const text = document.getElementById('text').value
  const heading = document.getElementById('heading').value
  const formData = new FormData();
  
  formData.append("image", file)
  formData.append("text", text)
  formData.append("heading", heading)

  console.log(formData);
  const res = await fetch('http://127.0.0.1:3000/posts/upload', {
    method: "POST",
    body: formData,
    credentials: "include"
  })

  const datas = await res
  console.log(datas)
}




