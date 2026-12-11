(() => {
const r = String.raw;
window.MUNDOS = window.MUNDOS || [];
window.MUNDOS.push(
/* ================= MUNDO 1 ================= */
{ id: 'm1', nome: 'Primeiros passos', curto: 'Primeiros passos',
  desc: 'Seu primeiro programa: mostrar coisas na tela, guardar valores em variáveis, fazer contas e conversar com quem usa o programa.',
  licoes: [
  { id: 'm1l1', titulo: 'Olá, mundo', min: 6, passos: [
    { t: 'teoria', h: 'Um programa é uma receita', b: `<p>Um programa é uma lista de instruções que o computador executa <b>de cima para baixo, uma linha por vez</b>. A instrução mais básica do Python é <code>print()</code>: ela mostra algo na tela.</p><ul><li>Textos (chamados <b>strings</b>) ficam entre aspas, simples ou duplas.</li><li>Números ficam sem aspas.</li><li>Linhas que começam com <code>#</code> são <b>comentários</b>: o Python ignora, servem para humanos.</li><li><code>print</code> com vários valores separados por vírgula coloca um espaço entre eles.</li></ul><p>Clique em <b>Rodar exemplo</b>: esse Python está rodando de verdade no seu navegador.</p>`,
      code: r`# Meu primeiro programa
print("Olá, mundo!")
print('Python é', 'legal')
print(2026)` },
    { t: 'prever', code: r`print("A", "B")
print("C")`, o: ['A B\nC', 'AB\nC', 'A B C', 'A, B\nC'], a: 0, e: 'Vírgula no print vira um espaço, e cada print termina pulando para a linha seguinte.' },
    { t: 'quiz', q: 'Qual destas linhas dá erro?', o: ['print("Olá")', "print('Olá')", 'print(Olá)', 'print( "Olá" )'], a: 2, e: 'Sem aspas, o Python acha que Olá é o nome de uma variável, que não existe: NameError. Espaços dentro dos parênteses não fazem diferença.' },
    { t: 'desafio', h: 'Seu primeiro programa', q: `<p>Escreva um programa que imprima exatamente estas duas linhas:</p><pre class="codigo">Olá, Trilha!
Vamos aprender Python.</pre>`,
      start: r`# escreva seu código abaixo
`, tests: [{ out: 'Olá, Trilha!\nVamos aprender Python.', desc: 'As duas linhas exatas' }],
      dica: ['Você precisa de dois print, um para cada linha.', 'Cuidado com acentos, vírgula, ponto e maiúsculas: o teste compara letra por letra.'],
      sol: r`print("Olá, Trilha!")
print("Vamos aprender Python.")` }
  ]},
  { id: 'm1l2', titulo: 'Variáveis e tipos', min: 8, passos: [
    { t: 'teoria', h: 'Variáveis são etiquetas', b: `<p>Uma <b>variável</b> é um nome que aponta para um valor. Você cria com <code>=</code>, que em Python significa <b>guardar</b> (atribuir), não "é igual".</p><p>Todo valor tem um <b>tipo</b>:</p><ul><li><code>int</code>: inteiros, como 19</li><li><code>float</code>: números com ponto decimal, como 1.68</li><li><code>str</code>: textos, como "Ana"</li><li><code>bool</code>: verdadeiro ou falso, <code>True</code> e <code>False</code></li></ul><p>Use <code>type(x)</code> para descobrir o tipo. Nomes de variáveis: letras minúsculas, números e <code>_</code>, sem espaços e sem começar com número (<code>nota_final</code>, não <code>nota final</code>).</p>`,
      code: r`nome = "Ana"
idade = 19
altura = 1.68
estuda = True
print(nome, idade, altura, estuda)
print(type(idade), type(altura))
idade = idade + 1
print("Ano que vem:", idade)` },
    { t: 'prever', code: r`x = 5
y = x
x = 10
print(y)`, o: ['5', '10', 'x', 'Erro'], a: 0, e: 'y recebeu o valor 5 naquele momento. Mudar x depois não muda y.' },
    { t: 'quiz', q: 'Qual é o tipo do valor 3.0?', o: ['int', 'float', 'str', 'bool'], a: 1, e: 'Tem ponto decimal, então é float, mesmo que a parte decimal seja zero.' },
    { t: 'lacuna', q: 'Complete para mostrar o tipo da variável semestre.', code: r`curso = "Computação"
semestre = 1
print(___(semestre))`, ans: [['type']], e: 'type(semestre) mostra &lt;class \'int\'&gt;.' },
    { t: 'desafio', h: 'Troca-troca', q: `<p>O programa começa com <code>a = 3</code> e <code>b = 8</code>. Escreva o código que <b>troca</b> os valores, para que o <code>print(a, b)</code> do final mostre <code>8 3</code>. Não apague as linhas que já estão lá.</p>`,
      start: r`a = 3
b = 8
# troque os valores aqui

print(a, b)`, tests: [{ out: '8 3', desc: 'Imprime 8 3' }], req: [{ call: 'print', msg: 'Mantenha o print(a, b) no final' }],
      dica: ['Se você fizer a = b primeiro, perde o valor 3. Como guardar ele antes?', 'Uma variável auxiliar resolve: aux = a, depois a = b, depois b = aux. Em Python também dá para fazer a, b = b, a.'],
      sol: r`a = 3
b = 8
aux = a      # guarda o 3
a = b        # a vira 8
b = aux      # b vira 3
# atalho pythônico: a, b = b, a
print(a, b)` }
  ]},
  { id: 'm1l3', titulo: 'Fazendo contas', min: 8, passos: [
    { t: 'teoria', h: 'Python é uma calculadora poderosa', b: `<ul><li><code>+ - *</code>: soma, subtração, multiplicação</li><li><code>/</code>: divisão comum, <b>sempre</b> devolve float</li><li><code>//</code>: divisão inteira (descarta a parte decimal)</li><li><code>%</code>: resto da divisão (ótimo para saber se é par: <code>n % 2 == 0</code>)</li><li><code>**</code>: potência</li></ul><p>A ordem é a da matemática: potência, depois multiplicação e divisão, depois soma e subtração. Na dúvida, use parênteses.</p>`,
      code: r`print(7 + 3, 7 - 3, 7 * 3)
print(7 / 2)    # 3.5
print(7 // 2)   # divisão inteira: 3
print(7 % 2)    # resto: 1
print(2 ** 10)  # potência: 1024
print(2 + 3 * 4, (2 + 3) * 4)` },
    { t: 'prever', code: r`print(10 / 5)`, o: ['2', '2.0', '5', 'Erro'], a: 1, e: 'A barra simples sempre devolve float, mesmo quando a divisão é exata.' },
    { t: 'prever', code: r`print(17 % 5, 17 // 5)`, o: ['3 2', '2 3', '3.4 2', '2 3.4'], a: 1, e: '17 dividido por 5 dá 3 e sobra 2. % é o resto (2), // é o quociente inteiro (3).' },
    { t: 'quiz', q: 'Como saber se um número n é par?', o: ['n / 2 == 0', 'n % 2 == 0', 'n // 2 == 1', 'n ** 2 == 0'], a: 1, e: 'Número par deixa resto zero na divisão por 2.' },
    { t: 'desafio', h: 'Segundos em minutos', q: `<p>A variável <code>total</code> guarda 4000 segundos. Imprima quantos <b>minutos inteiros</b> cabem e quantos <b>segundos sobram</b>, exatamente neste formato:</p><pre class="codigo">66 min e 40 s</pre><p>Use <code>//</code> e <code>%</code>, sem fazer a conta de cabeça.</p>`,
      start: r`total = 4000
`, tests: [{ out: '66 min e 40 s' }], req: [{ node: 'FloorDiv', msg: 'Use a divisão inteira //' }, { node: 'Mod', msg: 'Use o resto %' }],
      dica: ['minutos = total // 60. E os segundos que sobram?', 'print(minutos, "min e", segundos, "s") coloca os espaços sozinho.'],
      sol: r`total = 4000
minutos = total // 60
segundos = total % 60
print(minutos, "min e", segundos, "s")` }
  ]},
  { id: 'm1l4', titulo: 'Conversando com o usuário', min: 10, passos: [
    { t: 'teoria', h: 'input() e f-strings', b: `<p><code>input()</code> pausa o programa e lê o que a pessoa digitar. Atenção: ele <b>sempre devolve texto (str)</b>. Para fazer contas, converta com <code>int()</code> ou <code>float()</code>.</p><p>Para montar frases com valores, use <b>f-strings</b>: coloque <code>f</code> antes das aspas e as variáveis entre chaves: <code>f"Olá, {nome}!"</code>. Dentro das chaves vale até conta, e <code>{preco:.2f}</code> mostra 2 casas decimais.</p><p>Aqui no site, o que a pessoa "digitaria" vai na caixa <b>Entradas</b>, uma por linha.</p>`,
      code: r`nome = input("Qual seu nome? ")
idade = int(input("Sua idade? "))
print(f"Olá, {nome}! Daqui a 10 anos você terá {idade + 10}.")
preco = 19.9
print(f"Preço: R$ {preco:.2f}")`, stdin: ['Ana', '19'] },
    { t: 'prever', code: r`a = input()
b = input()
print(a + b)`, stdin: ['2', '3'], q: 'Se a pessoa digitar 2 e depois 3, o que aparece?', o: ['5', '23', '2 3', 'Erro'], a: 1, e: 'input() devolve texto. Somar textos junta um no outro: "2" + "3" vira "23". Para somar números, converta com int().' },
    { t: 'lacuna', q: 'Converta a entrada para número inteiro.', code: r`n = ___(input("Número: "))
print(n * 2)`, ans: [['int']], e: 'Sem o int(), n * 2 repetiria o texto: "7" * 2 vira "77".' },
    { t: 'quiz', q: 'Qual linha mostra "Total: 3.50" quando x = 3.5?', o: ['print(f"Total: {x:.2f}")', 'print("Total: {x:.2f}")', 'print(f"Total: x:.2f")', 'print(f"Total: {x:2}")'], a: 0, e: 'Precisa do f antes das aspas, da variável entre chaves e do :.2f para duas casas.' },
    { t: 'desafio', h: 'Conversor de temperatura', q: `<p>Leia uma temperatura em graus Celsius (pode ter casas decimais) e imprima em Fahrenheit, com 1 casa decimal, neste formato:</p><pre class="codigo">25.0°C = 77.0°F</pre><p>Fórmula: F = C × 9 / 5 + 32.</p>`,
      start: r`c = float(input())
`, tests: [{ in: ['25'], out: '25.0°C = 77.0°F' }, { in: ['-40'], out: '-40.0°C = -40.0°F' }, { in: ['36.6'], out: '36.6°C = 97.9°F', oculto: true }],
      dica: ['Calcule f = c * 9 / 5 + 32.', 'Na f-string, use {c:.1f} e {f:.1f} para uma casa decimal. O símbolo ° pode ser copiado do enunciado.'],
      sol: r`c = float(input())
f = c * 9 / 5 + 32
print(f"{c:.1f}°C = {f:.1f}°F")` }
  ]},
  { id: 'm1b', titulo: 'Chefão: rachando a conta', boss: true, min: 12, passos: [
    { t: 'teoria', h: 'Hora de juntar tudo', b: `<p>Chefões misturam tudo o que você viu no mundo. Antes de escrever, responda no papel: <b>o que entra</b>, <b>o que sai</b> e <b>quais contas</b> levam de um ao outro. Programadores experientes fazem isso o tempo todo.</p>` },
    { t: 'desafio', h: 'Rachando a conta do bar', q: `<p>Leia três valores, um por linha: o <b>total da conta</b> (pode ter centavos), a <b>porcentagem de gorjeta</b> (inteiro) e o <b>número de pessoas</b> (inteiro). Imprima duas linhas com 2 casas decimais:</p><pre class="codigo">Total com gorjeta: R$ 110.00
Cada um paga: R$ 27.50</pre>`,
      start: '', tests: [{ in: ['100', '10', '4'], out: 'Total com gorjeta: R$ 110.00\nCada um paga: R$ 27.50' }, { in: ['87.5', '12', '3'], out: 'Total com gorjeta: R$ 98.00\nCada um paga: R$ 32.67' }, { in: ['50', '0', '1'], out: 'Total com gorjeta: R$ 50.00\nCada um paga: R$ 50.00', oculto: true }],
      dica: ['Converta: float para o total, int para gorjeta e pessoas.', 'total_final = total * (1 + gorjeta / 100). Depois divida pelo número de pessoas e formate com :.2f.'],
      sol: r`total = float(input())
gorjeta = int(input())
pessoas = int(input())
total_final = total * (1 + gorjeta / 100)
print(f"Total com gorjeta: R$ {total_final:.2f}")
print(f"Cada um paga: R$ {total_final / pessoas:.2f}")` }
  ]}
  ],
  videos: [{"t":"Curso em Vídeo · Python Mundo 1","d":"Aulas 4 a 9: primeiros comandos, tipos, operadores e texto. Português, grátis.","u":"https://www.youtube.com/playlist?list=PLHz_AreHm4dlKP6QQCekuIPky1CiwmdI6"},{"t":"CS50P (Harvard) · Aula 0: Functions, Variables","d":"Inglês com legendas. A melhor aula introdutória do mundo.","u":"https://www.youtube.com/playlist?list=PLhQjrBD2T3817j24-GogXmWqO5Q5vYy0V"}] },

/* ================= MUNDO 2 ================= */
{ id: 'm2', nome: 'Decisões', curto: 'Decisões',
  desc: 'Verdadeiro ou falso, comparações e caminhos diferentes com if, elif e else. É aqui que o programa começa a "pensar".',
  licoes: [
  { id: 'm2l1', titulo: 'Verdadeiro ou falso', min: 7, passos: [
    { t: 'teoria', h: 'Comparações devolvem True ou False', b: `<ul><li><code>==</code> igual, <code>!=</code> diferente</li><li><code>&lt; &gt; &lt;= &gt;=</code> menor, maior, menor ou igual, maior ou igual</li><li><code>and</code>: verdadeiro só se os dois forem</li><li><code>or</code>: verdadeiro se pelo menos um for</li><li><code>not</code>: inverte</li></ul><p>Não confunda: <code>=</code> guarda um valor, <code>==</code> compara.</p>`,
      code: r`idade = 20
print(idade >= 18)
print(idade == 18, idade != 18)
tem_ingresso = False
print(idade >= 18 and tem_ingresso)
print(idade >= 18 or tem_ingresso)
print(not tem_ingresso)` },
    { t: 'prever', code: r`x = 7
print(x > 5 and x < 10, x > 8 or x == 7)`, o: ['True True', 'True False', 'False True', 'False False'], a: 0, e: '7 está entre 5 e 10 (True). x > 8 é False, mas x == 7 é True, e com or basta um.' },
    { t: 'quiz', q: 'Qual a diferença entre = e == ?', o: ['= guarda um valor; == compara dois valores', 'Não há diferença', '== guarda; = compara', '= é para números e == para textos'], a: 0 },
    { t: 'prever', code: r`print("abc" == "ABC", 3 == 3.0)`, o: ['False True', 'True True', 'False False', 'True False'], a: 0, e: 'Em textos, maiúsculas importam. Já 3 e 3.0 têm o mesmo valor numérico.' }
  ]},
  { id: 'm2l2', titulo: 'if e else', min: 9, passos: [
    { t: 'teoria', h: 'Se... senão...', b: `<p>O <code>if</code> roda um bloco só quando a condição é verdadeira. O <code>else</code> é o caminho contrário.</p><ul><li>A linha do if termina com <b>dois-pontos</b> <code>:</code></li><li>O bloco de dentro é <b>recuado com 4 espaços</b>. Em Python o recuo não é enfeite: é ele que diz o que está dentro do if.</li><li>O que volta para a margem já está fora do if e roda sempre.</li></ul>`,
      code: r`nota = float(input("Nota: "))
if nota >= 5:
    print("Aprovado(a)!")
    print("Parabéns")
else:
    print("Reprovado(a)")
print("Fim")  # fora do if: sempre roda`, stdin: ['7.5'] },
    { t: 'parsons', q: 'Monte o programa: se n for par, imprima "par"; senão, "ímpar".', lines: ['n = int(input())', 'if n % 2 == 0:', '    print("par")', 'else:', '    print("ímpar")'], d: ['if n % 2 = 0:'], e: 'A peça com um só = era a armadilha: dentro do if você compara (==), não atribui.' },
    { t: 'prever', code: r`x = 3
if x > 5:
    print("A")
print("B")`, o: ['A\nB', 'B', 'A', '(nada)'], a: 1, e: 'x > 5 é falso, então o print("A") é pulado. O print("B") está fora do if e roda sempre.' },
    { t: 'desafio', h: 'Positivo ou não', q: `<p>Leia um número inteiro e imprima <code>positivo</code> se ele for maior que zero; caso contrário, imprima <code>não positivo</code>.</p>`,
      start: r`n = int(input())
`, tests: [{ in: ['5'], out: 'positivo' }, { in: ['0'], out: 'não positivo' }, { in: ['-3'], out: 'não positivo', oculto: true }], req: [{ node: 'If', msg: 'Use um if' }],
      dica: ['Zero não é positivo. Qual comparação separa os positivos de todo o resto?'],
      sol: r`n = int(input())
if n > 0:
    print("positivo")
else:
    print("não positivo")` }
  ]},
  { id: 'm2l3', titulo: 'elif: vários caminhos', min: 10, passos: [
    { t: 'teoria', h: 'Quando há mais de dois caminhos', b: `<p><code>elif</code> ("senão, se") testa outra condição. O Python testa de cima para baixo e <b>roda só o primeiro bloco verdadeiro</b>; o resto é ignorado. Por isso a ordem das condições importa.</p>`,
      code: r`idade = int(input())
if idade < 12:
    print("criança")
elif idade < 18:
    print("adolescente")
elif idade < 60:
    print("adulto")
else:
    print("idoso")`, stdin: ['16'] },
    { t: 'prever', code: r`t = 30
if t > 20:
    print("quente")
elif t > 25:
    print("muito quente")
else:
    print("frio")`, o: ['quente', 'muito quente', 'quente\nmuito quente', 'frio'], a: 0, e: 't > 20 já é verdadeiro, então o elif nem é testado. Para funcionar, a condição mais restrita (t > 25) teria que vir primeiro.' },
    { t: 'lacuna', q: 'Complete: A para nota ≥ 9, B para nota ≥ 7, C para o resto.', code: r`nota = 8
if nota >= 9:
    print("A")
___ nota >= 7:
    print("B")
___:
    print("C")`, ans: [['elif'], ['else']] },
    { t: 'desafio', h: 'Menção da UnB', q: `<p>Na UnB a nota vira <b>menção</b>. Leia a nota final (0 a 10, pode ter decimal) e imprima a menção:</p><ul><li><code>SS</code>: 9 a 10</li><li><code>MS</code>: 7 a 8.9</li><li><code>MM</code>: 5 a 6.9</li><li><code>MI</code>: 3 a 4.9</li><li><code>II</code>: 0.1 a 2.9</li><li><code>SR</code>: zero (sem rendimento)</li></ul>`,
      start: r`nota = float(input())
`, tests: [{ in: ['9.5'], out: 'SS' }, { in: ['7'], out: 'MS' }, { in: ['6.9'], out: 'MM' }, { in: ['3'], out: 'MI', oculto: true }, { in: ['0.5'], out: 'II', oculto: true }, { in: ['0'], out: 'SR', oculto: true }],
      dica: ['Comece pela maior: if nota >= 9. Depois elif nota >= 7, e assim por diante.', 'Para separar II de SR: nota > 0 é II; o que sobrar (else) é SR.'],
      sol: r`nota = float(input())
if nota >= 9:
    print("SS")
elif nota >= 7:
    print("MS")
elif nota >= 5:
    print("MM")
elif nota >= 3:
    print("MI")
elif nota > 0:
    print("II")
else:
    print("SR")` }
  ]},
  { id: 'm2b', titulo: 'Chefão: bissextos e triângulos', boss: true, min: 15, passos: [
    { t: 'desafio', h: 'Ano bissexto', q: `<p>Leia um ano e imprima <code>bissexto</code> ou <code>não bissexto</code>. A regra do calendário: é bissexto se for divisível por 4, <b>exceto</b> se for divisível por 100, <b>a não ser que</b> também seja divisível por 400.</p>`,
      start: r`ano = int(input())
`, tests: [{ in: ['2024'], out: 'bissexto' }, { in: ['1900'], out: 'não bissexto' }, { in: ['2000'], out: 'bissexto' }, { in: ['2026'], out: 'não bissexto', oculto: true }, { in: ['2028'], out: 'bissexto', oculto: true }],
      dica: ['"Divisível por 4" é ano % 4 == 0.', 'Tudo numa condição: (ano % 4 == 0 and ano % 100 != 0) or ano % 400 == 0.'],
      sol: r`ano = int(input())
if (ano % 4 == 0 and ano % 100 != 0) or ano % 400 == 0:
    print("bissexto")
else:
    print("não bissexto")` },
    { t: 'desafio', h: 'Que triângulo é esse?', q: `<p>Leia três lados (inteiros), um por linha. Se não formarem um triângulo (algum lado maior ou igual à soma dos outros dois), imprima <code>não forma triângulo</code>. Senão imprima <code>equilátero</code> (3 iguais), <code>isósceles</code> (2 iguais) ou <code>escaleno</code> (todos diferentes).</p>`,
      start: r`a = int(input())
b = int(input())
c = int(input())
`, tests: [{ in: ['3', '3', '3'], out: 'equilátero' }, { in: ['3', '4', '5'], out: 'escaleno' }, { in: ['1', '2', '5'], out: 'não forma triângulo' }, { in: ['5', '5', '8'], out: 'isósceles', oculto: true }, { in: ['2', '3', '5'], out: 'não forma triângulo', oculto: true }, { in: ['7', '4', '7'], out: 'isósceles', oculto: true }],
      dica: ['Teste primeiro se forma triângulo: a >= b + c or b >= a + c or c >= a + b.', 'Depois: se a == b == c é equilátero; se a == b or b == c or a == c é isósceles.'],
      sol: r`a = int(input())
b = int(input())
c = int(input())
if a >= b + c or b >= a + c or c >= a + b:
    print("não forma triângulo")
elif a == b == c:
    print("equilátero")
elif a == b or b == c or a == c:
    print("isósceles")
else:
    print("escaleno")` }
  ]}
  ],
  videos: [{"t":"Curso em Vídeo · Mundo 1, aula 10 (Condições)","d":"if e else com exercícios.","u":"https://www.youtube.com/playlist?list=PLHz_AreHm4dlKP6QQCekuIPky1CiwmdI6"},{"t":"Curso em Vídeo · Mundo 2, aula 12 (Condições aninhadas)","d":"elif e decisões dentro de decisões.","u":"https://www.youtube.com/playlist?list=PLHz_AreHm4dk_nZHmxxf_J0WRAqy5Czye"},{"t":"CS50P · Aula 1: Conditionals","d":"Inglês com legendas.","u":"https://www.youtube.com/playlist?list=PLhQjrBD2T3817j24-GogXmWqO5Q5vYy0V"}] },

/* ================= MUNDO 3 ================= */
{ id: 'm3', nome: 'Repetições', curto: 'Repetições',
  desc: 'while, for, range, acumuladores, break e continue. Computadores brilham repetindo coisas sem cansar.',
  licoes: [
  { id: 'm3l1', titulo: 'while', min: 9, passos: [
    { t: 'teoria', h: 'Repetir enquanto for verdade', b: `<p>O <code>while</code> repete o bloco <b>enquanto</b> a condição for verdadeira. Algo dentro do laço precisa mudar a condição, senão ele nunca para (laço infinito).</p><p><code>contador += 1</code> é um atalho para <code>contador = contador + 1</code>. Existem também <code>-=</code>, <code>*=</code> e <code>/=</code>.</p>`,
      code: r`contador = 1
while contador <= 5:
    print("Volta", contador)
    contador += 1
print("Acabou!")` },
    { t: 'prever', code: r`n = 10
while n > 0:
    n -= 3
print(n)`, o: ['1', '0', '-2', '-3'], a: 2, e: 'n passa por 10, 7, 4, 1 e -2. Só quando vira -2 a condição n > 0 fica falsa.' },
    { t: 'quiz', code: r`x = 0
while x < 5:
    print(x)`, q: 'Por que este laço nunca termina?', o: ['x nunca muda, então x < 5 é sempre True', 'Falta um else', 'print não pode ficar dentro do while', 'O certo seria while x =< 5'], a: 0, e: 'Faltou x += 1 dentro do laço.' },
    { t: 'desafio', h: 'Contagem regressiva', q: `<p>Leia <code>n</code> e imprima de n até 1, um número por linha, e no final <code>Fogo!</code>.</p>`,
      start: r`n = int(input())
`, tests: [{ in: ['3'], out: '3\n2\n1\nFogo!' }, { in: ['1'], out: '1\nFogo!' }, { in: ['0'], out: 'Fogo!', oculto: true }], req: [{ node: 'While', msg: 'Use um while' }],
      dica: ['while n > 0: imprima n e depois diminua n.'],
      sol: r`n = int(input())
while n > 0:
    print(n)
    n -= 1
print("Fogo!")` }
  ]},
  { id: 'm3l2', titulo: 'for e range', min: 9, passos: [
    { t: 'teoria', h: 'Para cada item...', b: `<p>O <code>for</code> passa por cada item de uma sequência. Com <code>range</code> você gera sequências de números:</p><ul><li><code>range(5)</code>: 0, 1, 2, 3, 4 (o fim nunca entra)</li><li><code>range(2, 6)</code>: 2, 3, 4, 5</li><li><code>range(10, 0, -2)</code>: 10, 8, 6, 4, 2</li></ul><p><code>print(x, end=" ")</code> termina com espaço em vez de pular linha.</p>`,
      code: r`for i in range(3):
    print("i vale", i)
for n in range(2, 11, 2):
    print(n, end=" ")
print()
for letra in "UnB":
    print(letra)` },
    { t: 'prever', code: r`for i in range(1, 4):
    print(i * 10)`, o: ['10\n20\n30\n40', '0\n10\n20', '10\n20\n30', '1\n2\n3'], a: 2, e: 'range(1, 4) gera 1, 2 e 3. O 4 não entra.' },
    { t: 'prever', code: r`for i in range(5, 0, -2):
    print(i, end=" ")`, o: ['5 3 1', '5 4 3 2 1', '0 2 4', '5 3 1 -1'], a: 0, e: 'Começa em 5, anda de -2 em -2 e para antes de chegar a 0.' },
    { t: 'desafio', h: 'Tabuada', q: `<p>Leia <code>n</code> e imprima a tabuada de n de 1 a 10, neste formato:</p><pre class="codigo">7 x 1 = 7
7 x 2 = 14
...
7 x 10 = 70</pre>`,
      start: r`n = int(input())
`, tests: [{ in: ['7'], out: Array.from({ length: 10 }, (x, i) => `7 x ${i + 1} = ${7 * (i + 1)}`).join('\n') }, { in: ['2'], out: Array.from({ length: 10 }, (x, i) => `2 x ${i + 1} = ${2 * (i + 1)}`).join('\n'), oculto: true }], req: [{ node: 'For', msg: 'Use um for' }],
      dica: ['for i in range(1, 11): ...', 'print(f"{n} x {i} = {n * i}")'],
      sol: r`n = int(input())
for i in range(1, 11):
    print(f"{n} x {i} = {n * i}")` }
  ]},
  { id: 'm3l3', titulo: 'Acumuladores e contadores', min: 10, passos: [
    { t: 'teoria', h: 'O padrão mais usado da programação', b: `<p>Para somar ou contar dentro de um laço: crie a variável <b>antes</b> do laço com valor inicial, atualize <b>dentro</b> e use <b>depois</b>.</p>`,
      code: r`soma = 0
pares = 0
for n in range(1, 11):
    soma += n
    if n % 2 == 0:
        pares += 1
print("Soma de 1 a 10:", soma)
print("Quantos pares:", pares)` },
    { t: 'parsons', q: 'Monte um programa que lê 3 números e mostra a soma deles.', lines: ['total = 0', 'for i in range(3):', '    x = int(input())', '    total += x', 'print(total)'], d: ['    print(total)'], e: 'O print do total fica fora do laço (sem recuo), para aparecer uma vez só no final.' },
    { t: 'prever', code: r`s = 0
for i in range(4):
    s += i
print(s)`, o: ['6', '10', '4', '0 1 3 6'], a: 0, e: '0 + 1 + 2 + 3 = 6. O range(4) não inclui o 4.' },
    { t: 'desafio', h: 'Média da turma', q: `<p>Leia <code>N</code> e depois N notas (uma por linha, podem ter decimais). Imprima a média com 2 casas:</p><pre class="codigo">Média: 7.25</pre>`,
      start: r`n = int(input())
`, tests: [{ in: ['4', '8', '7', '6.5', '7.5'], out: 'Média: 7.25' }, { in: ['1', '10'], out: 'Média: 10.00' }, { in: ['3', '0', '0', '1'], out: 'Média: 0.33', oculto: true }],
      dica: ['Acumule as notas numa variável soma dentro de um for i in range(n).', 'No final: print(f"Média: {soma / n:.2f}")'],
      sol: r`n = int(input())
soma = 0
for i in range(n):
    soma += float(input())
print(f"Média: {soma / n:.2f}")` }
  ]},
  { id: 'm3l4', titulo: 'break, continue e laços dentro de laços', min: 12, passos: [
    { t: 'teoria', h: 'Controlando o laço por dentro', b: `<ul><li><code>break</code>: sai do laço na hora.</li><li><code>continue</code>: pula o resto desta volta e vai para a próxima.</li><li><code>while True:</code> com <code>break</code> é o jeito clássico de "repetir até o usuário acertar".</li><li>Um laço dentro de outro roda inteiro a cada volta do de fora.</li></ul>`,
      code: r`for n in range(1, 10):
    if n == 3:
        continue   # pula o 3
    if n == 6:
        break      # para tudo no 6
    print(n, end=" ")
print()
for linha in range(1, 4):
    print("*" * linha)` },
    { t: 'quiz', code: r`for i in range(3):
    for j in range(2):
        print(i, j)`, q: 'Quantas linhas este código imprime?', o: ['6', '5', '3', '2'], a: 0, e: 'O laço de dentro roda 2 vezes para cada uma das 3 voltas do de fora: 3 × 2 = 6.' },
    { t: 'desafio', h: 'Adivinhe o número', q: `<p>O número secreto é <code>42</code>. Leia palpites até a pessoa acertar. Para cada palpite errado imprima <code>maior</code> (se o secreto for maior que o palpite) ou <code>menor</code>. Ao acertar, imprima <code>acertou! tentativas: N</code>.</p>`,
      start: r`secreto = 42
`, tests: [{ in: ['50', '30', '42'], out: 'menor\nmaior\nacertou! tentativas: 3' }, { in: ['42'], out: 'acertou! tentativas: 1' }, { in: ['10', '99', '41', '43', '42'], out: 'maior\nmenor\nmaior\nmenor\nacertou! tentativas: 5', oculto: true }], req: [{ node: 'While', msg: 'Use um while' }],
      dica: ['Use while True: leia o palpite, some 1 nas tentativas e decida.', 'Quando palpite == secreto, imprima e use break.'],
      sol: r`secreto = 42
tentativas = 0
while True:
    palpite = int(input())
    tentativas += 1
    if palpite == secreto:
        print(f"acertou! tentativas: {tentativas}")
        break
    elif secreto > palpite:
        print("maior")
    else:
        print("menor")` }
  ]},
  { id: 'm3b', titulo: 'Chefão: FizzBuzz e números primos', boss: true, min: 18, passos: [
    { t: 'desafio', h: 'FizzBuzz', q: `<p>O teste mais famoso de entrevistas. Leia <code>n</code> e imprima os números de 1 a n, um por linha, mas troque múltiplos de 3 por <code>Fizz</code>, múltiplos de 5 por <code>Buzz</code> e múltiplos de ambos por <code>FizzBuzz</code>.</p>`,
      start: r`n = int(input())
`, tests: [{ in: ['15'], out: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz' }, { in: ['5'], out: '1\n2\nFizz\n4\nBuzz', oculto: true }],
      dica: ['Teste o caso FizzBuzz (múltiplo de 15) PRIMEIRO. Por quê?'],
      sol: r`n = int(input())
for i in range(1, n + 1):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)` },
    { t: 'desafio', h: 'É primo?', q: `<p>Leia um inteiro <code>n</code> e imprima <code>primo</code> ou <code>não primo</code>. Primo é maior que 1 e só divisível por 1 e por ele mesmo.</p><p>Bônus mental: basta testar divisores até a raiz quadrada de n (<code>d * d &lt;= n</code>).</p>`,
      start: r`n = int(input())
`, tests: [{ in: ['2'], out: 'primo' }, { in: ['9'], out: 'não primo' }, { in: ['13'], out: 'primo' }, { in: ['1'], out: 'não primo', oculto: true }, { in: ['97'], out: 'primo', oculto: true }, { in: ['91'], out: 'não primo', oculto: true }],
      dica: ['Comece supondo que é primo (eh_primo = n > 1) e procure um divisor entre 2 e n - 1.', 'Achou divisor? eh_primo = False e break.'],
      sol: r`n = int(input())
eh_primo = n > 1
d = 2
while d * d <= n:
    if n % d == 0:
        eh_primo = False
        break
    d += 1
print("primo" if eh_primo else "não primo")` }
  ]}
  ],
  videos: [{"t":"Curso em Vídeo · Mundo 2, aulas 13 a 15","d":"for, while e break, com 36 exercícios (#036 a #071).","u":"https://www.youtube.com/playlist?list=PLHz_AreHm4dk_nZHmxxf_J0WRAqy5Czye"},{"t":"CS50P · Aula 2: Loops","d":"Inglês com legendas.","u":"https://www.youtube.com/playlist?list=PLhQjrBD2T3817j24-GogXmWqO5Q5vYy0V"}] }
);
})();
