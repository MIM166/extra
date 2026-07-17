# kwargs = shortcut of keyword arguement ..... treat like dictionaries ... mainly args form of pre assigned function calls


def name(**kwargs) :
    print("Hello! ",end=' ')
    for keys,values in kwargs.items() :
        print(values,end=' ')
name(first_name='Mahabuba', middle_name='sharmin', last_name = 'Mim')