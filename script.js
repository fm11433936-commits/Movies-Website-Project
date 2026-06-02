// MOVIES DATA 
let movies = [
    {
        id: 1,
        title: "Interstellar",
        year: 2014,
        rating: 8.6,
        genre: "Sci-Fi",
        image: "images/interstellar.png",
        description: "Space exploration to save humanity."
    },
    {
        id: 2,
        title: "The Dark Knight",
        year: 2008,
        rating: 9.0,
        genre: "Action",
        image: "images/darkknight.png",
        description: "Batman faces the Joker."
    },
    {
        id: 3,
        title: "Inception",
        year: 2010,
        rating: 8.8,
        genre: "Sci-Fi",
        image: "images/inception.png",
        description: "Dream within a dream."
    },
    {
        id: 4,
        title: "Breaking Bad",
        year: 2008,
        rating: 9.5,
        genre: "Drama",
        image: "images/breakingbad.png",
        description: "A chemistry teacher becomes a drug lord."
    },
    {
        id: 5,
        title: "Joker",
        year: 2019,
        rating: 8.5,
        genre: "Drama",
        image: "images/joker.png",
        description: "Origin story of the Joker."
    },
    {
        id: 6,
        title: "Avengers",
        year: 2019,
        rating: 8.4,
        genre: "Action",
        image: "images/avengers.png",
        description: "Heroes save the world."
    },
    {
        id: 7,
        title: "Spider-Man",
        year: 2021,
        rating: 8.2,
        genre: "Action",
        image: "images/spiderman.png",
        description: "Multiverse chaos begins."
    },
    {
        id: 8,
        title: "Fight Club",
        year: 1999,
        rating: 8.8,
        genre: "Drama",
        image: "images/fightclub.png",
        description: "Underground fight club."
    },
    {
        id: 9,
        title: "Peaky Blinders",
        year: 2013,
        rating: 8.8,
        genre: "Crime",
        image: "images/peakyblinders.png",
        description: "Gang story in Birmingham."
    },
    {
        id: 10,
        title: "Whiplash",
        year: 2014,
        rating: 8.5,
        genre: "Drama",
        image: "images/whiplash.png",
        description: "A drummer pushed to the limit."
    },
    {
        id: 11,
        title: "Better call saul",
        year: 2015,
        rating: 9.0,
        genre: "Comedy",
        image: "images/better-call-saul.png",
        description: "Albuquerque lawyer Jimmy McGill scrapes for clients and respect, but every win drags him closer to shady deals, dangerous players, and the alter ego Saul Goodman."
    },
    {
        id: 12,
        title: "La La Land",
        year: 2016,
        rating: 8.0,
        genre: "Comedy",
        image: "images/lalaland.png",
        description: "When Sebastian, a pianist, and Mia, an actress, follow their passion and achieve success in their respective fields, they find themselves torn between their love for each other and their careers."
    },
    {
        id: 13,
        title: "The Project Hail Mary",
        year: 2026,
        rating: 8.3,
        genre: "Sci-Fi",
        image: "images/the-project-hail-mary.png",
        description: "A science teacher wakes up alone on a spaceship. As his memory returns, he uncovers a mission to stop a mysterious substance killing Earth's sun and that an unexpected friendship may be the key."
    },
    {
        id: 14,
        title: "Babylon",
        year: 2022,
        rating: 7.1,
        genre: "Drama",
        image: "images/babylon.png",
        description: "A tale of outsized ambition and outrageous excess, it traces the rise and fall of multiple characters during an era of unbridled decadence and depravity in early Hollywood."
    },
    {
        id: 15,
        title: "Me Before You",
        year: 2016,
        rating: 7.4,
        genre: "Romantic",
        image: "images/me-before-you.png",
        description: "A girl in a small town forms an unlikely bond with a recently-paralyzed man she's taking care of."
    }
];

// DISPLAY MOVIES 
function displayMovies(list = movies) {
    let container = document.getElementById("moviesList");
    if (!container) return;

    container.innerHTML = "";

    list.forEach(movie => {
        container.innerHTML += `
            <div class="movie-card">
                <img src="${movie.image}" width="150">
                <h3>${movie.title}</h3>
                <p>${movie.year}</p>
                <p>⭐ ${movie.rating}</p>
                <button onclick="openDetails(${movie.id})">Details</button>
                <button onclick="addToWatchlist(${movie.id})">+ Watchlist</button>
            </div>
        `;
    });
}

// DETAILS 
function openDetails(id) {
    localStorage.setItem("selectedMovie", id);
    window.location.href = "movie-details.html";
}

function showDetails() {
    let id = localStorage.getItem("selectedMovie");
    let movie = movies.find(m => m.id == id);

    let container = document.getElementById("movie-details");
    if (!container || !movie) return;

    container.innerHTML = `
        <img src="${movie.image}" width="250">
        <h2>${movie.title}</h2>
        <p>${movie.description}</p>
        <p><b>Genre:</b> ${movie.genre}</p>
        <p>⭐ ${movie.rating}</p>
        <button onclick="addToWatchlist(${movie.id})">Add to Watchlist</button>
    `;
}

// WATCHLIST
function addToWatchlist(id) {
    let list = JSON.parse(localStorage.getItem("watchlist")) || [];

    if (!list.includes(id)) {
        list.push(id);
        localStorage.setItem("watchlist", JSON.stringify(list));
        alert("Added to Watchlist!");
    }
}

function removeFromWatchlist(id) {
    let list = JSON.parse(localStorage.getItem("watchlist")) || [];
    list = list.filter(item => item !== id);
    localStorage.setItem("watchlist", JSON.stringify(list));
    showWatchlist();
}

function showWatchlist() {
    let list = JSON.parse(localStorage.getItem("watchlist")) || [];
    let container = document.getElementById("watchlistContainer");

    if (!container) return;

    container.innerHTML = "";

    list.forEach(id => {
        let movie = movies.find(m => m.id == id);

        container.innerHTML += `
            <div class="movie-card">
                <img src="${movie.image}" width="120">
                <h3>${movie.title}</h3>
                <button onclick="removeFromWatchlist(${movie.id})">Remove</button>
            </div>
        `;
    });
}

// SEARCH 

function searchMovie() {
    let input = document.getElementById("searchInput");
    if (!input) return;

    let value = input.value.toLowerCase().trim();

    if (value === "") {
        displayMovies();
        return;
    }

    let filtered = movies.filter(movie =>
        movie.title.toLowerCase().includes(value) ||
        movie.genre.toLowerCase().includes(value)
    );

    displayMovies(filtered);
}

// LOGIN 
document.addEventListener("DOMContentLoaded", () => {

    let loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function(e) {
            e.preventDefault();

            let user = document.getElementById("username").value;
            let pass = document.getElementById("password").value;

            if (user === localStorage.getItem("user") &&
                pass === localStorage.getItem("pass")) {
                window.location.href = "index.html";
            } else {
                alert("Wrong data");
            }
        });
    }

});

// REGISTER 
function Register() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    localStorage.setItem("user", user);
    localStorage.setItem("pass", pass);

    alert("Registered Successfully!");
}

// SUBSCRIPTION 
function subscribe(plan) {
    localStorage.setItem("subscription", plan);
    alert("You subscribed to " + plan);
}

// THEME 
function toggleTheme() {
    document.body.classList.toggle("dark");
}

// AUTO LOAD 
if (document.getElementById("moviesList")) displayMovies();
if (document.getElementById("movie-details")) showDetails();
if (document.getElementById("watchlistContainer")) showWatchlist();

// DARK MODE 
function toggleTheme() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}


// LOAD THEME
window.onload = function () {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
    }
};



// ADMIN CHECK

function isAdmin() {
    return localStorage.getItem("user") === "admin";
}

// LOGIN

document.addEventListener("DOMContentLoaded", () => {

    let loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function(e) {
            e.preventDefault();

            let user = document.getElementById("username").value;
            let pass = document.getElementById("password").value;

            // check
            if (user === localStorage.getItem("user") &&
                pass === localStorage.getItem("pass")) {

                // لو Admin
                if (user === "admin") {
                    window.location.href = "admin.html";
                } else {
                    window.location.href = "index.html";
                }

            } else {
                alert("Wrong data");
            }
        });
    }

});



// REGISTER

function Register() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    localStorage.setItem("user", user);
    localStorage.setItem("pass", pass);

    alert("Registered Successfully!");
}



// PROTECT ADMIN PAGE

if (document.body && document.title === "Admin Panel") {

    if (!isAdmin()) {
        alert("Access Denied!");
        window.location.href = "login.html";
    }

}



// SHOW USERS

function showUsers() {
    let container = document.getElementById("usersContainer");
    if (!container) return;

    let user = localStorage.getItem("user");

    container.innerHTML = `
        <div class="movie-card">
            <p><b>Username:</b> ${user}</p>
        </div>
    `;
}



// SHOW ALL REVIEWS (ADMIN)

function showAdminReviews() {
    let container = document.getElementById("adminReviews");
    if (!container) return;

    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

    container.innerHTML = "";

    if (reviews.length === 0) {
        container.innerHTML = "<p>No reviews found</p>";
        return;
    }

    reviews.forEach((r, index) => {
        container.innerHTML += `
            <div class="review-card">
                <p>${r.text}</p>
                <p>⭐ ${r.rating}</p>
                <button onclick="deleteReview(${index})">Delete</button>
            </div>
        `;
    });
}



// DELETE REVIEW

function deleteReview(index) {
    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

    reviews.splice(index, 1);

    localStorage.setItem("reviews", JSON.stringify(reviews));

    showAdminReviews();
}



// AUTO LOAD (ADMIN PAGE)

if (document.getElementById("usersContainer")) {
    showUsers();
}

if (document.getElementById("adminReviews")) {
    showAdminReviews();
}


// THEME 
function toggleTheme() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

window.onload = function () {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
    }
};


// COMPARE MOVIES


function loadCompareOptions() {
    let select1 = document.getElementById("movie1");
    let select2 = document.getElementById("movie2");

    if (!select1 || !select2) return;


    select1.innerHTML = "";
    select2.innerHTML = "";

    movies.forEach(movie => {
        select1.innerHTML += `<option value="${movie.id}">${movie.title}</option>`;
        select2.innerHTML += `<option value="${movie.id}">${movie.title}</option>`;
    });
}


function compareMovies() {

    let id1 = document.getElementById("movie1").value;
    let id2 = document.getElementById("movie2").value;

    let m1 = movies.find(m => m.id == id1);
    let m2 = movies.find(m => m.id == id2);

    let result = document.getElementById("compareResult");


    if (id1 === id2) {
        result.innerHTML = "<p>Please select two different movies</p>";
        return;
    }

    result.innerHTML = `
        <table class="compare-table">
            <tr>
                <th>Feature</th>
                <th>${m1.title}</th>
                <th>${m2.title}</th>
            </tr>

            <tr>
                <td>Poster</td>
                <td><img src="${m1.image}" width="120"></td>
                <td><img src="${m2.image}" width="120"></td>
            </tr>

            <tr>
                <td>Year</td>
                <td>${m1.year}</td>
                <td>${m2.year}</td>
            </tr>

            <tr>
                <td>Rating</td>
                <td>⭐ ${m1.rating}</td>
                <td>⭐ ${m2.rating}</td>
            </tr>

            <tr>
                <td>Genre</td>
                <td>${m1.genre}</td>
                <td>${m2.genre}</td>
            </tr>
        </table>
    `;
}


// AUTO LOAD
if (document.getElementById("movie1")) {
    loadCompareOptions();
}


// SELECT GENRE

function selectGenre(genre) {
    let container = document.getElementById("genreResults");
    if (!container) return;

    let filtered = movies.filter(movie => movie.genre === genre);

    if (filtered.length === 0) {
        container.innerHTML = `<p>No movies found in ${genre}</p>`;
        return;
    }

    container.innerHTML = "";

    filtered.forEach(movie => {
        container.innerHTML += `
            <div class="movie-card">
                <img src="${movie.image}" width="150">
                <h3>${movie.title}</h3>
                <p>${movie.year}</p>
                <p>⭐ ${movie.rating}</p>
                <button onclick="openDetails(${movie.id})">Details</button>
            </div>
        `;
    });
}

// ========== 1. دالة إضافة REVIEW ==========
function addReview() {
    let reviewText = document.getElementById("reviewText");
    let reviewRating = document.getElementById("reviewRating");
    
    // لو مش في صفحة التفاصيل، نخرج
    if (!reviewText || !reviewRating) return;
    
    let text = reviewText.value.trim();
    let rating = reviewRating.value;
    
    // التحقق من المدخلات
    if (text === "") {
        alert("Please write a review before submitting!");
        return;
    }
    
    // جلب الـ reviews القديمة من localStorage
    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    
    // جلب الفيلم الحالي
    let movieId = localStorage.getItem("selectedMovie");
    let movie = movies.find(m => m.id == parseInt(movieId));
    let movieTitle = movie ? movie.title : "Unknown Movie";
    
    // إضافة الـ review الجديد
    let newReview = {
        id: Date.now(),  // ID فريد لكل review
        movieId: parseInt(movieId),
        movieTitle: movieTitle,
        text: text,
        rating: rating,
        username: localStorage.getItem("user") || "Guest",
        date: new Date().toLocaleDateString()
    };
    
    reviews.push(newReview);
    
    // حفظ في localStorage
    localStorage.setItem("reviews", JSON.stringify(reviews));
    
    // تفريغ الحقول
    reviewText.value = "";
    reviewRating.value = "5";
    
    // إعادة عرض الـ reviews
    displayReviews();
    
    alert("Review added successfully!");
}
// ========== 2. دالة عرض الـ REVIEWS ==========
function displayReviews() {
    let container = document.getElementById("reviewsContainer");
    if (!container) return;
    
    // جلب الـ reviews من localStorage
    let allReviews = JSON.parse(localStorage.getItem("reviews")) || [];
    
    // جلب الـ movie الحالي
    let movieId = localStorage.getItem("selectedMovie");
    
    // فلترة عشان بس الـ reviews بتاعت الفيلم الحالي
    let movieReviews = allReviews.filter(r => r.movieId == parseInt(movieId));
    
    if (movieReviews.length === 0) {
        container.innerHTML = "<p style='text-align:center; padding:20px;'>No reviews yet. Be the first to review!</p>";
        return;
    }
    
    // عرض الـ reviews
    container.innerHTML = "";
    
    movieReviews.forEach(review => {
        container.innerHTML += `
            <div class="review-card" id="review-${review.id}">
                <strong>${review.username}</strong>
                <span style="float:right;">⭐ ${review.rating}/5</span>
                <p style="margin-top:10px;">${review.text}</p>
                <small style="color:gray;">${review.date}</small>
                ${canDeleteReview(review.username) ? `<button onclick="deleteSpecificReview(${review.id})" style="float:right; background:crimson; padding:5px 10px; margin-top:5px;">Delete</button>` : ''}
            </div>
        `;
    });
}
// ========== 3. التحقق من صلاحية حذف الـ review ==========
function canDeleteReview(reviewUsername) {
    let currentUser = localStorage.getItem("user");
    
    // لو admin أو صاحب الـ review نفسه
    return currentUser === "admin" || currentUser === reviewUsername;
}
// ========== 4. حذف review معين ==========
function deleteSpecificReview(reviewId) {
    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    
    // البحث عن الـ review
    let reviewToDelete = reviews.find(r => r.id === reviewId);
    
    if (!reviewToDelete) return;
    
    // التحقق من الصلاحية تاني
    if (!canDeleteReview(reviewToDelete.username)) {
        alert("You can only delete your own reviews!");
        return;
    }
    
    // فلترة عشان نشيل الـ review المطلوب
    let updatedReviews = reviews.filter(r => r.id !== reviewId);
    
    localStorage.setItem("reviews", JSON.stringify(updatedReviews));
    
    // إعادة عرض الـ reviews
    displayReviews();
    
    // لو في صفحة admin، تحديثها برضه
    if (document.getElementById("adminReviews")) {
        showAdminReviews();
    }
}
// ========== 5. عرض كل الـ reviews في صفحة ADMIN (محدثة) ==========
function showAdminReviews() {
    let container = document.getElementById("adminReviews");
    if (!container) return;
    
    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    
    if (reviews.length === 0) {
        container.innerHTML = "<p>No reviews found</p>";
        return;
    }
    
    container.innerHTML = "";
    
    reviews.forEach((review, index) => {
        container.innerHTML += `
            <div class="review-card" style="margin-bottom:15px;">
                <p><strong>Movie:</strong> ${review.movieTitle}</p>
                <p><strong>User:</strong> ${review.username}</p>
                <p><strong>Review:</strong> ${review.text}</p>
                <p><strong>Rating:</strong> ⭐ ${review.rating}/5</p>
                <p><small>${review.date}</small></p>
                <button onclick="deleteReviewByIndex(${index})" style="background:crimson; color:white; padding:5px 10px; border:none; border-radius:5px;">Delete</button>
            </div>
        `;
    });
}
// ========== 6. حذف review من صفحة admin ==========
function deleteReviewByIndex(index) {
    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    
    if (index >= 0 && index < reviews.length) {
        reviews.splice(index, 1);
        localStorage.setItem("reviews", JSON.stringify(reviews));
        showAdminReviews();
        
        // لو صفحة التفاصيل مفتوحة، تحديثها برضه
        if (document.getElementById("reviewsContainer")) {
            displayReviews();
        }
    }
}

// ========== 8. عرض كل المستخدمين للـ admin ==========
function showUsers() {
    let container = document.getElementById("usersContainer");
    if (!container) return;
    
    // جلب كل المستخدمين (الأسهل نعرض اللي في الـ reviews + الـ logged in)
    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    let usernames = new Set();
    
    // إضافة المستخدم الحالي
    let currentUser = localStorage.getItem("user");
    if (currentUser) usernames.add(currentUser);
    
    // إضافة المستخدمين من الـ reviews
    reviews.forEach(review => {
        if (review.username) usernames.add(review.username);
    });
    
    if (usernames.size === 0) {
        container.innerHTML = "<p>No users found</p>";
        return;
    }
    
    container.innerHTML = "<div class='watchlist-grid'>";
    usernames.forEach(username => {
        // عدد reviews بتاعة كل مستخدم
        let userReviews = reviews.filter(r => r.username === username);
        container.innerHTML += `
            <div class="movie-card" style="padding:15px;">
                <h3>${username}</h3>
                <p>📝 Reviews: ${userReviews.length}</p>
                ${username !== "admin" ? `<button onclick="deleteAllUserReviews('${username}')" style="background:crimson; margin-top:10px;">Delete All Reviews</button>` : ''}
            </div>
        `;
    });
    container.innerHTML += "</div>";
}
// ========== 9. حذف كل reviews مستخدم معين ==========
function deleteAllUserReviews(username) {
    if (confirm(`Delete all reviews by ${username}?`)) {
        let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
        let updatedReviews = reviews.filter(r => r.username !== username);
        localStorage.setItem("reviews", JSON.stringify(updatedReviews));
        showUsers();
        showAdminReviews();
        
        if (document.getElementById("reviewsContainer")) {
            displayReviews();
        }
    }
}
