AOS.init();


// DOM(웹페이지) Content(내용) Loaded(가져오면) - 웹페이지 내용을 들고 오면 
document.addEventListener("DOMContentLoaded", function(){
    const progressBar = document.querySelectorAll(".progress-bar");
    progressBar.forEach((bar) =>{
        const target = bar.getAttribute('data-bs-target');
        setTimeout(() =>{
            bar.style.width = target + '%';
        },500)
    });

    const searchInput = document.getElementById("searchInput");
    const portfolioItems = document.querySelectorAll(".portfolio-item");

    searchInput.addEventListener("input", function(){
        const searchTerm = this.value.toLowerCase();

        portfolioItems.forEach((item) => {
            const title = item.querySelector("h4").textContent.toLocaleLowerCase();

            if(title.includes(searchTerm)) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        })
    })

    const fillterButtons = document.querySelectorAll(".fillter-btn");

    fillterButtons.forEach ((button) => {
        button.addEventListener("click", function() {
            const fillter = this.getAttribute("data-fillter");;
            portfolioItems.forEach((item) => {
                if(fillter === 'all' || item.getAttribute("data-category") === fillter) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }
            })
        })
    })


})



