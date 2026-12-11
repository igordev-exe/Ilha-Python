// Passos "Caça ao bug": um por mundo, acrescentados no FIM de uma lição (assim as chaves licao:indice antigas continuam valendo).
// Cada passo é um desafio cujo código inicial tem exatamente um bug. Carregar depois de conteudo3.js e antes de app.js.
(() => {
const r = String.raw;
const BUGS = {
  m1l3: { h: 'A conta do mercado', q: `<p>O programa deveria mostrar <code>Total: 37.5</code>, mas quebra. Ache o erro e conserte.</p>`,
    start: r`preco = 12.5
quantidade = 3
total = preco * quantidad
print("Total:", total)`,
    tests: [{ out: 'Total: 37.5', desc: 'Mostra Total: 37.5' }],
    dica: ['Leia a mensagem de erro: qual nome o Python diz que não conhece?', 'Compare letra por letra o nome criado na linha 2 com o usado na linha 3.'],
    sol: r`preco = 12.5
quantidade = 3
total = preco * quantidade
print("Total:", total)` },
  m2l2: { h: 'Quem tirou 7 passa', q: `<p>A regra da escola: nota <b>7 ou mais</b> aprova. Mas quem tirou exatamente 7 está indo para a recuperação. Conserte.</p>`,
    start: r`nota = float(input("Nota: "))
if nota > 7:
    print("Aprovada")
else:
    print("Recuperação")`,
    tests: [{ in: ['7'], out: 'Aprovada', desc: 'Nota 7 aprova' }, { in: ['6.9'], out: 'Recuperação', desc: 'Nota 6.9 fica de recuperação' }, { in: ['10'], out: 'Aprovada', oculto: true }],
    dica: ['Rode com a entrada 7. O que o if compara?', '"7 ou mais" em Python se escreve com >=.'],
    sol: r`nota = float(input("Nota: "))
if nota >= 7:
    print("Aprovada")
else:
    print("Recuperação")` },
  m3l3: { h: 'Soma que esquece o último', q: `<p>O programa lê <code>n</code> e deveria somar <code>1 + 2 + ... + n</code>. Para 5 deveria dar 15, mas dá 10.</p>`,
    start: r`n = int(input())
soma = 0
for i in range(1, n):
    soma += i
print(soma)`,
    tests: [{ in: ['5'], out: '15', desc: 'n = 5 dá 15' }, { in: ['1'], out: '1', desc: 'n = 1 dá 1' }, { in: ['10'], out: '55', oculto: true }],
    dica: ['Use o Raio-X com n = 5 e veja qual é o último valor de i.', 'range(1, n) para ANTES de n. Para incluir n, o fim precisa ser n + 1.'],
    sol: r`n = int(input())
soma = 0
for i in range(1, n + 1):
    soma += i
print(soma)` },
  m4l2: { h: 'Espaços teimosos', q: `<p>O nome digitado vem com espaços sobrando, como <code>"  ana silva  "</code>. O programa deveria imprimir <code>Olá, Ana Silva!</code>, mas os espaços continuam lá.</p>`,
    start: r`nome = input()
nome.strip()
print("Olá, " + nome.title() + "!")`,
    tests: [{ in: ['  ana silva  '], out: 'Olá, Ana Silva!', desc: 'Tira os espaços das pontas' }, { in: ['bia'], out: 'Olá, Bia!', desc: 'Nome sem espaços' }],
    dica: ['Textos em Python não mudam (são imutáveis). O que strip() faz com o resultado?', 'strip() devolve um texto NOVO. Guarde-o: nome = nome.strip()'],
    sol: r`nome = input()
nome = nome.strip()
print("Olá, " + nome.title() + "!")` },
  m5l2: { h: 'A lista sumiu', q: `<p>O programa acrescenta a nota 7 e deveria imprimir <code>4 31</code> (quantidade e soma). Mas dá erro.</p>`,
    start: r`notas = [8, 6, 10]
notas = notas.append(7)
print(len(notas), sum(notas))`,
    tests: [{ out: '4 31', desc: 'Imprime 4 31' }],
    dica: ['Use o Raio-X: qual é o valor de notas depois da linha 2?', 'append() muda a lista e devolve None. Não guarde o resultado dele.'],
    sol: r`notas = [8, 6, 10]
notas.append(7)
print(len(notas), sum(notas))` },
  m6l2: { h: 'Contando letras', q: `<p>O programa deveria contar quantas vezes cada letra aparece. Para <code>banana</code>: <code>{'b': 1, 'a': 3, 'n': 2}</code>. Mas quebra na primeira letra.</p>`,
    start: r`texto = input()
contagem = {}
for letra in texto:
    contagem[letra] += 1
print(contagem)`,
    tests: [{ in: ['banana'], out: "{'b': 1, 'a': 3, 'n': 2}", desc: 'banana' }, { in: ['aa'], out: "{'a': 2}", desc: 'aa' }],
    dica: ['KeyError: a chave ainda não existe quando você tenta somar 1 a ela.', 'Use contagem.get(letra, 0) + 1, que vale 0 quando a letra é nova.'],
    sol: r`texto = input()
contagem = {}
for letra in texto:
    contagem[letra] = contagem.get(letra, 0) + 1
print(contagem)` },
  m7l1: { h: 'A média que vira None', q: `<p>A função <code>media(a, b)</code> deveria devolver a média dos dois números, mas o programa imprime <code>None</code>.</p>`,
    start: r`def media(a, b):
    resultado = (a + b) / 2

m = media(6, 8)
print(m)`,
    tests: [{ call: 'media(6, 8)', expect: '7.0' }, { call: 'media(5, 6)', expect: '5.5' }, { call: 'media(0, 0)', expect: '0.0', oculto: true }],
    dica: ['A função calcula o resultado, mas o que ela devolve?', 'Toda função sem return devolve None. Falta uma linha: return resultado'],
    sol: r`def media(a, b):
    resultado = (a + b) / 2
    return resultado

m = media(6, 8)
print(m)` },
  m8l1: { h: 'O except errado', q: `<p><code>para_int(texto)</code> deveria devolver o número, ou 0 quando o texto não é número. Mas <code>para_int("abc")</code> quebra.</p>`,
    start: r`def para_int(texto):
    try:
        return int(texto)
    except TypeError:
        return 0

print(para_int("42"), para_int("abc"))`,
    tests: [{ call: 'para_int("42")', expect: '42' }, { call: 'para_int("abc")', expect: '0' }, { call: 'para_int("")', expect: '0', oculto: true }],
    dica: ['Rode e leia o nome do erro que aparece. É o mesmo que o except espera?', 'int("abc") lança ValueError, não TypeError.'],
    sol: r`def para_int(texto):
    try:
        return int(texto)
    except ValueError:
        return 0

print(para_int("42"), para_int("abc"))` },
  m9l1: { h: 'O saldo perdido', q: `<p>A conta começa com 100, recebe 50 e deveria mostrar <code>150</code>. Mas dá <code>AttributeError</code>.</p>`,
    start: r`class Conta:
    def __init__(self, saldo):
        saldo = saldo

    def depositar(self, valor):
        self.saldo += valor

c = Conta(100)
c.depositar(50)
print(c.saldo)`,
    tests: [{ out: '150', desc: 'Imprime 150' }, { check: 'x = Conta(10)\nx.depositar(5)\nassert x.saldo == 15, "Conta(10) + 5 deveria ter saldo 15"', desc: 'Outra conta funciona também' }],
    dica: ['Dentro do __init__, saldo = saldo guarda onde? No objeto ou numa variável local?', 'Para guardar no objeto use self.: self.saldo = saldo'],
    sol: r`class Conta:
    def __init__(self, saldo):
        self.saldo = saldo

    def depositar(self, valor):
        self.saldo += valor

c = Conta(100)
c.depositar(50)
print(c.saldo)` },
  m10l1: { h: 'Pares que são ímpares', q: `<p><code>pares(numeros)</code> deveria devolver só os números pares, na mesma ordem. Para <code>[3, 8, 5, 12, 7]</code>: <code>[8, 12]</code>.</p>`,
    start: r`def pares(numeros):
    return [n for n in numeros if n % 2 == 1]

print(pares([3, 8, 5, 12, 7]))`,
    tests: [{ call: 'pares([3, 8, 5, 12, 7])', expect: '[8, 12]' }, { call: 'pares([1, 3])', expect: '[]' }, { call: 'pares([0, -2, 5])', expect: '[0, -2]', oculto: true }],
    req: [{ node: 'ListComp', msg: 'Continue usando uma compreensão de lista' }],
    dica: ['O que n % 2 vale para um número par?', 'Par é quando o resto da divisão por 2 é 0: n % 2 == 0.'],
    sol: r`def pares(numeros):
    return [n for n in numeros if n % 2 == 0]

print(pares([3, 8, 5, 12, 7]))` },
  m11l2: { h: 'A consulta que não aceita o 7', q: `<p>O programa deveria listar quem tirou 7 ou mais, em ordem alfabética: <code>[('Ana',), ('Caio',)]</code>. Mas o <code>execute</code> reclama do parâmetro.</p>`,
    start: r`import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE alunos (nome TEXT, nota REAL)")
con.executemany("INSERT INTO alunos VALUES (?, ?)", [("Ana", 9.0), ("Bia", 6.5), ("Caio", 7.5)])
nomes = con.execute("SELECT nome FROM alunos WHERE nota >= ? ORDER BY nome", 7).fetchall()
print(nomes)`,
    tests: [{ out: "[('Ana',), ('Caio',)]", desc: "Imprime [('Ana',), ('Caio',)]" }],
    dica: ['Os valores dos ? sempre vão numa sequência (tupla ou lista), mesmo que seja um só.', 'Uma tupla de um item precisa da vírgula: (7,)'],
    sol: r`import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE alunos (nome TEXT, nota REAL)")
con.executemany("INSERT INTO alunos VALUES (?, ?)", [("Ana", 9.0), ("Bia", 6.5), ("Caio", 7.5)])
nomes = con.execute("SELECT nome FROM alunos WHERE nota >= ? ORDER BY nome", (7,)).fetchall()
print(nomes)` },
  m12l1: { h: 'O bug está no teste', q: `<p>Desta vez a função <code>media</code> está <b>certa</b>: quem está errado é um dos testes. Conserte o teste (sem apagá-lo) para o programa imprimir <code>tudo certo</code>.</p>`,
    start: r`def media(notas):
    return sum(notas) / len(notas)

def testar_media():
    assert media([8, 6]) == 7
    assert media([2, 3]) == 2
    assert media([10]) == 10

testar_media()
print("tudo certo")`,
    tests: [{ out: 'tudo certo', desc: 'Os testes passam' }, { check: 'def media(notas):\n    return sum(notas) // len(notas)\ntry:\n    testar_media()\nexcept AssertionError:\n    pass\nelse:\n    raise AssertionError("o teste consertado precisa continuar pegando uma media que arredonda para baixo (//)")', desc: 'O teste continua útil (pega a divisão inteira)' }],
    dica: ['Calcule na mão: qual é a média de 2 e 3?', 'Troque o valor esperado da linha errada para 2.5, sem apagar o assert.'],
    sol: r`def media(notas):
    return sum(notas) / len(notas)

def testar_media():
    assert media([8, 6]) == 7
    assert media([2, 3]) == 2.5
    assert media([10]) == 10

testar_media()
print("tudo certo")` }
};
const todas = (window.MUNDOS || []).flatMap(m => m.licoes);
Object.entries(BUGS).forEach(([id, p]) => { const l = todas.find(x => x.id === id); if (l) l.passos.push(Object.assign({ t: 'bug' }, p)); });
})();
