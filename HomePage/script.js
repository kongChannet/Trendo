function plus() {
    const bagCount = document.getElementById("bag-count");
    let count = Number(bagCount.textContent);
    count++;
    bagCount.textContent = count;
}

function minus() {
    const bagCount = document.getElementById("bag-count");
    let count = Number(bagCount.textContent);
    if (count > 0) {
        count--;
    }
    bagCount.textContent = count;
}

let favorites = [];

function addFav(button) {
    const card = button.closest(".big-save-cards");
    if (!card) {
        return;
    }

    const productName = card
        .querySelector(".product-name")
        .textContent
        .trim();

    button.classList.toggle("active");

        //ADD FAVORITE
    if (button.classList.contains("active")) {

        const alreadyFavorite = favorites.some(
            product => product.name === productName
        );


        if (!alreadyFavorite) {

            favorites.push({
                name: productName,
                html: card.outerHTML
            });

        }

    }
    //remove-fav
    else {
        favorites = favorites.filter(
            product => product.name !== productName
        );
    }
}

//SHOW FAVORITES
function showFavorites() {
    //  Hide homepage
    document.getElementById("homePage").style.display = "none";

    //Hide banner
    document.querySelector(".banner").style.display = "none";

    //Hide search result message
    document.getElementById("no-results").style.display = "none";


    //Show favorite page
    const favoritePage =
        document.getElementById("favoritePage");

    favoritePage.style.display = "block";

    //Get favorite container
    const container =
        document.getElementById("favorite-container");
    container.innerHTML = "";
    container.classList.remove("multiple");
    /*
        No favorites
    */
    if (favorites.length === 0) {
        container.innerHTML = `
            <div class="empty-favorites">
                <i class="fa-regular fa-heart"></i>
                <h3>
                    No favorites yet
                </h3>
                <p>
                    Click the heart on a product
                    to add it to your favorites.
                </p>
                <button
                    class="back-home-btn"
                    onclick="showHome()"
                >
                    Continue Shopping
                </button>
            </div>
        `;
    }
    /*
        Multiple favorites
    */
    else {
        if (favorites.length > 1) {
            container.classList.add("multiple");
        }

        favorites.forEach(product => {
            container.innerHTML += product.html;
        });
    }

    /*
        Scroll to top
    */

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}



function showHome() {

    document.getElementById("homePage").style.display = "block";

    document.querySelector(".banner").style.display = "block";

    document.getElementById("favoritePage").style.display = "none";

    document.getElementById("no-results").style.display = "none";

    const search =
        document.getElementById("Search");

    search.value = "";


    document
        .querySelectorAll(".big-save-cards")
        .forEach(card => {

            card.style.display = "";

        });


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

function searchClothing() {
    const search =
        document.getElementById("Search");
    const input =
        search.value
            .trim()
            .toLowerCase();

    const sections =
        document.querySelectorAll(".product-section");

    const cards =
        document.querySelectorAll(
            ".product-section .big-save-cards"
        );

    const noResults =
        document.getElementById("no-results");

    let found = 0;
    /*
        Empty search
    */

    if (input === "") {
        sections.forEach(section => {
            section.style.display = "";
        });

        cards.forEach(card => {
            card.style.display = "";
        });

        noResults.style.display = "none";
        return;
    }

    /*
        Search products
    */
    cards.forEach(card => {
        const name =
            card
                .querySelector(".product-name")
                .textContent
                .toLowerCase();

        if (name.includes(input)) {
            card.style.display = "";
            found++;
        }
        else {
            card.style.display = "none";
        }
    });

    /*
        Hide sections that
        have no matching products
    */
    sections.forEach(section => {
        const visibleCards =
            section.querySelectorAll(
                ".big-save-cards:not([style*='display: none'])"
            );

        if (visibleCards.length === 0) {
            section.style.display = "none";
        }
        else {
            section.style.display = "";
        }
    });

        //Nothing found
    
    if (found === 0) {
        sections.forEach(section => {
            section.style.display = "none";
        });

        noResults.style.display = "block";
    }
    else {
        noResults.style.display = "none";
    }
}

//   CONTACT FORM
function sent(event) {
    //    Prevent page refresh
  
    event.preventDefault();

       // Get popup
    const popup =
        document.getElementById("thankYou");

        //Show popup
    popup.style.display = "flex";
    
       // Clear form
    document
        .querySelector(".contact-form")
        .reset();
}



  // CLOSE CONTACT POPUP
function closeThankBox() {
    const popup =
        document.getElementById("thankYou");
    popup.style.display = "none";
}

//   CLOSE POPUP WHEN CLICKING OUTSIDE
document.addEventListener("click", function (event) {
    const popup =
        document.getElementById("thankYou");
    if (
        event.target === popup
    ) {
        closeThankBox();
    }
});