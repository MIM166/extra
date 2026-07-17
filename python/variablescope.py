#legb (local enclosing,global built in)
int = 'global int'
def func() :
    int = 'local int'
    print(int)
func()
print(int)