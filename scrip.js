/* ==========================================
   DATA VISUALIZATION DASHBOARD
   JAVASCRIPT
========================================== */


/* ===============================
   DARK MODE
================================ */

const themeBtn = document.getElementById("themeBtn");


themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");


    if(document.body.classList.contains("dark")){

        themeBtn.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

    }
    else{

        themeBtn.innerHTML =
        '<i class="fa-solid fa-moon"></i>';

    }

});



/* ===============================
   ANIMATED COUNTERS
================================ */

function counter(id,start,end,duration,prefix=""){

    let element=document.getElementById(id);

    let current=start;

    let increment=(end-start)/100;


    let timer=setInterval(()=>{


        current += increment;


        if(current>=end){

            current=end;

            clearInterval(timer);

        }


        element.innerHTML =
        prefix + Math.floor(current).toLocaleString();


    },duration/100);

}



counter(
    "salesValue",
    0,
    95000,
    2000,
    "₹"
);


counter(
    "usersValue",
    0,
    2450,
    2000
);


counter(
    "ordersValue",
    0,
    890,
    2000
);


counter(
    "revenueValue",
    0,
    480000,
    2000,
    "₹"
);



/* ===============================
   CHART DEFAULT SETTINGS
================================ */

Chart.defaults.font.family =
"Poppins";

Chart.defaults.color =
"#64748b";



/* ===============================
   BAR CHART
================================ */


const barChart =
document.getElementById("barChart");


new Chart(barChart,{

    type:"bar",

    data:{


        labels:[
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun"
        ],


        datasets:[{


            label:"Sales",

            data:[
                15000,
                22000,
                18000,
                35000,
                42000,
                50000
            ],


            backgroundColor:[
                "#4f46e5",
                "#6366f1",
                "#06b6d4",
                "#22c55e",
                "#f59e0b",
                "#ef4444"
            ],


            borderRadius:10


        }]

    },


    options:{


        responsive:true,


        plugins:{


            legend:{

                display:false

            }


        }


    }

});



/* ===============================
   LINE CHART
================================ */


new Chart(
document.getElementById("lineChart"),

{

type:"line",


data:{


labels:[

"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"

],


datasets:[{


label:"Visitors",


data:[

120,
250,
180,
300,
280,
450,
520

],


borderColor:"#4f46e5",


backgroundColor:
"rgba(79,70,229,0.15)",


fill:true,


tension:.4,


pointRadius:5


}]


},


options:{


responsive:true


}


});



/* ===============================
   PIE CHART
================================ */


new Chart(

document.getElementById("pieChart"),

{


type:"pie",


data:{


labels:[

"Electronics",
"Fashion",
"Books",
"Sports"

],


datasets:[{


data:[

40,
25,
20,
15

],


backgroundColor:[

"#4f46e5",
"#06b6d4",
"#22c55e",
"#f59e0b"

]


}]


},


options:{


responsive:true


}


});



/* ===============================
   DOUGHNUT CHART
================================ */


new Chart(

document.getElementById("doughnutChart"),

{


type:"doughnut",


data:{


labels:[

"Online Sales",
"Store Sales",
"Others"

],


datasets:[{


data:[

60,
30,
10

],


backgroundColor:[

"#4f46e5",
"#22c55e",
"#f59e0b"

]


}]


},


options:{


responsive:true,


cutout:"70%"


}


});



/* ===============================
   SEARCH FUNCTION
================================ */


const searchInput =
document.querySelector(".search-box input");


searchInput.addEventListener(
"keyup",

function(){


let value =
this.value.toLowerCase();


let rows =
document.querySelectorAll(
".table-container tbody tr"
);



rows.forEach(row=>{


let text =
row.innerText.toLowerCase();


if(text.includes(value)){


row.style.display="";


}

else{


row.style.display="none";


}


});


});



/* ===============================
   PAGE LOAD MESSAGE
================================ */


window.onload=function(){


console.log(
"Data Visualization Dashboard Loaded Successfully!"
);


};