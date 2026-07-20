const questions = [

{
question:
"Bạn thích khám phá những ý tưởng hoặc trải nghiệm mới.",

options:[
"Rất đúng",
"Khá đúng",
"Ít đúng",
"Không đúng"
],

type:"openness",
reverse:false
},


{
question:
"Bạn cảm thấy thoải mái hơn khi mọi việc diễn ra theo những cách quen thuộc thay vì thử điều mới.",

options:[
"Rất đúng",
"Khá đúng",
"Ít đúng",
"Không đúng"
],

type:"openness",
reverse:true
},



{
question:
"Bạn thường lập kế hoạch và hoàn thành công việc đúng thời hạn.",

options:[
"Rất đúng",
"Khá đúng",
"Ít đúng",
"Không đúng"
],

type:"conscientiousness",
reverse:false
},



{
question:
"Bạn thường để mọi việc đến sát hạn mới bắt đầu.",

options:[
"Rất đúng",
"Khá đúng",
"Ít đúng",
"Không đúng"
],

type:"conscientiousness",
reverse:true
},



{
question:
"Bạn cảm thấy có thêm năng lượng khi giao tiếp hoặc tham gia hoạt động cùng nhiều người.",

options:[
"Rất đúng",
"Khá đúng",
"Ít đúng",
"Không đúng"
],

type:"extraversion",
reverse:false
},



{
question:
"Bạn thường tránh các hoạt động xã hội nếu có thể.",

options:[
"Rất đúng",
"Khá đúng",
"Ít đúng",
"Không đúng"
],

type:"extraversion",
reverse:true
},



{
question:
"Bạn thường quan tâm đến cảm xúc của người khác trước khi hành động.",

options:[
"Rất đúng",
"Khá đúng",
"Ít đúng",
"Không đúng"
],

type:"agreeableness",
reverse:false
},



{
question:
"Khi có bất đồng, bạn thường muốn bảo vệ quan điểm của mình hơn là nhượng bộ.",

options:[
"Rất đúng",
"Khá đúng",
"Ít đúng",
"Không đúng"
],

type:"agreeableness",
reverse:true
},



{
question:
"Khi gặp áp lực, bạn vẫn giữ được bình tĩnh để tìm cách giải quyết.",

options:[
"Rất đúng",
"Khá đúng",
"Ít đúng",
"Không đúng"
],

type:"stability",
reverse:false
},



{
question:
"Những chuyện nhỏ cũng có thể khiến bạn lo lắng hoặc mất bình tĩnh trong thời gian dài.",

options:[
"Rất đúng",
"Khá đúng",
"Ít đúng",
"Không đúng"
],

type:"stability",
reverse:true
},

{
question:
"Gần đây bạn có nhận thấy tâm trạng của mình thường xuyên tiêu cực hơn so với trước đây không?",

options:[
"Không gặp",
"Có nhưng ít ảnh hưởng",
"Có và ảnh hưởng đáng kể",
"Ảnh hưởng nhiều đến cuộc sống"
],

type:"depression"
},


{
question:
"Bạn có cảm thấy bản thân giảm hứng thú hoặc ít muốn tham gia các hoạt động trước đây từng yêu thích không?",

options:[
"Không gặp",
"Có nhưng ít ảnh hưởng",
"Có và ảnh hưởng đáng kể",
"Ảnh hưởng nhiều đến cuộc sống"
],

type:"depression"
},


{
question:
"Bạn có nhận thấy năng lượng hoặc động lực thực hiện các công việc hằng ngày giảm đi không?",

options:[
"Không gặp",
"Có nhưng ít ảnh hưởng",
"Có và ảnh hưởng đáng kể",
"Ảnh hưởng nhiều đến cuộc sống"
],

type:"depression"
},



{
question:
"Gần đây bạn có thường xuyên cảm thấy lo lắng hoặc khó yên tâm về nhiều vấn đề không?",

options:[
"Không gặp",
"Có nhưng ít ảnh hưởng",
"Có và ảnh hưởng đáng kể",
"Ảnh hưởng nhiều đến cuộc sống"
],

type:"anxiety"
},



{
question:
"Bạn có gặp khó khăn trong việc kiểm soát những suy nghĩ lo lắng hoặc suy nghĩ tiêu cực không?",

options:[
"Không gặp",
"Có nhưng ít ảnh hưởng",
"Có và ảnh hưởng đáng kể",
"Ảnh hưởng nhiều đến cuộc sống"
],

type:"anxiety"
},



{
question:
"Bạn có cảm thấy cơ thể thường xuyên ở trạng thái căng thẳng, bồn chồn hoặc khó thư giãn không?",

options:[
"Không gặp",
"Có nhưng ít ảnh hưởng",
"Có và ảnh hưởng đáng kể",
"Ảnh hưởng nhiều đến cuộc sống"
],

type:"anxiety"
},



{
question:
"Bạn có cảm thấy những vấn đề hiện tại đang vượt quá khả năng đối phó của bản thân không?",

options:[
"Không gặp",
"Có nhưng ít ảnh hưởng",
"Có và ảnh hưởng đáng kể",
"Ảnh hưởng nhiều đến cuộc sống"
],

type:"stress"
},



{
question:
"Bạn có cảm thấy khó thư giãn hoặc khó phục hồi tinh thần sau những áp lực hằng ngày không?",

options:[
"Không gặp",
"Có nhưng ít ảnh hưởng",
"Có và ảnh hưởng đáng kể",
"Ảnh hưởng nhiều đến cuộc sống"
],

type:"stress"
},



{
question:
"Bạn có nhận thấy bản thân dễ trở nên căng thẳng, cáu gắt hoặc phản ứng mạnh hơn trước các vấn đề nhỏ không?",

options:[
"Không gặp",
"Có nhưng ít ảnh hưởng",
"Có và ảnh hưởng đáng kể",
"Ảnh hưởng nhiều đến cuộc sống"
],

type:"stress"
},



{
question:
"Gần đây bạn có nhận thấy sự thay đổi trong thói quen hoặc chất lượng giấc ngủ của mình không?",

options:[
"Không gặp",
"Có nhưng ít ảnh hưởng",
"Có và ảnh hưởng đáng kể",
"Ảnh hưởng nhiều đến cuộc sống"
],

type:"sleep"
},



{
question:
"Những thay đổi về giấc ngủ có ảnh hưởng đến năng lượng hoặc khả năng hoạt động ban ngày của bạn không?",

options:[
"Không gặp",
"Có nhưng ít ảnh hưởng",
"Có và ảnh hưởng đáng kể",
"Ảnh hưởng nhiều đến cuộc sống"
],

type:"sleep"
},



{
question:
"Gần đây bạn có từng xuất hiện suy nghĩ về việc làm tổn thương bản thân hoặc không muốn tiếp tục cuộc sống không?",

options:[
"Không gặp",
"Có nhưng ít ảnh hưởng",
"Có và ảnh hưởng đáng kể",
"Ảnh hưởng nhiều đến cuộc sống"
],

type:"safety"
}

];



let current = 0;

let answers = Array(questions.length).fill(null);


const questionText =
document.getElementById("questiontext");

const answerBtns =
document.querySelectorAll(".answer");

const currentNumber =
document.getElementById("cauhoihientai");

const totalNumber =
document.getElementById("tongsocau");

const selectedCount =
document.getElementById("socaudachon");

const nextBtn =
document.querySelector(".next");

const backBtn =
document.querySelector(".back");

const finishBtn =
document.querySelector(".finish");



totalNumber.innerHTML = questions.length;



function showQuestion(){


    questionText.innerHTML =
    questions[current].question;


    currentNumber.innerHTML =
    current + 1;



   answerBtns.forEach((btn,index)=>{


    btn.innerHTML =
    questions[current].options[index];


        btn.classList.remove("selected");


        if(answers[current] === index){

            btn.classList.add("selected");

        }


    });


    checkFinish();
}

answerBtns.forEach((btn,index)=>{


    btn.onclick=function(){


        answers[current] = index;


        updateCount();


        answerBtns.forEach(b =>
            b.classList.remove("selected")
        );


        btn.classList.add("selected");


        checkFinish();



        setTimeout(()=>{


            if(current < questions.length-1){

                current++;

                showQuestion();

            }


        },500);


    };


});

function updateCount(){


    selectedCount.innerHTML =
    answers.filter(
        x=>x!==null
    ).length;


}




nextBtn.onclick=function(){

    if(current < questions.length-1){

        current++;

        showQuestion();

    }

    checkFinish();

};



backBtn.onclick=function(){


    if(current>0){

        current--;

        showQuestion();

    }


};

function checkFinish(){

    let currentIsLast =
    current === questions.length - 1;


    let done =
    answers.every(x => x !== null);



    if(currentIsLast || done){

        nextBtn.style.display = "none";

        finishBtn.style.display = "block";

    }
    else{

        nextBtn.style.display = "block";

        finishBtn.style.display = "none";

    }

}


showQuestion();





function getPersonality(){

    let data={};

    questions.slice(0,10)
    .forEach((q,i)=>{

        let score = answers[i]+1;

        if(q.reverse){
            score = 5-score;
        }

        data[q.type] =
        (data[q.type]||0)+score;

    });

    return data;
}



function getScreening(){

    let data = {
        depression:0,
        anxiety:0,
        stress:0,
        sleep:0,
        safety:0
    };


    questions.slice(10).forEach((q,i)=>{

        let score = answers[i+10] + 1;

        data[q.type] += score;

    });


    console.log("SCREENING:",data);

    return data;

}



finishBtn.onclick = function(){

    let missing = answers.findIndex(x=>x===null);


    if(missing !== -1){

        alert("Bạn chưa hoàn thành hết câu hỏi!");

        current = missing;

        showQuestion();

        return;

    }



    let personality = getPersonality();

    let screening = getScreening();


    let recommend = chooseTest(screening);



    localStorage.setItem(
        "personalityData",
        JSON.stringify(personality)
    );


    localStorage.setItem(
        "screeningData",
        JSON.stringify(screening)
    );


    localStorage.setItem(
        "recommendedTests",
        JSON.stringify(recommend)
    );

    if(recommend === "result"){


        // không có dấu hiệu bất thường
        window.location.href =
        "ketquacuoi.html";


    }


    else{


        // có test cần làm
        window.location.href =
        "ketquasobo.html";


    }


};



function chooseTest(data){

    let tests=[];


    let D = data.depression || 0;
    let A = data.anxiety || 0;
    let S = data.stress || 0;

    let sleep = data.sleep || 0;

    if(
        D <= 3 &&
        A <= 3 &&
        S <= 3 &&
        sleep <=3
    ){

        return "result";

    }


    if(D >= A + 3){

        tests.push("beck");

    }


    else if(A >= D + 3){

        tests.push("zung");

    }


    else{


        if(D >=8 && A>=8){

            tests.push("beck");
            tests.push("zung");

        }

    }

    if(S > 6){

        tests.push("dass21");

    }

    if(sleep > 3){

        tests.push("psqi");

    }



    return tests;


}