mc = {'demon slayer' : 'tanijiro',
      'haikyuu' : 'hinata',
      'attack on titan' : 'eren',
      'monster' : 'dr.tenma'}
mc.update({'jujutsu kaisen' : 'yuji'})
mc.update({'attack on titan':'levi'})
mc.pop('haikyuu')
mc.clear()
#print(mc.get('jujutsu kaisen'))
#print(mc.get('attack on titan'))
#print(mc['monster'])
# print(mc.keys())
# print(mc.values())
for key,value in mc.items() :
    print(key , value )