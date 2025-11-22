function swipe(){
    var para1 = document.getElementById('para1');
    var para2 = document.getElementById('para2');

    if(para1.innerText == "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Consequuntur a quia deleniti in dolor, expedita impedit quae quos reprehenderit! Autem nesciunt beatae dolor assumenda ipsa pariatur numquam vero aliquam ea. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Consequuntur a quia deleniti in dolor, expedita impedit quae quos reprehenderit! Autem nesciunt beatae dolor assumenda ipsa pariatur numquam vero aliquam ea.") {
       var temp = para1.innerText;
        para1.innerText = para2.innerText;
        para2.innerText = temp;
        
    }
    else {
        var temp = para2.innerText;
        para2.innerText = para1.innerText;
        para1.innerText = temp;
    }

}