questions = ['What is the capital of France?',
             'What is the chemical symbol for gold?',
             'Who wrote the play "Romeo and Juliet"?',
             'What is the largest planet in our Solar System?',
             'In which year did the Titanic sink?']    


options = [{'Paris','Dhaka','London','Carlifornia'},
           {'Ag','Au','Al','Go','Cu'},
           {'Rabindronath','Shakespear','Bathoon','Benton'},
           {'Sun','Earth','Mars','Jupiter'},
           {'1900','1910','1912','1920'}]
answer = ['Paris','Au','Shakespear','Jupiter','1912']
your_answer= []
number = 0 

def quiz_game () :
    question_no = 0
    option_no = 0
    ans = {}
    global number
    
    for i in questions :
        print('-----------------------------------------------')
        print(i)
        option_no = 0
        for j in options[question_no] :
            option = chr(97+option_no).upper()
            print(option + "." + j)
            ans.update({option : j})
            option_no = option_no + 1
        choice = input('And your ans is ( A / B / C / D)?: ').upper()
        your_answer.append(ans.get(choice))
        number=number+check_ans(ans.get(choice),question_no)
        question_no=question_no+1
    result()

def check_ans (choice,question_no):
  if answer[question_no] == choice :
      print('Correct!!!!!')
      return 1
  else :
      print('Wrong')
      return 0
def result () :
    print('Correct answer was',end = ' ')
    print(answer)
    print ('Your answer was',end = ' ')
    print(your_answer)
    print('Your Total mark is '+str(float(number/len(questions)*100))+'%')

quiz_game()