def age(a) :
    if a == 10 :
        print(a)
    if a > 10 :
        print(a)
        age(a-1)
    if a < 10 :
        print(a)
        age(a+1)
    
age(12)