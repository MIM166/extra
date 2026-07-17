temp = int ( input ("what is the tempareture of today outside ? : "))
if not( temp <= 0 or temp >= 30) :
    print("the weather is good today \n go outside ")
elif not(temp >= 0 and temp <= 30) :
    print("the weather is not good today \n don't go outside ")