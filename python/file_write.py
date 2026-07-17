try :
    text = '\ndaijobu I am fine'
    with open('/Users/mahabubasharmin/Documents/mim.txt','a') as file :
        file.write(text)
except Exception as e :
 print(e)