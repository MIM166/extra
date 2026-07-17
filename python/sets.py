movies = {'life of pie','ye jawani hain dewani','tees mar khan','avatar'}
anime = {'haikyuu','demon slayer','gravyard of fireflies','avatar'}
movies.add('my name is khan')
movies.remove('my name is khan')
#movies.update(anime)
#entertainment = movies.difference(anime)
entertainment = anime.intersection(movies)

for x in entertainment :
    print(x)
#print(movies.difference)
