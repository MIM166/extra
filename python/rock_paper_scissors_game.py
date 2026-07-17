import random 

time = True
while time :
    choices = ['rock' , 'paper' , 'scissor']
    computer = random.choice(choices)

    player = None

    while player not in choices:
       
        player = input('Rock, Paper, Scissors? (type "stop" to end the game): ').lower()
        if player == 'stop':
            break

    if player == 'stop' :
        break
    if player == computer :
        print('Computer : ',computer)
        print('Player : ' , player )
        print('TIE!!!!!!')
    
    elif computer == 'rock' :
        if player == 'paper' :
          print('Computer : ',computer)
          print('Player : ' , player )
          print('Player won!!!!!!!!!!!!!!!')
        else :
          print('Computer : ',computer)
          print('Player : ' , player )
          print('Computer won!!!!!!!!!!!!!!!')     
    elif computer == 'paper' :
        if player == 'scissor' :
          print('Computer : ',computer)
          print('Player : ' , player )
          print('Player won!!!!!!!!!!!!!!!')
        else :
          print('Computer : ',computer)
          print('Player : ' , player )
          print('Computer won!!!!!!!!!!!!!!!')
    elif computer == 'scissor' :
        if player == 'rock' :
          print('Computer : ',computer)
          print('Player : ' , player )
          print('Player won!!!!!!!!!!!!!!!')
        else :
          print('Computer : ',computer)
          print('Player : ' , player )
          print('Computer won!!!!!!!!!!!!!!!')
         