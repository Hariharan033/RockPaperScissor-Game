let score= JSON.parse(localStorage.getItem('score')) || {
    wins:0,
    losses:0,
    ties:0
          };

         updateScore();

         function game(play){

            const computer=comp();
            let result = '';
            if(play==='Scissors'){

              if(computer === 'Rock'){
                 result = 'You lose!';
                }
             else if(computer === 'Paper'){
                result = 'You win!';
               }
             else{
                    result = 'Tie';
                }
          }
                else if(play==='Paper'){
                    if(computer === 'Rock'){
                    result = 'You win!';
                    }
                    else if(computer === 'Paper'){
                        result = 'Tie';
                    }
                    else{
                        result = 'You lose!';
                    }
                }
                else if(play==='Rock'){
                    if(computer === 'Rock'){
                        result = 'Tie';
                    }
                    else if(computer === 'Paper'){
                        result = 'You lose!';
                    }
                    else{
                        result = 'You win!';
                    }  
                }
                if(result==='You win!'){
                        score.wins+=1;
                }else if(result==='You lose!'){
                        score.losses+=1;
                }else if(result==='Tie'){
                        score.ties+=1;
                 }

                 localStorage.setItem('score', JSON.stringify(score));

                updateScore();

                document.querySelector('.result').innerHTML=result;
                document.querySelector('.js-move').innerHTML=`You 
                <img src="images/${play}-emoji.png" class="icons">
                <img src="images/${computer}-emoji.png" class="icons">
                Computer`;
                }
            function updateScore(){
                document.querySelector('.js-score').innerHTML=
                `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
            }
            
            function comp(){
                const user=Math.random();
                let computer = '';
                if(user>=0 && user<1/3){
                    computer = 'Rock';
                }
                else if(user>=1/3 && user<2/3){
                    computer = 'Paper';
                }
                else{
                    computer = 'Scissors';
                }
                console.log(computer);

                return computer;
            }           