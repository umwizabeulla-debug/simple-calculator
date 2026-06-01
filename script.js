 let screen = document.getElementById("screen");
        let buttons = document.querySelectorAll("button");

        buttons.forEach(function(button){

            button.addEventListener("click", function(){

                let value = button.textContent;

                if(value === "="){
                    try{
                    screen.value = eval(screen.value);
                }
                    catch{
                       screen.value="Error"; 
                    }
                }
                else if(value === "C"){
                    screen.value = "";
                }

                else{
                    screen.value += value;
                }

            });

        });
