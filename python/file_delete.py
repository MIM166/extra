import os 
import shutil


path = '__pycache__'
try:
 #os.remove(path)  to remove file
 #os.rmdir(path)  to remove folder
 shutil.rmtree(path)
except FileNotFoundError as e :
 print(e)
except PermissionError as e :
 print(e)
except OSError as e :
 print(e)
else :
 print('your '+path+' was removed')