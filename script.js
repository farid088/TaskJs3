
$(document).ready(function () {

    let currentPage = 1;
    let totalPages = 1;
    let searchText = "";
    let category = "";

    const limit = 12;

    function getBooks() {

        $("#loading").fadeIn();
        $("#booksContainer").empty();
        $("#error").hide();
        $("#noResults").hide();
        $(".pagination").hide();

        $.ajax({

            url: "https://openlibrary.org/search.json",

            method: "GET",

            data: {
                q: searchText || "javascript",
                page: currentPage,
                limit: limit,
                fields: "key,title,author_name,first_publish_year,cover_i,subject"
            },

            dataType: "json",

            success: function (response) {

                $("#loading").fadeOut();

                let books = response.docs || [];

                if (books.length === 0) {

                    $("#noResults").fadeIn();
                    $("#resultCount").text("0 books found");

                    return;
                }

                if (category !== "") {

                    books = books.filter(function (book) {

                        return book.subject &&
                            book.subject.some(function (subject) {

                                return subject.toLowerCase().includes(category);

                            });

                    });

                }

                let sort = $("#sortFilter").val();

                if (sort === "oldest") {

                    books.sort(function (a, b) {

                        return (a.first_publish_year || 9999) -
                            (b.first_publish_year || 9999);

                    });

                }

                else if (sort === "newest") {

                    books.sort(function (a, b) {

                        return (b.first_publish_year || 0) -
                            (a.first_publish_year || 0);

                    });

                }

                else if (sort === "az") {

                    books.sort(function (a, b) {

                        return a.title.localeCompare(b.title);

                    });

                }

                if (books.length === 0) {

                    $("#noResults").fadeIn();
                    $("#resultCount").text("0 books found");

                    return;

                }

                displayBooks(books);

                let total = response.numFound || response.num_found || 0;

                $("#resultCount").text(
                    total.toLocaleString() + " books found"
                );

                totalPages = Math.ceil(total / limit);

                $("#pageInfo").text(
                    "Page " + currentPage + " / " + totalPages
                );

                $("#prevBtn").prop("disabled", currentPage === 1);

                $("#nextBtn").prop("disabled", currentPage >= totalPages);

                $(".pagination").fadeIn();

            },

            error: function () {

                $("#loading").hide();

                $("#error").fadeIn();

                $("#resultCount").text("");

            }

        });

    }


    function displayBooks(books) {

        $("#booksContainer").empty();

        $.each(books, function (index, book) {

            let title = book.title || "Unknown Title";

            let author = book.author_name
                ? book.author_name.slice(0, 2).join(", ")
                : "Unknown Author";

            let year = book.first_publish_year || "Unknown";

            let image = book.cover_i
                ? "https://covers.openlibrary.org/b/id/" + book.cover_i + "-M.jpg"
                : "https://placehold.co/200x280?text=No+Cover";

            let key = book.key || "";

            let card = $(`
                <div class="book-card">

                    <div class="book-image">

                        <img src="${image}"
                             alt="${title}"
                             onerror="this.src='https://placehold.co/200x280?text=No+Cover'">

                    </div>

                    <div class="book-info">

                        <h3></h3>

                        <p class="book-author"></p>

                        <p class="book-year"></p>

                        <p class="book-key"></p>

                        <a class="details-btn"
                           target="_blank"
                           rel="noopener noreferrer">
                           View Book Details
                        </a>

                    </div>

                </div>
            `);

            card.find("h3").text(title);

            card.find(".book-author").text("Author: " + author);

            card.find(".book-year").text("Published: " + year);

            card.find(".book-key").text("Open Library");

            card.find(".details-btn").attr(
                "href",
                key ? "https://openlibrary.org" + key : "https://openlibrary.org"
            );

            $("#booksContainer").append(card);

        });

    }


    $("#searchBtn").on("click", function () {

        searchText = $("#searchInput").val().trim();

        currentPage = 1;

        getBooks();

    });


    $("#searchInput").on("keyup", function (event) {

        if (event.key === "Enter") {

            searchText = $(this).val().trim();

            currentPage = 1;

            getBooks();

        }

    });


    $("#categoryFilter").on("change", function () {

        category = $(this).val();

        currentPage = 1;

        getBooks();

    });


    $("#sortFilter").on("change", function () {

        getBooks();

    });


    $("#prevBtn").on("click", function () {

        if (currentPage > 1) {

            currentPage--;

            getBooks();

        }

    });


    $("#nextBtn").on("click", function () {

        if (currentPage < totalPages) {

            currentPage++;

            getBooks();

        }

    });


    getBooks();

});
