import random
x = random.randint(1,10)
y = random.random()
rps = ['rock','paper','scissor']
z = random.choice(rps)
cards = ['1','2','3','4','5','6','7','8','9','j','k','q']
random.shuffle(cards)
print(cards)