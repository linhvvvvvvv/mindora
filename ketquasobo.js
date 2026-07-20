

const loading = document.getElementById("loading");
const result = document.getElementById("result");

const tenTest = document.getElementById("tentest");
const moTa = document.getElementById("mota");
let recommendedTests =
JSON.parse(
    localStorage.getItem("recommendedTests")
);

if(recommendedTests === "result"){


    setTimeout(()=>{

        window.location.href =
        "ketquacuoi.html";

    },3000);


}

else{


    if(!Array.isArray(recommendedTests)){

        recommendedTests=[];

    }


    console.log(
        "Danh sách test:",
        recommendedTests
    );



    setTimeout(()=>{


        if(loading)
        loading.style.display="none";


        if(result)
        result.style.display="flex";


        hienThiKetQua();


    },3000);


}




// ===============================
// HIỂN THỊ DANH SÁCH TEST
// ===============================


function hienThiKetQua(){


    let danhSach=[];



    recommendedTests.forEach(test=>{


        if(test==="beck")
            danhSach.push("BECK");


        if(test==="zung")
            danhSach.push("ZUNG");


        if(test==="dass21")
            danhSach.push("DASS-21");


        if(test==="psqi")
            danhSach.push("PSQI");


    });



    tenTest.innerHTML =
    danhSach.join("<br><br>");



    moTa.innerHTML =
    "Dựa trên khảo sát sơ bộ, Mindora đề xuất bạn thực hiện các bài đánh giá chuyên sâu để phân tích chính xác hơn.";

}





// ===============================
// BẮT ĐẦU TEST
// ===============================


function batdau(){


    console.log("CLICK BAT DAU");
    console.log("TEST:", recommendedTests);



    localStorage.setItem(
    "recommendedTests",
    JSON.stringify(recommendedTests)
);

localStorage.setItem(
    "currentTestIndex",
    "0"
);

localStorage.setItem(
    "currentTest",
    recommendedTests[0]
);
alert(
JSON.stringify(recommendedTests)
);
window.location.href =
"baikiemtradanhgia.html";
}