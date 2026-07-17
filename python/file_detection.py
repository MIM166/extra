import os 
path ='//Users//mahabubasharmin//Documents//coding'
if os.path.exists :
    print('this path exist')
    if os.path.isfile(path) :
        print ('this is a file')
    if os.path.isdir(path) :
        print('this is a folder')
else :
    print('this path does not exist')