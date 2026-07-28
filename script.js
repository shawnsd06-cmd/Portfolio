const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });
});

hiddenElements.forEach((el) => observer.observe(el));

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

const navObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if(entry.isIntersecting){

            navLinks.forEach((link)=>{
                link.classList.remove("active");

                if(link.getAttribute("href").substring(1) === entry.target.id){
                    link.classList.add("active");
                }

            });

        }

    });

},{
    threshold:0.55
});

sections.forEach((section)=>{
    navObserver.observe(section);
});