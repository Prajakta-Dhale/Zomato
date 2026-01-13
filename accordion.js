const accordions = document.querySelectorAll (".accordion-container");

accordions.forEach(function (accordion) {
    accordion.addEventListener("click", function () {
        // get the data
        const data = this.nextElementSibling;
        console .log(data);
        data.classList.toggle("show");
    });
});

