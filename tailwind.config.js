// tabs js start from here

const categoryTabs = document.querySelectorAll(".category-tab");
const projectTabs = document.querySelectorAll(".project-tab");
const card = document.getElementById("mainProjectCard");
const img = document.getElementById("mainProjectImage");
const title = document.getElementById("mainProjectTitle");
const desc = document.getElementById("mainProjectDescription");
const link = document.getElementById("mainProjectLink");
// Update main project card
function updateProject(tab) {
    img.src = tab.dataset.image;
    img.alt = tab.dataset.title;
    title.textContent = tab.dataset.title;
    desc.textContent = tab.dataset.description;
    link.href = tab.dataset.link;
    // active sidebar tab
    projectTabs.forEach(item => {
        item.classList.remove("active");
    });
    tab.classList.add("active");
    // animation
    card.classList.remove("project-fade");
    void card.offsetWidth;
    card.classList.add("project-fade");
}
// Sidebar project click
projectTabs.forEach(tab => {
    tab.addEventListener("click", function(){
     updateProject(this);
    });

});
// Category tab click
categoryTabs.forEach(category => {
    category.addEventListener("click", function(){
        categoryTabs.forEach(item=>{
            item.classList.remove("active");
        });
        this.classList.add("active");
        let selectedCategory = this.dataset.category;
        let firstProject = null;
        projectTabs.forEach(tab=>{
            let showProject =
                selectedCategory === "all" ||
                tab.dataset.category === selectedCategory;
            if(showProject){
                tab.style.display = "flex";
                if(!firstProject){
                    firstProject = tab;
                }

            }
            else{

                tab.style.display = "none";
            }
        });
        // First visible project show in main card
        if(firstProject){
            updateProject(firstProject);
        }
    });
});

// Initial load
if(projectTabs.length){
    updateProject(projectTabs[0]);
}