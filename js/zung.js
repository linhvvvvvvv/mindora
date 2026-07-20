const ZUNG = {

name:"ZUNG",
 maxScore:80,

type:"zung",

questions:[
{
question:
"Tôi cảm thấy nóng nảy và lo âu hơn thường lệ.",

options:[
"Không có",
"Đôi khi",
"Thường xuyên",
"Luôn luôn"
],

score:[1,2,3,4]

},



{
question:
"Tôi cảm thấy sợ vô cớ.",

options:[
"Không có",
"Đôi khi",
"Thường xuyên",
"Luôn luôn"
],

score:[1,2,3,4]

},



{
question:
"Tôi dễ bối rối và cảm thấy hoảng sợ.",

options:[
"Không có",
"Đôi khi",
"Thường xuyên",
"Luôn luôn"
],

score:[1,2,3,4]

},



{
question:
"Tôi cảm thấy như mình bị ngã và vỡ ra từng mảnh.",

options:[
"Không có",
"Đôi khi",
"Thường xuyên",
"Luôn luôn"
],

score:[1,2,3,4]

},



{
question:
"Tôi cảm thấy mọi thứ đều tốt và không có suy nghĩ tiêu cực.",

options:[
"Luôn luôn",
"Thường xuyên",
"Đôi khi",
"Không có"
],

score:[4,3,2,1]

},



{
question:
"Tay và chân tôi lắc lư, run lên.",

options:[
"Không có",
"Đôi khi",
"Thường xuyên",
"Luôn luôn"
],

score:[1,2,3,4]

},



{
question:
"Tôi khó chịu vì đau đầu, đau cổ, đau lưng.",

options:[
"Không có",
"Đôi khi",
"Thường xuyên",
"Luôn luôn"
],

score:[1,2,3,4]

},



{
question:
"Tôi cảm thấy yếu và dễ mệt mỏi.",

options:[
"Không có",
"Đôi khi",
"Thường xuyên",
"Luôn luôn"
],

score:[1,2,3,4]

},



{
question:
"Tôi cảm thấy bình tĩnh và có thể ngồi yên dễ dàng.",

options:[
"Luôn luôn",
"Thường xuyên",
"Đôi khi",
"Không có"
],

score:[4,3,2,1]

},



{
question:
"Tôi cảm thấy tim mình đập nhanh.",

options:[
"Không có",
"Đôi khi",
"Thường xuyên",
"Luôn luôn"
],

score:[1,2,3,4]

},



{
question:
"Tôi khó chịu vì hoa mắt, chóng mặt.",

options:[
"Không có",
"Đôi khi",
"Thường xuyên",
"Luôn luôn"
],

score:[1,2,3,4]

},



{
question:
"Tôi bị ngất hoặc cảm thấy gần như thế.",

options:[
"Không có",
"Đôi khi",
"Thường xuyên",
"Luôn luôn"
],

score:[1,2,3,4]

},



{
question:
"Tôi có thể thở ra, hít vào một cách dễ dàng.",

options:[
"Luôn luôn",
"Thường xuyên",
"Đôi khi",
"Không có"
],

score:[4,3,2,1]

},



{
question:
"Tôi cảm thấy tê buốt như có kiến bò ở tay chân.",

options:[
"Không có",
"Đôi khi",
"Thường xuyên",
"Luôn luôn"
],

score:[1,2,3,4]

},



{
question:
"Tôi khó chịu vì đau dạ dày hoặc đầy bụng.",

options:[
"Không có",
"Đôi khi",
"Thường xuyên",
"Luôn luôn"
],

score:[1,2,3,4]

},



{
question:
"Tôi luôn cần phải đi tiểu.",

options:[
"Không có",
"Đôi khi",
"Thường xuyên",
"Luôn luôn"
],

score:[1,2,3,4]

},



{
question:
"Bàn tay tôi thường khô và ấm.",

options:[
"Luôn luôn",
"Thường xuyên",
"Đôi khi",
"Không có"
],

score:[4,3,2,1]

},



{
question:
"Mặt tôi thường nóng và đỏ.",

options:[
"Không có",
"Đôi khi",
"Thường xuyên",
"Luôn luôn"
],

score:[1,2,3,4]

},



{
question:
"Tôi ngủ dễ dàng và luôn có giấc ngủ tốt.",

options:[
"Luôn luôn",
"Thường xuyên",
"Đôi khi",
"Không có"
],

score:[4,3,2,1]

},



{
question:
"Tôi thường có ác mộng.",

options:[
"Không có",
"Đôi khi",
"Thường xuyên",
"Luôn luôn"
],

score:[1,2,3,4]

}


],



calculate:function(answerArray){


let total=0;


answerArray.forEach((a,index)=>{


total += this.questions[index].score[a];


});


return total;


}


};