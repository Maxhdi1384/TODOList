/* Sidebar Collapse */
const sidebar = document.getElementById("sidebar");
const toggleSidebar = document.getElementById("toggleSidebar");

if(toggleSidebar){

    toggleSidebar.addEventListener("click",()=>{

        sidebar.classList.toggle("collapsed");

    });

}


/* Dark Mode */

const themeSwitch = document.getElementById("themeSwitch");


if(localStorage.getItem("theme")==="dark"){

    document.body.classList.add("dark-mode");

    if(themeSwitch){

        themeSwitch.checked=true;

    }

}


if(themeSwitch){

    themeSwitch.addEventListener("change",()=>{

        if(themeSwitch.checked){

            document.body.classList.add("dark-mode");

            localStorage.setItem("theme","dark");

        }
        else{

            document.body.classList.remove("dark-mode");

            localStorage.setItem("theme","light");

        }

    });

}