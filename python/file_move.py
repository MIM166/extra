import os

distination= "copy.txt"
source = '/Users/mahabubasharmin/Library/Mobile Documents/com~apple~CloudDocs/test.txt'
try :
  if os.path.exists(distination) :
   print('oo there is already a file there by this name')
  else :
    os.replace(source,distination)
    print('{} was moved'.format(source))

except FileNotFoundError as e :
  print(e)
  #same thing with folder