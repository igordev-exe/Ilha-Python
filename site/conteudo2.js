(() => {
const r = String.raw;
window.MUNDOS = window.MUNDOS || [];
window.MUNDOS.push(
/* ================= MUNDO 4 ================= */
{ id: 'm4', nome: 'Textos', curto: 'Textos',
  desc: 'Strings por dentro: posições, fatias, métodos úteis e como percorrer letra por letra.',
  licoes: [
  { id: 'm4l1', titulo: 'Índices e fatias', min: 9, passos: [
    { t: 'teoria', h: 'Cada letra tem um endereço', b: `<p>Uma string é uma sequência de caracteres numerados a partir do <b>zero</b>. Índices negativos contam do fim: <code>-1</code> é o último.</p><ul><li><code>s[0]</code>: primeiro caractere</li><li><code>len(s)</code>: tamanho</li><li><code>s[a:b]</code>: fatia do índice a até b - 1</li><li><code>s[:3]</code>, <code>s[3:]</code>: do começo / até o fim</li><li><code>s[::-1]</code>: de trás para frente</li></ul><p>Strings são <b>imutáveis</b>: não dá para trocar uma letra no lugar, só criar uma string nova.</p>`,
      code: r`s = "Brasília"
print(s[0], s[-1], len(s))
print(s[0:4])
print(s[4:])
print(s[::-1])` },
    { t: 'prever', code: r`p = "python"
print(p[1:4])`, o: ['yth', 'pyt', 'ytho', 'pyth'], a: 0, e: 'Índices 1, 2 e 3: y, t, h. O índice 4 não entra.' },
    { t: 'prever', code: r`p = "cerrado"
print(p[-3:], len(p))`, o: ['ado 7', 'rado 7', 'ado 6', 'odo 7'], a: 0 },
    { t: 'quiz', code: r`s = "gato"
s[0] = "p"`, q: 'O que acontece?', o: ['Erro: strings não podem ser alteradas no lugar', 's vira "pato"', 's vira "pgato"', 'Nada acontece'], a: 0, e: 'TypeError. Para "mudar", crie outra: s = "p" + s[1:].' },
    { t: 'desafio', h: 'Raio-X da palavra', q: `<p>Leia uma palavra e imprima a <b>primeira letra</b>, a <b>última letra</b> e o <b>tamanho</b>, separados por espaço. Ex.: para <code>python</code>, imprima <code>p n 6</code>.</p>`,
      start: r`p = input()
`, tests: [{ in: ['python'], out: 'p n 6' }, { in: ['a'], out: 'a a 1' }, { in: ['Cerrado'], out: 'C o 7', oculto: true }],
      dica: ['Primeira: p[0]. Última: p[-1]. Tamanho: len(p).'],
      sol: r`p = input()
print(p[0], p[-1], len(p))` }
  ]},
  { id: 'm4l2', titulo: 'Métodos de texto', min: 10, passos: [
    { t: 'teoria', h: 'Strings vêm com ferramentas', b: `<p>Métodos são funções que pertencem a um valor e se chamam com ponto: <code>texto.upper()</code>. Os mais usados:</p><ul><li><code>upper()</code>, <code>lower()</code>, <code>title()</code>: maiúsculas e minúsculas</li><li><code>strip()</code>: tira espaços das pontas</li><li><code>replace(a, b)</code>: troca trechos</li><li><code>split()</code>: quebra em lista de palavras; <code>"-".join(lista)</code> junta de volta</li><li><code>count(x)</code>, <code>find(x)</code>, <code>startswith(x)</code></li><li><code>c.isdigit()</code>, <code>c.isalpha()</code>, <code>c.isupper()</code>: perguntas sobre caracteres</li></ul><p>Eles devolvem uma string <b>nova</b>; a original não muda.</p>`,
      code: r`frase = "  Eu amo Python  "
limpa = frase.strip()
print(limpa.upper())
print(limpa.replace("amo", "estudo"))
palavras = limpa.split()
print(palavras, len(palavras))
print("-".join(palavras))
print("Python" in limpa, limpa.count("o"))
print("2026".isdigit(), "A".isupper())` },
    { t: 'prever', code: r`print("a,b,,c".split(","))`, o: ["['a', 'b', '', 'c']", "['a', 'b', 'c']", "['a,b,,c']", "['a', 'b', ',', 'c']"], a: 0, e: 'Entre as duas vírgulas seguidas existe um texto vazio, e o split mostra isso.' },
    { t: 'lacuna', q: 'Transforme "olá mundo" em "Olá Mundo".', code: r`s = "olá mundo"
print(s.___())`, ans: [['title']] },
    { t: 'desafio', h: 'Senha forte', q: `<p>Leia uma senha e imprima <code>forte</code> se ela tiver <b>pelo menos 8 caracteres</b>, <b>pelo menos um dígito</b> e <b>pelo menos uma letra maiúscula</b>. Senão, imprima <code>fraca</code>.</p>`,
      start: r`senha = input()
`, tests: [{ in: ['Python2026'], out: 'forte' }, { in: ['python2026'], out: 'fraca' }, { in: ['Py2'], out: 'fraca' }, { in: ['SENHAFORTE1'], out: 'forte', oculto: true }, { in: ['Abcdefgh'], out: 'fraca', oculto: true }],
      dica: ['Percorra a senha com for c in senha e use duas variáveis True/False: tem_digito e tem_maiuscula.', 'No final: if len(senha) >= 8 and tem_digito and tem_maiuscula.'],
      sol: r`senha = input()
tem_digito = False
tem_maiuscula = False
for c in senha:
    if c.isdigit():
        tem_digito = True
    if c.isupper():
        tem_maiuscula = True
if len(senha) >= 8 and tem_digito and tem_maiuscula:
    print("forte")
else:
    print("fraca")` }
  ]},
  { id: 'm4l3', titulo: 'Percorrendo textos', min: 10, passos: [
    { t: 'teoria', h: 'Letra por letra', b: `<p><code>for c in texto</code> visita cada caractere. Com isso você conta, filtra e constrói strings novas somando pedaços (<code>nova += c</code>). O operador <code>in</code> responde se um caractere está num conjunto de letras.</p>`,
      code: r`texto = "Universidade de Brasília"
vogais = 0
for c in texto.lower():
    if c in "aeiouáéíóúâêôãõ":
        vogais += 1
print("Vogais:", vogais)
sigla = ""
for palavra in texto.split():
    if len(palavra) > 2:
        sigla += palavra[0]
print("Sigla:", sigla)` },
    { t: 'prever', code: r`r = ""
for c in "abc":
    r = c + r
print(r)`, o: ['abc', 'cba', 'a b c', 'ccc'], a: 1, e: 'Cada letra nova entra na FRENTE do que já existia: a, depois ba, depois cba.' },
    { t: 'desafio', h: 'Contador de vogais', q: `<p>Leia uma frase e imprima quantas vogais (<code>a e i o u</code>, sem acento, maiúsculas ou minúsculas) ela tem.</p>`,
      start: r`frase = input()
`, tests: [{ in: ['Python'], out: '1' }, { in: ['Eu Amo UnB'], out: '5' }, { in: ['xyz'], out: '0', oculto: true }, { in: ['AEIOU aeiou'], out: '10', oculto: true }],
      dica: ['Use frase.lower() para não se preocupar com maiúsculas.', 'Para cada c, if c in "aeiou": conte.'],
      sol: r`frase = input()
total = 0
for c in frase.lower():
    if c in "aeiou":
        total += 1
print(total)` }
  ]},
  { id: 'm4b', titulo: 'Chefão: palíndromos e cifra de César', boss: true, min: 18, passos: [
    { t: 'desafio', h: 'Palíndromo', q: `<p>Leia uma frase e imprima <code>sim</code> se ela for um palíndromo (lida igual de trás para frente), ignorando espaços e maiúsculas; senão <code>não</code>. Ex.: "Ame a ema".</p>`,
      start: r`frase = input()
`, tests: [{ in: ['Ame a ema'], out: 'sim' }, { in: ['Socorram me subi no onibus em Marrocos'], out: 'sim' }, { in: ['Python'], out: 'não' }, { in: ['Arara'], out: 'sim', oculto: true }, { in: ['ab'], out: 'não', oculto: true }],
      dica: ['Limpe primeiro: tudo minúsculo e sem espaços. replace(" ", "") ajuda.', 'Compare a string limpa com ela mesma invertida: s[::-1].'],
      sol: r`frase = input()
limpa = frase.lower().replace(" ", "")
print("sim" if limpa == limpa[::-1] else "não")` },
    { t: 'desafio', h: 'Cifra de César', q: `<p>Júlio César trocava cada letra pela que fica k posições adiante no alfabeto. Leia um texto (só letras minúsculas sem acento e espaços) e um inteiro <code>k</code>. Imprima o texto cifrado. Depois do <code>z</code>, volta para o <code>a</code>; espaços continuam espaços.</p><p>Ferramentas: <code>ord("a")</code> dá 97 (o código da letra) e <code>chr(97)</code> dá "a".</p>`,
      start: r`texto = input()
k = int(input())
`, tests: [{ in: ['abc xyz', '3'], out: 'def abc' }, { in: ['unb', '1'], out: 'voc' }, { in: ['python', '13'], out: 'clguba', oculto: true }, { in: ['zz', '27'], out: 'aa', oculto: true }],
      dica: ['Para cada letra: posição = ord(c) - ord("a") dá 0 a 25.', 'Nova posição = (posição + k) % 26, e a letra nova é chr(nova + ord("a")).'],
      sol: r`texto = input()
k = int(input())
saida = ""
for c in texto:
    if c == " ":
        saida += " "
    else:
        pos = (ord(c) - ord("a") + k) % 26
        saida += chr(pos + ord("a"))
print(saida)` }
  ]}
  ],
  videos: [{"t":"Curso em Vídeo · Mundo 1, aula 9 (Manipulando texto)","d":"Fatias, métodos e análise de strings.","u":"https://www.youtube.com/playlist?list=PLHz_AreHm4dlKP6QQCekuIPky1CiwmdI6"},{"t":"Pense em Python (livro grátis em português)","d":"Capítulo 8: Strings.","u":"https://penseallen.github.io/PensePython2e/"}] },

/* ================= MUNDO 5 ================= */
{ id: 'm5', nome: 'Listas e tuplas', curto: 'Listas',
  desc: 'Guardar muitos valores juntos, percorrer, ordenar, e os truques de tuplas, enumerate e zip.',
  licoes: [
  { id: 'm5l1', titulo: 'Listas', min: 10, passos: [
    { t: 'teoria', h: 'Uma variável, vários valores', b: `<p>Listas guardam vários valores em ordem, entre colchetes. Diferente das strings, listas <b>podem mudar</b>.</p><ul><li><code>lista[i]</code>: acessa; <code>lista[i] = x</code>: troca</li><li><code>append(x)</code>: adiciona no fim; <code>insert(i, x)</code>: na posição i</li><li><code>pop()</code>: remove e devolve o último; <code>remove(x)</code>: remove o primeiro x</li><li><code>len</code>, <code>in</code> e fatias funcionam como em strings</li></ul>`,
      code: r`frutas = ["pequi", "cagaita", "baru"]
print(frutas[0], len(frutas))
frutas.append("mangaba")
frutas[1] = "buriti"
print(frutas)
ultima = frutas.pop()
print(ultima, frutas)
print("baru" in frutas)` },
    { t: 'prever', code: r`a = [1, 2, 3]
a.append(4)
a[0] = 9
print(a)`, o: ['[9, 2, 3, 4]', '[1, 2, 3, 4]', '[9, 1, 2, 3, 4]', '[9, 2, 3]'], a: 0 },
    { t: 'prever', code: r`a = [1, 2]
b = a
b.append(3)
print(a)`, o: ['[1, 2]', '[1, 2, 3]', '[3]', 'Erro'], a: 1, e: 'b = a não copia a lista: os dois nomes apontam para a MESMA lista. Para copiar, use a.copy() ou a[:].' },
    { t: 'desafio', h: 'Lista de compras', q: `<p>Leia itens, um por linha, até a pessoa digitar <code>fim</code>. Depois imprima quantos itens foram lidos e a lista, assim:</p><pre class="codigo">3 itens
['arroz', 'feijão', 'pequi']</pre>`,
      start: r`compras = []
`, tests: [{ in: ['arroz', 'feijão', 'pequi', 'fim'], out: "3 itens\n['arroz', 'feijão', 'pequi']" }, { in: ['fim'], out: '0 itens\n[]' }],
      dica: ['while True: leia o item; se for "fim", break; senão append.'],
      sol: r`compras = []
while True:
    item = input()
    if item == "fim":
        break
    compras.append(item)
print(len(compras), "itens")
print(compras)` }
  ]},
  { id: 'm5l2', titulo: 'Trabalhando com listas', min: 11, passos: [
    { t: 'teoria', h: 'Somar, achar, ordenar', b: `<ul><li><code>sum</code>, <code>min</code>, <code>max</code> funcionam direto em listas de números</li><li><code>sorted(lista)</code> devolve uma lista <b>nova</b> ordenada; <code>lista.sort()</code> ordena a própria lista e devolve <code>None</code></li><li><code>reverse=True</code> inverte a ordem</li><li>Para transformar <code>"3 1 2"</code> em números: <code>split()</code> e converter cada pedaço</li></ul>`,
      code: r`notas = [7.5, 9.0, 4.5, 8.0]
print(sum(notas) / len(notas))
print(min(notas), max(notas))
print(sorted(notas))
print(sorted(notas, reverse=True)[:2])
texto = "3 1 2"
numeros = []
for x in texto.split():
    numeros.append(int(x))
print(numeros)` },
    { t: 'quiz', q: 'Qual a diferença entre lista.sort() e sorted(lista)?', o: ['sort() muda a própria lista e devolve None; sorted() cria uma lista nova', 'São idênticas', 'sorted() muda a lista original', 'sort() só funciona com números'], a: 0, e: 'Erro clássico: x = lista.sort() deixa x valendo None.' },
    { t: 'parsons', q: 'Monte: encontrar o maior número da lista sem usar max().', lines: ['nums = [4, 9, 2, 7]', 'maior = nums[0]', 'for n in nums:', '    if n > maior:', '        maior = n', 'print(maior)'], d: ['maior = 0'], e: 'Começar com maior = nums[0] funciona até com listas de negativos; com 0 daria errado para [-5, -2].' },
    { t: 'desafio', h: 'Resumo de números', q: `<p>Leia uma linha com inteiros separados por espaço. Imprima na primeira linha a <b>soma</b>, o <b>maior</b> e o <b>menor</b> (separados por espaço). Na segunda, os números em ordem crescente separados por espaço.</p>`,
      start: r`linha = input()
`, tests: [{ in: ['5 3 9 1'], out: '18 9 1\n1 3 5 9' }, { in: ['7'], out: '7 7 7\n7' }, { in: ['-2 10 0'], out: '8 10 -2\n-2 0 10', oculto: true }],
      dica: ['Monte a lista de inteiros com um for sobre linha.split().', 'Para imprimir a lista ordenada sem colchetes: print(*sorted(nums)). O * "espalha" a lista nos argumentos do print.'],
      sol: r`linha = input()
nums = []
for x in linha.split():
    nums.append(int(x))
print(sum(nums), max(nums), min(nums))
print(*sorted(nums))` }
  ]},
  { id: 'm5l3', titulo: 'Tuplas, enumerate e zip', min: 11, passos: [
    { t: 'teoria', h: 'Pares, posições e listas lado a lado', b: `<ul><li><b>Tupla</b>: como lista, mas imutável, com parênteses: <code>(3, 4)</code></li><li><b>Desempacotar</b>: <code>x, y = ponto</code></li><li><code>enumerate(lista)</code>: dá a posição e o item juntos</li><li><code>zip(a, b)</code>: anda por duas listas ao mesmo tempo</li></ul>`,
      code: r`ponto = (3, 4)
x, y = ponto
print(x, y)
materias = ["Cálculo", "APC", "Física"]
for i, m in enumerate(materias, start=1):
    print(i, m)
notas = [8.5, 9.0, 6.0]
for m, n in zip(materias, notas):
    print(f"{m}: {n}")` },
    { t: 'prever', code: r`t = (1, 2, 3)
a, b, c = t
print(c, a)`, o: ['3 1', '1 3', '(1, 2, 3)', 'Erro'], a: 0 },
    { t: 'lacuna', q: 'Complete para imprimir a posição e o nome.', code: r`nomes = ["Ana", "Bia"]
for i, nome in ___(nomes):
    print(i, nome)`, ans: [['enumerate']] },
    { t: 'desafio', h: 'Boletim', q: `<p>Leia <code>N</code> e depois N linhas no formato <code>Matéria nota</code> (ex.: <code>APC 9.5</code>, matéria sem espaços). Para cada uma imprima <code>Matéria: nota status</code> (status <code>aprovado</code> se nota ≥ 5, senão <code>reprovado</code>; nota como float). No fim, <code>Melhor: Matéria</code> (a de maior nota; empate fica com a primeira).</p>`,
      start: r`n = int(input())
`, tests: [{ in: ['2', 'APC 9.5', 'Cálculo 4'], out: 'APC: 9.5 aprovado\nCálculo: 4.0 reprovado\nMelhor: APC' }, { in: ['3', 'Física 6', 'IAL 8', 'Cálculo 7.5'], out: 'Física: 6.0 aprovado\nIAL: 8.0 aprovado\nCálculo: 7.5 aprovado\nMelhor: IAL', oculto: true }],
      dica: ['materia, nota = input().split() separa os dois pedaços. Converta a nota com float().', 'Guarde a melhor nota e a melhor matéria em variáveis e atualize só quando nota > melhor_nota.'],
      sol: r`n = int(input())
melhor_nota = -1
melhor = ""
for i in range(n):
    materia, nota = input().split()
    nota = float(nota)
    status = "aprovado" if nota >= 5 else "reprovado"
    print(f"{materia}: {nota} {status}")
    if nota > melhor_nota:
        melhor_nota = nota
        melhor = materia
print("Melhor:", melhor)` }
  ]},
  { id: 'm5b', titulo: 'Chefão: estatísticas', boss: true, min: 18, passos: [
    { t: 'desafio', h: 'Média, mediana e amplitude', q: `<p>Leia números (podem ter decimais) separados por espaço e imprima, com 2 casas:</p><pre class="codigo">Média: 5.00
Mediana: 4.50
Amplitude: 9.00</pre><p>Mediana: ordene; se a quantidade for ímpar é o do meio, se for par é a média dos dois do meio. Amplitude: maior menos menor.</p>`,
      start: r`nums = [float(x) for x in input().split()]
`, tests: [{ in: ['1 4 5 10'], out: 'Média: 5.00\nMediana: 4.50\nAmplitude: 9.00' }, { in: ['3 1 2'], out: 'Média: 2.00\nMediana: 2.00\nAmplitude: 2.00' }, { in: ['7'], out: 'Média: 7.00\nMediana: 7.00\nAmplitude: 0.00', oculto: true }, { in: ['2.5 2.5 10 0'], out: 'Média: 3.75\nMediana: 2.50\nAmplitude: 10.00', oculto: true }],
      dica: ['s = sorted(nums); n = len(s); meio = n // 2.', 'Se n % 2 == 1, mediana = s[meio]; senão (s[meio - 1] + s[meio]) / 2.'],
      sol: r`nums = [float(x) for x in input().split()]
s = sorted(nums)
n = len(s)
meio = n // 2
if n % 2 == 1:
    mediana = s[meio]
else:
    mediana = (s[meio - 1] + s[meio]) / 2
print(f"Média: {sum(s) / n:.2f}")
print(f"Mediana: {mediana:.2f}")
print(f"Amplitude: {s[-1] - s[0]:.2f}")` },
    { t: 'desafio', h: 'Sem repetições', q: `<p>Leia palavras separadas por espaço e imprima-as <b>sem repetição</b>, na ordem em que apareceram pela primeira vez, separadas por espaço.</p>`,
      start: r`palavras = input().split()
`, tests: [{ in: ['a b a c b'], out: 'a b c' }, { in: ['pequi pequi pequi'], out: 'pequi' }, { in: ['x y z'], out: 'x y z', oculto: true }],
      dica: ['Monte uma lista nova e só faça append se a palavra ainda não estiver nela (not in).'],
      sol: r`palavras = input().split()
unicas = []
for p in palavras:
    if p not in unicas:
        unicas.append(p)
print(" ".join(unicas))` }
  ]}
  ],
  videos: [{"t":"Curso em Vídeo · Mundo 3, aulas 16 a 18","d":"Tuplas e listas, com exercícios.","u":"https://www.youtube.com/playlist?list=PLHz_AreHm4dksnH2jVTIVNviIMBVYyFnH"},{"t":"Python Fluente, 2ª ed. (grátis online)","d":"Para ir fundo depois: capítulo 2, sequências.","u":"https://pythonfluente.com/2/"}] },

/* ================= MUNDO 6 ================= */
{ id: 'm6', nome: 'Dicionários e conjuntos', curto: 'Dicionários',
  desc: 'Chave e valor: a estrutura que está por trás de JSON, APIs e bancos de dados. E conjuntos para o que não pode repetir.',
  licoes: [
  { id: 'm6l1', titulo: 'Dicionários', min: 10, passos: [
    { t: 'teoria', h: 'Procurar pelo nome, não pela posição', b: `<p>Um dicionário liga <b>chaves</b> a <b>valores</b>, entre chaves: <code>{"nome": "Ana"}</code>. Você acessa pela chave, como num dicionário de verdade.</p><ul><li><code>d[chave]</code>: lê (erro se não existir); <code>d.get(chave, padrão)</code>: lê com segurança</li><li><code>d[chave] = valor</code>: cria ou altera</li><li><code>del d[chave]</code>: remove; <code>chave in d</code>: existe?</li></ul>`,
      code: r`aluno = {"nome": "Ana", "curso": "Computação", "semestre": 2}
print(aluno["nome"])
aluno["semestre"] = 3
aluno["campus"] = "Darcy Ribeiro"
print(aluno)
print(aluno.get("email", "sem email"))
print("curso" in aluno, len(aluno))` },
    { t: 'prever', code: r`d = {"a": 1, "b": 2}
d["a"] += 10
print(d["a"], d.get("c", 0))`, o: ['11 0', '11 None', '1 0', 'Erro'], a: 0 },
    { t: 'quiz', code: r`precos = {"pão": 1.5}
print(precos["leite"])`, q: 'O que acontece?', o: ['KeyError: a chave não existe', 'Imprime None', 'Imprime 0', 'Cria a chave leite'], a: 0, e: 'Use precos.get("leite") se a chave puder não existir.' },
    { t: 'desafio', h: 'Agenda', q: `<p>Leia <code>N</code>, depois N contatos (cada um em duas linhas: nome e telefone) e por fim um nome para buscar. Imprima o telefone, ou <code>não encontrado</code>.</p>`,
      start: r`agenda = {}
n = int(input())
`, tests: [{ in: ['2', 'Ana', '9999-0001', 'Bia', '9999-0002', 'Bia'], out: '9999-0002' }, { in: ['1', 'Ana', '123', 'Caio'], out: 'não encontrado' }],
      dica: ['No laço: nome = input(); agenda[nome] = input().', 'Para buscar: agenda.get(busca, "não encontrado").'],
      sol: r`agenda = {}
n = int(input())
for i in range(n):
    nome = input()
    agenda[nome] = input()
busca = input()
print(agenda.get(busca, "não encontrado"))` }
  ]},
  { id: 'm6l2', titulo: 'Percorrendo e contando', min: 11, passos: [
    { t: 'teoria', h: 'O contador universal', b: `<p>Para contar ocorrências: <code>cont[x] = cont.get(x, 0) + 1</code>. Para percorrer: <code>for chave, valor in d.items()</code>. Também existem <code>d.keys()</code> e <code>d.values()</code>. Dicionários lembram a ordem em que as chaves entraram.</p>`,
      code: r`texto = "o pequi e o baru e o buriti"
contagem = {}
for palavra in texto.split():
    contagem[palavra] = contagem.get(palavra, 0) + 1
print(contagem)
for palavra, n in contagem.items():
    if n > 1:
        print(palavra, "aparece", n, "vezes")` },
    { t: 'prever', code: r`d = {"x": 3, "y": 1}
for k in d:
    print(k, end="")`, o: ['xy', '31', 'x3y1', 'yx'], a: 0, e: 'Percorrer um dicionário direto passa pelas CHAVES, na ordem em que entraram.' },
    { t: 'parsons', q: 'Conte quantas vezes cada letra aparece em "banana".', lines: ['cont = {}', 'for letra in "banana":', '    cont[letra] = cont.get(letra, 0) + 1', 'print(cont)'], d: ['    cont[letra] = 1'] },
    { t: 'desafio', h: 'Apuração', q: `<p>Leia votos (nomes), um por linha, até <code>fim</code>. Imprima cada candidato em <b>ordem alfabética</b> no formato <code>Nome: N</code> e, por fim, <code>Vencedor: Nome</code> (mais votado; em empate, o primeiro em ordem alfabética).</p>`,
      start: r`votos = {}
`, tests: [{ in: ['Ana', 'Bia', 'Ana', 'Caio', 'fim'], out: 'Ana: 2\nBia: 1\nCaio: 1\nVencedor: Ana' }, { in: ['Zé', 'Bia', 'Zé', 'Bia', 'fim'], out: 'Bia: 2\nZé: 2\nVencedor: Bia' }],
      dica: ['Conte com votos[nome] = votos.get(nome, 0) + 1.', 'Percorra sorted(votos) e guarde o vencedor só quando votos[nome] > maior (com > estrito, o primeiro alfabético vence empates).'],
      sol: r`votos = {}
while True:
    nome = input()
    if nome == "fim":
        break
    votos[nome] = votos.get(nome, 0) + 1
vencedor, maior = "", 0
for nome in sorted(votos):
    print(f"{nome}: {votos[nome]}")
    if votos[nome] > maior:
        vencedor, maior = nome, votos[nome]
print("Vencedor:", vencedor)` }
  ]},
  { id: 'm6l3', titulo: 'Conjuntos', min: 9, passos: [
    { t: 'teoria', h: 'Sem repetição, sem ordem', b: `<p>Um <b>set</b> guarda valores únicos e responde <code>x in conjunto</code> quase instantaneamente. Operações de conjunto da matemática:</p><ul><li><code>a &amp; b</code>: interseção (nos dois)</li><li><code>a | b</code>: união</li><li><code>a - b</code>: só em a</li></ul><p>Sets não têm ordem: use <code>sorted()</code> quando precisar mostrar.</p>`,
      code: r`a = {"Python", "SQL", "Git"}
b = {"Python", "Excel"}
print(a & b)
print(sorted(a | b))
print(sorted(a - b))
print(len(set([1, 1, 2, 3, 3])))` },
    { t: 'prever', code: r`print(len({1, 2, 2, 3, 3, 3}))`, o: ['3', '6', '1', 'Erro'], a: 0 },
    { t: 'quiz', q: 'Para guardar CPFs já cadastrados e checar rápido se um CPF já existe, a melhor escolha é:', o: ['set', 'list', 'tuple', 'str'], a: 0, e: 'Em lista o Python olha item por item; em set a busca é praticamente imediata, mesmo com milhões de itens.' },
    { t: 'desafio', h: 'Matérias em comum', q: `<p>Leia duas linhas, cada uma com matérias separadas por espaço (as suas e as de um amigo). Imprima as matérias em comum em ordem alfabética, separadas por espaço, ou <code>nenhuma</code>.</p>`,
      start: r`minhas = set(input().split())
`, tests: [{ in: ['APC Cálculo Física', 'Física APC IAL'], out: 'APC Física' }, { in: ['APC', 'Cálculo'], out: 'nenhuma' }],
      dica: ['comuns = minhas & dele.', 'if comuns: print(" ".join(sorted(comuns))) else: print("nenhuma")'],
      sol: r`minhas = set(input().split())
dele = set(input().split())
comuns = minhas & dele
if comuns:
    print(" ".join(sorted(comuns)))
else:
    print("nenhuma")` }
  ]},
  { id: 'm6b', titulo: 'Chefão: contador de palavras', boss: true, min: 18, passos: [
    { t: 'teoria', h: 'Ordenando por mais de um critério', b: `<p>O <code>sorted</code> aceita <code>key=</code>: uma função que diz <b>pelo quê</b> ordenar. Com <code>lambda</code> você escreve essa função numa linha. Para ordenar pares (palavra, contagem) do maior para o menor e, no empate, em ordem alfabética:</p>`,
      code: r`cont = {"pequi": 2, "o": 4, "e": 2, "baru": 1}
pares = sorted(cont.items(), key=lambda par: (-par[1], par[0]))
print(pares)` },
    { t: 'desafio', h: 'As 3 palavras mais frequentes', q: `<p>Leia um texto em uma linha. Ignore maiúsculas e remova a pontuação <code>. , ! ?</code>. Imprima as <b>3 palavras mais frequentes</b> no formato <code>palavra: N</code>, da mais para a menos frequente; empates em ordem alfabética. Se houver menos de 3 palavras diferentes, imprima todas.</p>`,
      start: r`texto = input().lower()
`, tests: [{ in: ['O pequi, o baru e o pequi! E o buriti?'], out: 'o: 4\ne: 2\npequi: 2' }, { in: ['Python python PYTHON'], out: 'python: 3' }, { in: ['a b c d a b a'], out: 'a: 3\nb: 2\nc: 1', oculto: true }],
      dica: ['Remova a pontuação com um for: for p in ".,!?": texto = texto.replace(p, "").', 'Conte num dicionário, ordene com a key do exemplo e percorra os 3 primeiros com [:3].'],
      sol: r`texto = input().lower()
for p in ".,!?":
    texto = texto.replace(p, "")
cont = {}
for palavra in texto.split():
    cont[palavra] = cont.get(palavra, 0) + 1
ordem = sorted(cont.items(), key=lambda par: (-par[1], par[0]))
for palavra, n in ordem[:3]:
    print(f"{palavra}: {n}")` }
  ]}
  ],
  videos: [{"t":"Curso em Vídeo · Mundo 3, aula 19 (Dicionários)","d":"Dicionários na prática.","u":"https://www.youtube.com/playlist?list=PLHz_AreHm4dksnH2jVTIVNviIMBVYyFnH"},{"t":"Pense em Python","d":"Capítulo 11: Dicionários.","u":"https://penseallen.github.io/PensePython2e/"}] },

/* ================= MUNDO 7 ================= */
{ id: 'm7', nome: 'Funções', curto: 'Funções',
  desc: 'Dar nome a pedaços de código, receber parâmetros, devolver resultados, passar funções como valores e recursão.',
  licoes: [
  { id: 'm7l1', titulo: 'def e return', min: 10, passos: [
    { t: 'teoria', h: 'Funções: receitas com nome', b: `<p>Com <code>def</code> você cria uma função: um bloco de código com nome, que recebe <b>parâmetros</b> e pode <b>devolver</b> um resultado com <code>return</code>. Isso evita repetição e deixa o programa legível.</p><p><b>print mostra; return entrega.</b> Uma função sem return devolve <code>None</code>. A partir daqui, os desafios testam suas funções chamando-as diretamente.</p>`,
      code: r`def saudacao(nome):
    return f"Olá, {nome}!"

def area_retangulo(base, altura):
    return base * altura

msg = saudacao("Bia")
print(msg)
print(area_retangulo(3, 4) + 1)` },
    { t: 'prever', code: r`def f(x):
    print(x * 2)

r = f(3)
print(r)`, o: ['6\n6', '6\nNone', '6', 'None'], a: 1, e: 'f imprime 6, mas não tem return, então devolve None, e r vale None.' },
    { t: 'lacuna', q: 'Complete para a função devolver o dobro.', code: r`def dobro(n):
    ___ n * 2

print(dobro(21))`, ans: [['return']] },
    { t: 'desafio', h: 'O maior de três', q: `<p>Escreva a função <code>maior(a, b, c)</code> que <b>retorna</b> o maior dos três números, <b>sem usar</b> <code>max()</code>.</p>`,
      start: r`def maior(a, b, c):
    pass  # troque pelo seu código
`, tests: [{ call: 'maior(1, 2, 3)', expect: '3' }, { call: 'maior(9, 2, 3)', expect: '9' }, { call: 'maior(-1, -5, -3)', expect: '-1' }, { call: 'maior(4, 4, 2)', expect: '4', oculto: true }], req: [{ nocall: 'max', msg: 'Sem usar max()' }],
      dica: ['Comece com m = a. Se b > m, m = b. Se c > m, m = c. Retorne m.'],
      sol: r`def maior(a, b, c):
    m = a
    if b > m:
        m = b
    if c > m:
        m = c
    return m` }
  ]},
  { id: 'm7l2', titulo: 'Parâmetros e escopo', min: 11, passos: [
    { t: 'teoria', h: 'Valores padrão, nomes e o que fica lá dentro', b: `<ul><li><b>Parâmetro padrão</b>: <code>def f(x, desconto=0.1)</code>, usado se ninguém passar outro</li><li><b>Argumento nomeado</b>: <code>f(100, desconto=0.25)</code></li><li><b>Retornar vários valores</b>: <code>return a, b</code> devolve uma tupla</li><li><b>Escopo</b>: variáveis criadas dentro da função são locais e somem quando ela termina</li></ul>`,
      code: r`def preco_final(preco, desconto=0.1):
    return preco * (1 - desconto)

print(preco_final(100))
print(preco_final(100, desconto=0.25))

def min_max(lista):
    return min(lista), max(lista)

menor, maior = min_max([4, 8, 1])
print(menor, maior)

x = 10
def muda():
    x = 99   # esta x é local
muda()
print(x)` },
    { t: 'prever', code: r`def g(a, b=2, c=3):
    return a + b * c

print(g(1), g(1, c=10))`, o: ['7 21', '9 21', '7 31', '7 13'], a: 0, e: 'g(1) = 1 + 2 × 3 = 7. g(1, c=10) = 1 + 2 × 10 = 21.' },
    { t: 'quiz', q: 'Uma variável criada dentro de uma função...', o: ['só existe dentro dela, enquanto ela roda', 'vira global automaticamente', 'apaga a variável de mesmo nome lá fora', 'precisa ser declarada com var'], a: 0 },
    { t: 'desafio', h: 'Soma e média', q: `<p>Escreva <code>estatisticas(nums)</code> que retorna uma tupla <code>(soma, media)</code>, com a média arredondada com <code>round(x, 2)</code>. Para lista vazia, retorne <code>(0, 0)</code>.</p>`,
      start: r`def estatisticas(nums):
    pass
`, tests: [{ call: 'estatisticas([1, 2, 3, 4])', expect: '(10, 2.5)' }, { call: 'estatisticas([5])', expect: '(5, 5.0)' }, { call: 'estatisticas([])', expect: '(0, 0)' }, { call: 'estatisticas([1, 2, 2])', expect: '(5, 1.67)', oculto: true }],
      dica: ['Trate o caso vazio primeiro: if not nums: return (0, 0).', 'return soma, round(soma / len(nums), 2)'],
      sol: r`def estatisticas(nums):
    if not nums:
        return (0, 0)
    soma = sum(nums)
    return soma, round(soma / len(nums), 2)` }
  ]},
  { id: 'm7l3', titulo: 'Funções são valores', min: 11, passos: [
    { t: 'teoria', h: 'lambda, key, map', b: `<p>Em Python, funções são valores como quaisquer outros: dá para guardar numa variável e passar para outra função. Uso diário: dizer ao <code>sorted</code>, <code>min</code> e <code>max</code> <b>pelo quê</b> comparar com <code>key=</code>. Uma <code>lambda</code> é uma função curtinha sem nome.</p>`,
      code: r`alunos = [("Ana", 8.5), ("Caio", 9.7), ("Bia", 7.0)]
por_nota = sorted(alunos, key=lambda a: a[1], reverse=True)
print(por_nota[0])
palavras = ["pequi", "ipê", "buriti"]
print(sorted(palavras, key=len))
quadrado = lambda x: x ** 2
print(list(map(quadrado, [1, 2, 3])))` },
    { t: 'prever', code: r`print(sorted(["bb", "a", "ccc"], key=len, reverse=True))`, o: ["['ccc', 'bb', 'a']", "['a', 'bb', 'ccc']", "['bb', 'a', 'ccc']", "[3, 2, 1]"], a: 0 },
    { t: 'desafio', h: 'Fila por idade', q: `<p>Escreva <code>ordenar_por_idade(pessoas)</code>, que recebe uma lista de tuplas <code>(nome, idade)</code> e retorna <b>só os nomes</b>, do mais novo para o mais velho. Em empate de idade, ordem alfabética.</p>`,
      start: r`def ordenar_por_idade(pessoas):
    pass
`, tests: [{ call: 'ordenar_por_idade([("Ana", 20), ("Bia", 18)])', expect: "['Bia', 'Ana']" }, { call: 'ordenar_por_idade([("Zé", 30), ("Al", 30), ("Lu", 5)])', expect: "['Lu', 'Al', 'Zé']" }, { call: 'ordenar_por_idade([])', expect: '[]', oculto: true }],
      dica: ['key=lambda p: (p[1], p[0]) ordena por idade e, no empate, por nome.', 'Depois monte a lista de nomes com um for (ou compreensão).'],
      sol: r`def ordenar_por_idade(pessoas):
    ordenadas = sorted(pessoas, key=lambda p: (p[1], p[0]))
    nomes = []
    for nome, idade in ordenadas:
        nomes.append(nome)
    return nomes` }
  ]},
  { id: 'm7l4', titulo: 'Recursão', min: 12, passos: [
    { t: 'teoria', h: 'Uma função que chama a si mesma', b: `<p>Recursão resolve um problema usando a solução de uma versão <b>menor</b> dele mesmo. Toda função recursiva precisa de um <b>caso base</b>, que responde direto e faz a recursão parar.</p>`,
      code: r`def fatorial(n):
    if n <= 1:          # caso base
        return 1
    return n * fatorial(n - 1)

print(fatorial(5))

def contagem(n):
    if n == 0:
        print("Fogo!")
        return
    print(n)
    contagem(n - 1)

contagem(3)` },
    { t: 'prever', code: r`def s(n):
    if n == 0:
        return 0
    return n + s(n - 1)

print(s(4))`, o: ['10', '4', '24', '0'], a: 0, e: 's(4) = 4 + 3 + 2 + 1 + 0 = 10.' },
    { t: 'quiz', q: 'O que acontece se uma função recursiva não tiver caso base?', o: ['RecursionError: ela se chama até estourar o limite', 'Retorna None', 'Para sozinha depois de 10 chamadas', 'Vira um laço for'], a: 0 },
    { t: 'desafio', h: 'Fibonacci', q: `<p>Escreva <code>fib(n)</code> recursiva: <code>fib(0) = 0</code>, <code>fib(1) = 1</code> e <code>fib(n) = fib(n - 1) + fib(n - 2)</code>.</p>`,
      start: r`def fib(n):
    pass
`, tests: [{ call: 'fib(0)', expect: '0' }, { call: 'fib(1)', expect: '1' }, { call: 'fib(10)', expect: '55' }, { call: 'fib(15)', expect: '610', oculto: true }],
      dica: ['Dois casos base: if n < 2: return n.'],
      sol: r`def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)` }
  ]},
  { id: 'm7b', titulo: 'Chefão: validador de CPF', boss: true, min: 20, passos: [
    { t: 'teoria', h: 'Como o CPF se valida', b: `<p>Os dois últimos dígitos do CPF são <b>verificadores</b>, calculados a partir dos outros:</p><ol><li>Multiplique os 9 primeiros dígitos por 10, 9, 8, ..., 2 e some.</li><li>Calcule <code>(soma * 10) % 11</code>. Se der 10, vira 0. Esse é o 1º verificador.</li><li>Repita com os 10 primeiros dígitos e pesos 11, 10, ..., 2. Esse é o 2º.</li></ol><p>CPFs com todos os dígitos iguais (111.111.111-11) passam na conta mas são inválidos. Use números fictícios de exemplo, nunca CPFs reais de pessoas.</p>` },
    { t: 'desafio', h: 'cpf_valido', q: `<p>Escreva <code>cpf_valido(cpf)</code> que retorna <code>True</code> ou <code>False</code>. Aceite com ou sem pontuação: <code>"529.982.247-25"</code> ou <code>"52998224725"</code>. Qualquer coisa que não tenha exatamente 11 dígitos é inválida.</p>`,
      start: r`def cpf_valido(cpf):
    pass
`, tests: [{ call: 'cpf_valido("529.982.247-25")', expect: 'True' }, { call: 'cpf_valido("52998224725")', expect: 'True' }, { call: 'cpf_valido("529.982.247-24")', expect: 'False' }, { call: 'cpf_valido("111.111.111-11")', expect: 'False' }, { call: 'cpf_valido("1234")', expect: 'False', oculto: true }, { call: 'cpf_valido("123.456.789-09")', expect: 'True', oculto: true }],
      dica: ['Fique só com os dígitos: d = [int(c) for c in cpf if c.isdigit()].', 'Escreva uma função auxiliar digito(nums, peso_inicial) que faz a soma ponderada e devolve o verificador.'],
      sol: r`def digito(nums, peso):
    soma = 0
    for n in nums:
        soma += n * peso
        peso -= 1
    resto = soma * 10 % 11
    return 0 if resto == 10 else resto

def cpf_valido(cpf):
    d = [int(c) for c in cpf if c.isdigit()]
    if len(d) != 11 or len(set(d)) == 1:
        return False
    return digito(d[:9], 10) == d[9] and digito(d[:10], 11) == d[10]` }
  ]}
  ],
  videos: [{"t":"Curso em Vídeo · Mundo 3, aulas 20 e 21 (Funções)","d":"Parâmetros, retorno, escopo e docstrings.","u":"https://www.youtube.com/playlist?list=PLHz_AreHm4dksnH2jVTIVNviIMBVYyFnH"},{"t":"Live de Python (Dunossauro) · Minissérie pythônica: Funções","d":"10 vídeos sobre argumentos, empacotamento e mais.","u":"https://www.youtube.com/playlist?list=PLOQgLBuj2-3LRIKxqcse1EL4hXhUFuHsR"}] }
);
})();
