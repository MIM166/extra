# *args = parameeter that will pack all arguement into a tuple
#         useful so that a function can accept a varying amount of arguement 
#         and if we want to update the value of argument as they are tuple they cant be change so we need to typecast this into another list or anything



def multiplier (*numbers) :
    ans = 1
    numbers = list(numbers)
    numbers[0]=0
    for i in numbers :
       ans = ans*i
    return ans
print(multiplier(1,2,3,4,5))