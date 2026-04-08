const postList = document.getElementById("post-list");
const postDetail = document.getElementById("post-detail");
const commentList = document.getElementById("comment-list");
const commentCount = document.getElementById("comment-count");

let selectedPostId = POSTS_DATA[0]?.id ?? null;

function formatNumber(num) {
  return new Intl.NumberFormat("ko-KR").format(num);
}

function renderPostList() {
  postList.innerHTML = POSTS_DATA.map((post) => {
    const activeClass = post.id === selectedPostId ? "active" : "";
    return `
      <a href="#post-detail" class="post-card ${activeClass}" data-id="${post.id}">
        <div class="post-card-top">
          <span class="post-category">${post.category}</span>
          <span class="post-date">${post.date}</span>
        </div>

        <h3>${post.title}</h3>
        <p class="post-summary">${post.summary}</p>

        <div class="post-meta">
          <span class="meta-item">💬 댓글 ${formatNumber(post.comments.length)}</span>
          <span class="meta-item">👁 조회수 ${formatNumber(post.views)}</span>
          <span class="meta-item">👍 추천 ${formatNumber(post.likes)}</span>
        </div>
      </a>
    `;
  }).join("");

  document.querySelectorAll(".post-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      e.preventDefault();
      selectedPostId = Number(card.dataset.id);
      renderAll();
      document.getElementById("post-detail").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function renderPostDetail() {
  const post = POSTS_DATA.find((item) => item.id === selectedPostId) ?? POSTS_DATA[0];
  if (!post) return;

  postDetail.innerHTML = `
    <span class="detail-category">${post.category}</span>
    <h3 class="detail-title">${post.title}</h3>

    <div class="detail-info">
      <span>작성자: ${post.author}</span>
      <span>작성일: ${post.date}</span>
      <span>조회수: ${formatNumber(post.views)}</span>
      <span>추천: ${formatNumber(post.likes)}</span>
      <span>댓글: ${formatNumber(post.comments.length)}</span>
    </div>

    <p class="detail-body">${post.content}</p>
  `;

  commentCount.textContent = `${post.comments.length}개`;
  commentList.innerHTML = post.comments.map((comment) => `
    <div class="comment-item">
      <div class="comment-top">
        <span class="comment-author">${comment.author}</span>
        <span class="comment-time">${comment.time}</span>
      </div>
      <p class="comment-content">${comment.content}</p>
    </div>
  `).join("");
}

function renderAll() {
  renderPostList();
  renderPostDetail();
}

renderAll();