try :
 lob = float(input('numerator ? : '))
 hor = float(input('denumerator ? : '))
 result = lob/hor 
except ZeroDivisionError as e :
 print(e)
except ValueError as e :
 print(e)
except Exception as e :
 print(e)
else :
 print(result)
finally :
 print('thank you')