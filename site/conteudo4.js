// Mundos 11 (SQL com sqlite3) e 12 (testes automatizados): expedições depois da trilha principal.
// sqlite3 vem separado no Pyodide: o worker de app.js baixa sozinho os pacotes que o código importa (loadPackagesFromImports).
(() => {
const r = String.raw;

// tabela de alunos usada pelos testes do mundo 11
const ALUNOS = r`import sqlite3
c = sqlite3.connect(":memory:")
c.execute("CREATE TABLE alunos (nome TEXT, cidade TEXT, nota REAL)")
c.executemany("INSERT INTO alunos VALUES (?, ?, ?)", [("Caio", "Brasília", 7.5), ("Bia", "Goiânia", 6.5), ("Ana", "Brasília", 9.0)])
`;
const NOTAS = r`import sqlite3
c = sqlite3.connect(":memory:")
c.execute("CREATE TABLE notas (aluno TEXT, turma TEXT, nota REAL)")
`;
// roda a classe de testes do aluno sem imprimir nada e diz (quantos testes, passou tudo?)
const RODAR_SUITE = classe => r`import unittest, io
def _rodar():
    s = unittest.defaultTestLoader.loadTestsFromTestCase(${classe})
    res = unittest.TextTestRunner(stream=io.StringIO(), verbosity=0).run(s)
    return res.testsRun, res.wasSuccessful()
`;
// troca a função certa por uma versão com bug (mutante): os testes do aluno precisam FALHAR com ela
const MUTANTE = (codigo, chamada, msg) => `${codigo}
try:
    ${chamada}
except AssertionError:
    pass
else:
    raise AssertionError(${JSON.stringify(msg)})`;
const MUTANTE_SUITE = (classe, codigo, msg) => `${RODAR_SUITE(classe)}${codigo}
_n, _ok = _rodar()
assert not _ok, ${JSON.stringify(msg)}`;

window.MUNDOS = window.MUNDOS || [];
window.MUNDOS.push(
/* ================= MUNDO 11 ================= */
{ id: 'm11', nome: 'Dados com SQL', curto: 'SQL',
  desc: 'Expedição extra: guardar e consultar dados num banco de verdade com sqlite3, que já vem com o Python. SELECT, WHERE, ORDER BY e GROUP BY são a linguagem que todo time de dados fala.',
  licoes: [
  { id: 'm11l1', titulo: 'Tabelas e consultas', min: 10, passos: [
    { t: 'teoria', h: 'Um banco de dados em três linhas', b: `<p>Um <b>banco de dados</b> guarda informações em <b>tabelas</b>, parecidas com planilhas: cada coluna tem um nome e um tipo, cada linha é um registro. Para conversar com ele usamos <b>SQL</b>, uma linguagem própria para dados.</p><p>O módulo <code>sqlite3</code> já vem com o Python. <code>sqlite3.connect(":memory:")</code> cria um banco que vive só na memória (perfeito para treinar). Depois, <code>con.execute(sql)</code> roda um comando:</p><ul><li><code>CREATE TABLE</code> cria a tabela</li><li><code>INSERT INTO ... VALUES</code> acrescenta linhas (com <code>executemany</code>, várias de uma vez; cada <code>?</code> é trocado por um valor)</li><li><code>SELECT colunas FROM tabela</code> busca os dados</li></ul>`,
      code: r`import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE frutas (nome TEXT, preco REAL)")
con.execute("INSERT INTO frutas VALUES ('pequi', 8.5)")
con.executemany("INSERT INTO frutas VALUES (?, ?)", [("baru", 22.0), ("cagaita", 6.0)])

for linha in con.execute("SELECT nome, preco FROM frutas"):
    print(linha)` },
    { t: 'quiz', q: 'Cada linha que um SELECT devolve vira o quê em Python?', o: ['Uma tupla, com as colunas na ordem do SELECT', 'Um dicionário {coluna: valor}', 'Um texto separado por vírgulas', 'Uma lista de listas'], a: 0, e: 'Cada linha é uma tupla. Por isso dá para desempacotar: for nome, preco in con.execute(...).' },
    { t: 'prever', code: r`import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE t (x INTEGER)")
con.executemany("INSERT INTO t VALUES (?)", [(1,), (2,), (3,)])
print(con.execute("SELECT x * 10 FROM t").fetchall())`, o: ['[(10,), (20,), (30,)]', '[10, 20, 30]', '[(1,), (2,), (3,)]', '(10, 20, 30)'], a: 0, e: 'fetchall() devolve uma lista de tuplas, mesmo quando cada linha tem uma coluna só. E o SELECT pode fazer contas.' },
    { t: 'lacuna', q: 'Complete para buscar só a coluna nome da tabela alunos.', code: r`linhas = con.execute("___ nome ___ alunos").fetchall()`, ans: [['SELECT', 'select'], ['FROM', 'from']], e: 'SELECT diz QUAIS colunas; FROM diz DE QUAL tabela.' },
    { t: 'desafio', h: 'Sua primeira tabela', q: `<p>Complete <code>criar_livros()</code>: crie a tabela <code>livros</code> com as colunas <code>titulo TEXT</code> e <code>ano INTEGER</code>, insira os livros de <code>LIVROS</code> e devolva a <b>lista de títulos</b> (strings), na ordem em que foram inseridos.</p>`,
      start: r`import sqlite3

LIVROS = [("Vidas Secas", 1938), ("Grande Sertão: Veredas", 1956), ("Quarto de Despejo", 1960)]

def criar_livros():
    con = sqlite3.connect(":memory:")
    # 1) CREATE TABLE   2) executemany com INSERT   3) SELECT titulo e devolva a lista

print(criar_livros())
`, tests: [{ call: 'criar_livros()', expect: "['Vidas Secas', 'Grande Sertão: Veredas', 'Quarto de Despejo']" }, { check: 'assert all(isinstance(t, str) for t in criar_livros()), "devolva os títulos como strings, não como tuplas"', desc: 'Devolve strings, não tuplas' }],
      req: [{ call: 'executemany', msg: 'Use executemany para inserir todos os livros de uma vez' }],
      dica: ['CREATE TABLE livros (titulo TEXT, ano INTEGER), depois con.executemany("INSERT INTO livros VALUES (?, ?)", LIVROS).', 'Cada linha do SELECT é uma tupla como ("Vidas Secas",). Pegue o primeiro item: [linha[0] for linha in ...].'],
      sol: r`import sqlite3

LIVROS = [("Vidas Secas", 1938), ("Grande Sertão: Veredas", 1956), ("Quarto de Despejo", 1960)]

def criar_livros():
    con = sqlite3.connect(":memory:")
    con.execute("CREATE TABLE livros (titulo TEXT, ano INTEGER)")
    con.executemany("INSERT INTO livros VALUES (?, ?)", LIVROS)
    return [linha[0] for linha in con.execute("SELECT titulo FROM livros")]

print(criar_livros())` }
  ]},
  { id: 'm11l2', titulo: 'Filtrar e ordenar', min: 11, passos: [
    { t: 'teoria', h: 'WHERE, ORDER BY e o ponto de interrogação', b: `<p><code>WHERE condição</code> filtra as linhas, <code>ORDER BY coluna</code> ordena (<code>DESC</code> para decrescente) e <code>LIMIT n</code> corta o resultado. <code>fetchone()</code> pega só a primeira linha.</p><p>Quando o valor vem de fora (do usuário, de um arquivo), <b>nunca</b> monte o SQL com f-string. Use <code>?</code> e passe os valores numa tupla: o banco trata o valor como dado, nunca como comando. Montar com f-string abre a porta para <b>SQL injection</b>, um dos ataques mais comuns da internet.</p>`,
      code: r`import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE alunos (nome TEXT, cidade TEXT, nota REAL)")
con.executemany("INSERT INTO alunos VALUES (?, ?, ?)", [
    ("Ana", "Brasília", 9.0), ("Bia", "Goiânia", 6.5),
    ("Caio", "Brasília", 7.5), ("Duda", "Palmas", 8.0),
])
cidade = "Brasília"
sql = "SELECT nome, nota FROM alunos WHERE cidade = ? ORDER BY nota DESC"
print(con.execute(sql, (cidade,)).fetchall())
print(con.execute("SELECT nome FROM alunos WHERE nota >= 8 ORDER BY nome LIMIT 1").fetchone())` },
    { t: 'quiz', q: 'Por que usar ? em vez de montar o SQL com f-string?', o: ['O ? trata o valor como dado e impede SQL injection', 'O ? deixa toda consulta mais rápida', 'f-string não funciona dentro de execute', 'O ? converte tudo para texto'], a: 0, e: 'Com f-string, um nome como x\' OR \'1\'=\'1 vira parte do comando e devolve a tabela inteira. Com ?, ele é só um texto esquisito que não bate com ninguém.' },
    { t: 'prever', code: r`import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE t (letra TEXT, n INTEGER)")
con.executemany("INSERT INTO t VALUES (?, ?)", [("a", 3), ("b", 1), ("c", 2)])
print(con.execute("SELECT n FROM t ORDER BY n DESC LIMIT 2").fetchall())`, o: ['[(3,), (2,)]', '[(1,), (2,)]', '[(3,), (2,), (1,)]', '[3, 2]'], a: 0, e: 'ORDER BY n DESC põe do maior para o menor, e LIMIT 2 fica só com os dois primeiros.' },
    { t: 'parsons', q: 'Monte a consulta: nomes de quem tirou mais que 7, da maior para a menor nota.', lines: ['sql = """', 'SELECT nome FROM alunos', 'WHERE nota > ?', 'ORDER BY nota DESC', '"""', 'nomes = con.execute(sql, (7,)).fetchall()'], d: ['ORDER BY nota ASC'], e: 'A ordem das partes do SQL é fixa: SELECT, FROM, WHERE, ORDER BY, LIMIT. E o valor do ? vai numa tupla: (7,).' },
    { t: 'desafio', h: 'Busca por cidade', q: `<p>Escreva <code>alunos_da_cidade(con, cidade)</code> que devolve a lista de <b>nomes</b> dos alunos daquela cidade, em <b>ordem alfabética</b>. A tabela é <code>alunos(nome, cidade, nota)</code>. Use <code>?</code>: um dos testes tenta um nome malicioso.</p>`,
      start: r`import sqlite3

def alunos_da_cidade(con, cidade):
    # SELECT ... WHERE cidade = ? ORDER BY nome
    pass

# teste rápido (pode apagar):
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE alunos (nome TEXT, cidade TEXT, nota REAL)")
con.executemany("INSERT INTO alunos VALUES (?, ?, ?)", [("Caio", "Brasília", 7.5), ("Bia", "Goiânia", 6.5), ("Ana", "Brasília", 9.0)])
print(alunos_da_cidade(con, "Brasília"))
`, tests: [
        { check: ALUNOS + 'r = alunos_da_cidade(c, "Brasília")\nassert r == ["Ana", "Caio"], f"para Brasília esperava [\'Ana\', \'Caio\'], veio {r}"', desc: 'Brasília → ["Ana", "Caio"] (ordem alfabética)' },
        { check: ALUNOS + 'r = alunos_da_cidade(c, "Palmas")\nassert r == [], f"ninguém mora em Palmas nessa tabela, veio {r}"', desc: 'Cidade sem alunos → []' },
        { check: ALUNOS + 'r = alunos_da_cidade(c, "x\' OR \'1\'=\'1")\nassert r == [], "um nome malicioso trouxe a tabela inteira: use ? em vez de montar o SQL com f-string"', desc: 'Resiste a SQL injection' }],
      dica: ['A consulta: "SELECT nome FROM alunos WHERE cidade = ? ORDER BY nome", com (cidade,) como segundo argumento do execute.', 'Cada linha vem como ("Ana",). Para virar lista de nomes: [linha[0] for linha in con.execute(sql, (cidade,))].'],
      sol: r`import sqlite3

def alunos_da_cidade(con, cidade):
    sql = "SELECT nome FROM alunos WHERE cidade = ? ORDER BY nome"
    return [linha[0] for linha in con.execute(sql, (cidade,))]` }
  ]},
  { id: 'm11l3', titulo: 'Contar, somar e agrupar', min: 12, passos: [
    { t: 'teoria', h: 'Resumos com GROUP BY', b: `<p>Funções de agregação resumem várias linhas num valor: <code>COUNT(*)</code> conta, <code>SUM</code> soma, <code>AVG</code> faz a média, <code>MIN</code> e <code>MAX</code> acham os extremos.</p><p>Com <code>GROUP BY coluna</code>, o resumo é feito <b>por grupo</b>: um total por categoria, uma média por turma. <code>AS</code> dá um apelido à coluna calculada, que dá para usar no <code>ORDER BY</code>.</p>`,
      code: r`import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE gastos (categoria TEXT, valor REAL)")
con.executemany("INSERT INTO gastos VALUES (?, ?)", [
    ("comida", 30), ("transporte", 12.5), ("comida", 20.25), ("lazer", 40),
])
print(con.execute("SELECT COUNT(*), SUM(valor) FROM gastos").fetchone())

sql = "SELECT categoria, SUM(valor) AS total FROM gastos GROUP BY categoria ORDER BY total DESC"
for categoria, total in con.execute(sql):
    print(categoria, total)` },
    { t: 'prever', code: r`import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE t (time TEXT, gols INTEGER)")
con.executemany("INSERT INTO t VALUES (?, ?)", [("azul", 2), ("verde", 1), ("azul", 3)])
print(con.execute("SELECT time, SUM(gols) FROM t GROUP BY time ORDER BY time").fetchall())`, o: ["[('azul', 5), ('verde', 1)]", "[('azul', 2), ('azul', 3), ('verde', 1)]", "[('azul', 5)]", '[(5,), (1,)]'], a: 0, e: 'GROUP BY junta as linhas de cada time numa só, e SUM soma os gols do grupo.' },
    { t: 'quiz', q: 'Qual consulta devolve quantos alunos há em cada cidade?', o: ['SELECT cidade, COUNT(*) FROM alunos GROUP BY cidade', 'SELECT COUNT(cidade) FROM alunos', 'SELECT cidade FROM alunos ORDER BY cidade', 'SELECT cidade, COUNT(*) FROM alunos WHERE cidade'], a: 0, e: 'Sem GROUP BY, COUNT conta a tabela inteira numa linha só.' },
    { t: 'lacuna', q: 'Complete: total gasto em cada categoria.', code: r`sql = "SELECT categoria, ___(valor) FROM gastos ___ BY categoria"`, ans: [['SUM', 'sum'], ['GROUP', 'group']] },
    { t: 'desafio', h: 'Média por turma', q: `<p>A tabela <code>notas(aluno, turma, nota)</code> guarda as notas da escola. Escreva <code>media_por_turma(con)</code> que devolve um dicionário <code>{turma: média}</code> com a média <b>arredondada a 1 casa</b>. Deixe o banco fazer a conta com <code>AVG</code> e <code>GROUP BY</code>.</p>`,
      start: r`import sqlite3

def media_por_turma(con):
    pass

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE notas (aluno TEXT, turma TEXT, nota REAL)")
con.executemany("INSERT INTO notas VALUES (?, ?, ?)", [("Ana", "A", 9), ("Bia", "A", 6), ("Caio", "B", 8)])
print(media_por_turma(con))
`, tests: [
        { check: NOTAS + 'c.executemany("INSERT INTO notas VALUES (?, ?, ?)", [("Ana", "A", 9), ("Bia", "A", 6), ("Caio", "B", 8), ("Duda", "B", 7.5), ("Eli", "B", 8.5)])\nr = media_por_turma(c)\nassert r == {"A": 7.5, "B": 8.0}, f"esperava {{\'A\': 7.5, \'B\': 8.0}}, veio {r}"', desc: 'Turmas A e B → {"A": 7.5, "B": 8.0}' },
        { check: NOTAS + 'c.executemany("INSERT INTO notas VALUES (?, ?, ?)", [("Gil", "C", 7), ("Iara", "C", 8), ("Juca", "C", 8)])\nr = media_por_turma(c)\nassert r == {"C": 7.7}, f"esperava {{\'C\': 7.7}} (média 7,666... arredondada), veio {r}"', desc: 'Arredonda a 1 casa' },
        { check: NOTAS + 'assert media_por_turma(c) == {}, "tabela vazia deveria dar {}"', desc: 'Tabela vazia → {}', oculto: true }],
      dica: ['"SELECT turma, AVG(nota) FROM notas GROUP BY turma" devolve uma linha por turma.', 'Monte o dicionário com uma compreensão: {turma: round(media, 1) for turma, media in con.execute(sql)}.'],
      sol: r`import sqlite3

def media_por_turma(con):
    sql = "SELECT turma, AVG(nota) FROM notas GROUP BY turma"
    return {turma: round(media, 1) for turma, media in con.execute(sql)}` }
  ]},
  { id: 'm11b', titulo: 'Chefão: o caderno de gastos no banco', boss: true, min: 22, passos: [
    { t: 'teoria', h: 'Do texto para o banco', b: `<p>O chefão do Mundo 10 resumia gastos com dicionários. Agora o mesmo trabalho vai para um banco: você lê as linhas, guarda numa tabela e deixa o SQL fazer os resumos. Dica útil: <code>substr(data, 1, 7)</code> pega os 7 primeiros caracteres de <code>"2027-01-05"</code>, ou seja, o mês <code>"2027-01"</code>, e dá para agrupar por ele.</p>` },
    { t: 'desafio', h: 'relatorio(linhas)', q: `<p><code>linhas</code> é uma lista de textos <code>"AAAA-MM-DD;categoria;valor"</code>. Escreva <code>relatorio(linhas)</code> que guarda tudo numa tabela sqlite e devolve:</p><ul><li><code>"total"</code>: soma de todos os valores, arredondada a 2 casas</li><li><code>"por_categoria"</code>: lista de tuplas <code>(categoria, total)</code> do maior total para o menor (empate: ordem alfabética), totais arredondados a 2 casas</li><li><code>"mes_mais_caro"</code>: o mês <code>"AAAA-MM"</code> com mais gastos</li></ul>`,
      start: r`import sqlite3

def relatorio(linhas):
    con = sqlite3.connect(":memory:")
    con.execute("CREATE TABLE gastos (data TEXT, categoria TEXT, valor REAL)")
    # 1) separe cada linha com split(";") e insira na tabela
    # 2) use SELECTs com SUM, GROUP BY e ORDER BY para montar o resultado
`, tests: [
        { call: 'relatorio(["2027-01-05;comida;30", "2027-01-20;transporte;12.5", "2027-02-01;comida;20.25", "2027-02-10;lazer;40"])', expect: "{'total': 102.75, 'por_categoria': [('comida', 50.25), ('lazer', 40.0), ('transporte', 12.5)], 'mes_mais_caro': '2027-02'}" },
        { call: 'relatorio(["2027-03-01;livros;55.9"])', expect: "{'total': 55.9, 'por_categoria': [('livros', 55.9)], 'mes_mais_caro': '2027-03'}" },
        { call: 'relatorio(["2027-01-01;b;10", "2027-01-02;a;10"])', expect: "{'total': 20.0, 'por_categoria': [('a', 10.0), ('b', 10.0)], 'mes_mais_caro': '2027-01'}", oculto: true }],
      req: [{ call: 'execute', msg: 'Use o banco (con.execute) para os resumos' }],
      dica: ['Para inserir: data, categoria, valor = linha.split(";") e guarde (data, categoria, float(valor)).', 'Empate em ordem alfabética: ORDER BY total DESC, categoria. Mês: SELECT substr(data, 1, 7) AS mes, SUM(valor) AS t ... GROUP BY mes ORDER BY t DESC LIMIT 1.'],
      sol: r`import sqlite3

def relatorio(linhas):
    con = sqlite3.connect(":memory:")
    con.execute("CREATE TABLE gastos (data TEXT, categoria TEXT, valor REAL)")
    dados = []
    for linha in linhas:
        data, categoria, valor = linha.split(";")
        dados.append((data, categoria, float(valor)))
    con.executemany("INSERT INTO gastos VALUES (?, ?, ?)", dados)
    total = con.execute("SELECT SUM(valor) FROM gastos").fetchone()[0]
    sql_cat = "SELECT categoria, SUM(valor) AS t FROM gastos GROUP BY categoria ORDER BY t DESC, categoria"
    por_categoria = [(c, round(t, 2)) for c, t in con.execute(sql_cat)]
    sql_mes = "SELECT substr(data, 1, 7) AS mes, SUM(valor) AS t FROM gastos GROUP BY mes ORDER BY t DESC LIMIT 1"
    mes = con.execute(sql_mes).fetchone()[0]
    return {"total": round(total, 2), "por_categoria": por_categoria, "mes_mais_caro": mes}` }
  ]}
  ],
  videos: [{ t: 'SQLBolt · lições interativas de SQL', d: 'Em inglês, com exercícios direto no navegador.', u: 'https://sqlbolt.com/' }, { t: 'Documentação oficial: sqlite3', d: 'Em português, com tutorial passo a passo.', u: 'https://docs.python.org/pt-br/3/library/sqlite3.html' }]
},
/* ================= MUNDO 12 ================= */
{ id: 'm12', nome: 'Testes automatizados', curto: 'Testes',
  desc: 'Expedição extra: código que confere código. assert, unittest e TDD são o que deixa um time mudar um programa sem medo de quebrar o que já funcionava.',
  licoes: [
  { id: 'm12l1', titulo: 'assert: o teste mais simples', min: 9, passos: [
    { t: 'teoria', h: 'Uma afirmação que o Python confere', b: `<p><code>assert condição, "mensagem"</code> não faz nada se a condição for verdadeira. Se for falsa, o programa para com <code>AssertionError</code> e a mensagem.</p><p>Um <b>teste</b> é uma função que chama o seu código com entradas conhecidas e confere as saídas. Bons testes cobrem o caso normal <b>e</b> os casos chatos: zero, vazio, negativo, o limite exato. Rodar os testes depois de cada mudança mostra na hora se algo quebrou.</p>`,
      code: r`def media(notas):
    return sum(notas) / len(notas)

def testar_media():
    assert media([8, 6]) == 7
    assert media([10]) == 10
    assert media([7, 8, 9]) == 8, "três notas"
    print("Todos os testes de media passaram!")

testar_media()` },
    { t: 'prever', code: r`x = 5
assert x > 3
print("passou")
assert x > 10, "x é pequeno"
print("fim")`, o: ['passou\nAssertionError: x é pequeno', 'passou\nfim', 'AssertionError: x é pequeno', 'passou'], a: 0, e: 'O primeiro assert passa em silêncio. O segundo falha, mostra a mensagem e o programa para antes do "fim".' },
    { t: 'quiz', q: 'Qual destes é o teste mais útil para dividir(conta, pessoas)?', o: ['assert dividir(100, 4) == 25 e assert dividir(10, 3) == 3.33', 'assert dividir(100, 4) is not None', 'print(dividir(100, 4))', 'assert True'], a: 0, e: 'Um bom teste compara com o valor exato esperado e inclui um caso chato (o arredondamento). print não testa nada: alguém precisa olhar.' },
    { t: 'desafio', h: 'Teste caça-mutante', q: `<p>A função <code>eh_par(n)</code> está certa. Escreva <code>testar_eh_par()</code> com <code>assert</code>s. O corretor vai trocar <code>eh_par</code> escondido por versões com bug (os <b>mutantes</b>), e os seus testes precisam <b>falhar</b> com cada uma delas. Pense em pares, ímpares, zero e negativos.</p>`,
      start: r`def eh_par(n):
    return n % 2 == 0

def testar_eh_par():
    # escreva seus asserts aqui
    pass

testar_eh_par()
print("testes rodaram")
`, tests: [
        { check: 'testar_eh_par()', desc: 'Seus testes passam com a função certa' },
        { check: MUTANTE('def eh_par(n):\n    return n % 2 == 1', 'testar_eh_par()', 'seus testes não pegaram um eh_par que troca par por ímpar'), desc: 'Pega o mutante que inverte tudo' },
        { check: MUTANTE('def eh_par(n):\n    return n > 0 and n % 2 == 0', 'testar_eh_par()', 'seus testes não pegaram um eh_par que erra o zero e os negativos'), desc: 'Pega o mutante que erra zero e negativos' },
        { check: MUTANTE('def eh_par(n):\n    return True', 'testar_eh_par()', 'seus testes não pegaram um eh_par que sempre diz True'), desc: 'Pega o mutante que sempre diz True' }],
      dica: ['Teste os dois lados: assert eh_par(4) e assert not eh_par(7).', 'Os casos chatos pegam os mutantes espertos: eh_par(0) e eh_par(-2) também são pares.'],
      sol: r`def eh_par(n):
    return n % 2 == 0

def testar_eh_par():
    assert eh_par(4)
    assert not eh_par(7)
    assert eh_par(0)
    assert eh_par(-2)
    assert not eh_par(-3)

testar_eh_par()
print("testes rodaram")` }
  ]},
  { id: 'm12l2', titulo: 'unittest: testes organizados', min: 12, passos: [
    { t: 'teoria', h: 'Classes de teste', b: `<p>Quando os testes crescem, o módulo <code>unittest</code> organiza tudo: uma classe que herda de <code>unittest.TestCase</code>, com um método por caso. Só métodos com nome começando em <code>test</code> são rodados.</p><ul><li><code>self.assertEqual(a, b)</code>: a e b precisam ser iguais</li><li><code>self.assertTrue(x)</code> / <code>self.assertFalse(x)</code></li><li><code>with self.assertRaises(ValueError):</code> o bloco precisa lançar esse erro</li></ul><p><code>unittest.main()</code> roda todos e mostra o resumo: um ponto por teste que passou, <code>F</code> para falha, <code>E</code> para erro.</p>`,
      code: r`import unittest

def desconto(preco, pct):
    if not 0 <= pct <= 100:
        raise ValueError("porcentagem inválida")
    return round(preco * (1 - pct / 100), 2)

class TestDesconto(unittest.TestCase):
    def test_dez_por_cento(self):
        self.assertEqual(desconto(100, 10), 90)

    def test_sem_desconto(self):
        self.assertEqual(desconto(59.9, 0), 59.9)

    def test_porcentagem_invalida(self):
        with self.assertRaises(ValueError):
            desconto(100, 150)

unittest.main()` },
    { t: 'quiz', q: 'O que o unittest faz com um método chamado confere_desconto (sem "test" no começo)?', o: ['Ignora: só roda métodos que começam com test', 'Roda normalmente', 'Dá erro de sintaxe', 'Roda duas vezes'], a: 0, e: 'É assim que o unittest acha os testes sozinho. Um teste com nome errado nunca roda, e você acha que está tudo testado.' },
    { t: 'lacuna', q: 'Complete os dois testes da função soma.', code: r`class TestSoma(unittest.TestCase):
    def test_basico(self):
        self.___(soma(2, 3), 5)

    def test_texto(self):
        with self.___(TypeError):
            soma(2, "3")`, ans: [['assertEqual'], ['assertRaises']] },
    { t: 'parsons', q: 'Monte um caso de teste com dois testes para a função dobro.', lines: ['class TestDobro(unittest.TestCase):', '    def test_positivo(self):', '        self.assertEqual(dobro(4), 8)', '    def test_zero(self):', '        self.assertEqual(dobro(0), 0)'], d: ['    def positivo(self):'], e: 'Sem o test_ no nome, o método positivo nunca rodaria. A peça sobrando era essa.' },
    { t: 'desafio', h: 'TestCase caça-mutante', q: `<p><code>classificar_imc(imc)</code> devolve <code>"abaixo"</code> (menos de 18,5), <code>"normal"</code> (menos de 25), <code>"sobrepeso"</code> (menos de 30) ou <code>"obesidade"</code>. Escreva a classe <code>TestIMC</code> com <b>pelo menos 3 testes</b>. O corretor vai trocar a função por mutantes, e a sua classe precisa reprovar todos. Teste os limites exatos: 18.5, 25 e 30.</p>`,
      start: r`import unittest

def classificar_imc(imc):
    if imc < 18.5:
        return "abaixo"
    if imc < 25:
        return "normal"
    if imc < 30:
        return "sobrepeso"
    return "obesidade"

class TestIMC(unittest.TestCase):
    def test_normal(self):
        self.assertEqual(classificar_imc(22), "normal")

    # escreva mais testes aqui

unittest.main()
`, tests: [
        { check: RODAR_SUITE('TestIMC') + '_n, _ok = _rodar()\nassert _n >= 3, f"escreva pelo menos 3 métodos test_... (achei {_n})"\nassert _ok, "algum teste seu falha com a função certa"', desc: 'Pelo menos 3 testes, todos passando com a função certa' },
        { check: MUTANTE_SUITE('TestIMC', 'def classificar_imc(imc):\n    if imc <= 18.5:\n        return "abaixo"\n    if imc < 25:\n        return "normal"\n    if imc < 30:\n        return "sobrepeso"\n    return "obesidade"', 'seus testes não pegaram o mutante que erra o limite 18.5'), desc: 'Pega o mutante do limite 18.5' },
        { check: MUTANTE_SUITE('TestIMC', 'def classificar_imc(imc):\n    if imc < 18.5:\n        return "abaixo"\n    if imc < 25:\n        return "normal"\n    if imc < 35:\n        return "sobrepeso"\n    return "obesidade"', 'seus testes não pegaram o mutante que só vê obesidade a partir de 35'), desc: 'Pega o mutante da obesidade' },
        { check: MUTANTE_SUITE('TestIMC', 'def classificar_imc(imc):\n    if imc < 18.5:\n        return "normal"\n    if imc < 25:\n        return "abaixo"\n    if imc < 30:\n        return "sobrepeso"\n    return "obesidade"', 'seus testes não pegaram o mutante que troca abaixo por normal'), desc: 'Pega o mutante que troca as faixas' }],
      dica: ['Um teste por faixa: abaixo (17), normal (22), sobrepeso (27), obesidade (32).', 'Os mutantes moram nos limites: teste também classificar_imc(18.5) == "normal" e classificar_imc(30) == "obesidade".'],
      sol: r`import unittest

def classificar_imc(imc):
    if imc < 18.5:
        return "abaixo"
    if imc < 25:
        return "normal"
    if imc < 30:
        return "sobrepeso"
    return "obesidade"

class TestIMC(unittest.TestCase):
    def test_abaixo(self):
        self.assertEqual(classificar_imc(17), "abaixo")

    def test_limite_normal(self):
        self.assertEqual(classificar_imc(18.5), "normal")

    def test_sobrepeso(self):
        self.assertEqual(classificar_imc(27), "sobrepeso")

    def test_obesidade(self):
        self.assertEqual(classificar_imc(32), "obesidade")

unittest.main()` }
  ]},
  { id: 'm12l3', titulo: 'TDD: o teste vem primeiro', min: 11, passos: [
    { t: 'teoria', h: 'Vermelho, verde, refatorar', b: `<p>No <b>TDD</b> (desenvolvimento guiado por testes) você escreve o teste <b>antes</b> do código:</p><ol><li><b>Vermelho</b>: escreva um teste para o que ainda não existe e veja falhar.</li><li><b>Verde</b>: escreva o mínimo de código para passar.</li><li><b>Refatorar</b>: melhore o código com os testes de rede de segurança.</li></ol><p>Os testes viram a especificação: leia-os para saber exatamente o que a função precisa fazer.</p>`,
      code: r`def testar():
    assert formatar_tempo(59) == "0:59"
    assert formatar_tempo(60) == "1:00"
    assert formatar_tempo(125) == "2:05"

def formatar_tempo(segundos):
    minutos, resto = divmod(segundos, 60)
    return f"{minutos}:{resto:02d}"

testar()
print("verde!")` },
    { t: 'quiz', q: 'No TDD, o que vem logo depois de escrever um teste novo?', o: ['Rodar e ver o teste falhar (vermelho)', 'Escrever a documentação', 'Refatorar o código', 'Apagar o teste'], a: 0, e: 'Ver falhar prova que o teste testa alguma coisa. Depois vem o mínimo para passar (verde), e só então a limpeza (refatorar).' },
    { t: 'prever', code: r`print(divmod(125, 60))
print(f"{5:02d}")`, o: ['(2, 5)\n05', '(2, 5)\n5', '2.08\n05', '(5, 2)\n05'], a: 0, e: 'divmod devolve (quociente, resto) de uma vez, e :02d completa com zero à esquerda até 2 dígitos.' },
    { t: 'desafio', h: 'Deixe os testes verdes', q: `<p>Os testes já estão escritos: eles são a especificação. Escreva <code>placar(eventos)</code> para que todos passem. Cada <code>"casa"</code> é um gol do time da casa, cada <code>"fora"</code> um gol do visitante, e qualquer outro evento é ignorado.</p><pre class="codigo">assert placar([]) == "0 x 0"
assert placar(["casa"]) == "1 x 0"
assert placar(["fora", "casa", "fora"]) == "1 x 2"
assert placar(["casa", "falta"]) == "1 x 0"</pre>`,
      start: r`def placar(eventos):
    pass

def testar():
    assert placar([]) == "0 x 0"
    assert placar(["casa"]) == "1 x 0"
    assert placar(["fora", "casa", "fora"]) == "1 x 2"
    assert placar(["casa", "falta"]) == "1 x 0", "eventos desconhecidos são ignorados"

testar()
print("verde!")
`, tests: [{ call: 'placar([])', expect: "'0 x 0'" }, { call: 'placar(["fora", "casa", "fora"])', expect: "'1 x 2'" }, { call: 'placar(["casa", "falta"])', expect: "'1 x 0'" }, { call: 'placar(["casa"] * 3 + ["fora"])', expect: "'3 x 1'", oculto: true }],
      dica: ['A lista tem o método count: eventos.count("casa").', 'Monte o texto com f-string: f"{casa} x {fora}".'],
      sol: r`def placar(eventos):
    casa = eventos.count("casa")
    fora = eventos.count("fora")
    return f"{casa} x {fora}"

def testar():
    assert placar([]) == "0 x 0"
    assert placar(["casa"]) == "1 x 0"
    assert placar(["fora", "casa", "fora"]) == "1 x 2"
    assert placar(["casa", "falta"]) == "1 x 0", "eventos desconhecidos são ignorados"

testar()
print("verde!")` }
  ]},
  { id: 'm12b', titulo: 'Chefão: senha forte, com testes', boss: true, min: 25, passos: [
    { t: 'teoria', h: 'Código e testes juntos', b: `<p>No trabalho de verdade, ninguém entrega a função sem os testes. Neste chefão você escreve <b>as duas coisas</b>: a função que valida senhas e os testes que provam que ela funciona. O corretor confere a sua função e depois solta mutantes contra os seus testes.</p>` },
    { t: 'desafio', h: 'problemas_senha(s) + testar_senha()', q: `<p>Escreva <code>problemas_senha(s)</code> que devolve a lista de problemas da senha, <b>nesta ordem</b> e só os que existirem:</p><ul><li><code>"curta"</code>: menos de 8 caracteres</li><li><code>"sem número"</code>: nenhum dígito</li><li><code>"sem maiúscula"</code>: nenhuma letra maiúscula</li><li><code>"sem símbolo"</code>: nenhum caractere que não seja letra nem número</li></ul><p>Senha forte devolve <code>[]</code>. Depois escreva <code>testar_senha()</code> com asserts que reprovem os mutantes (por exemplo, um que aceita senha de 6 caracteres).</p>`,
      start: r`def problemas_senha(s):
    problemas = []
    # confira cada regra e acrescente o problema na lista
    return problemas

def testar_senha():
    assert problemas_senha("Pequi2027!") == []
    # escreva mais asserts aqui

testar_senha()
print("testes rodaram")
`, tests: [
        { call: 'problemas_senha("abc")', expect: "['curta', 'sem número', 'sem maiúscula', 'sem símbolo']" },
        { call: 'problemas_senha("Pequi2027!")', expect: '[]' },
        { call: 'problemas_senha("pequi2027!")', expect: "['sem maiúscula']" },
        { call: 'problemas_senha("Pequi!x")', expect: "['curta', 'sem número']" },
        { call: 'problemas_senha("PEQUI20271")', expect: "['sem símbolo']", oculto: true },
        { check: 'testar_senha()', desc: 'Seus testes passam com a sua função' },
        { check: MUTANTE('def problemas_senha(s):\n    p = []\n    if len(s) < 6: p.append("curta")\n    if not any(c.isdigit() for c in s): p.append("sem número")\n    if not any(c.isupper() for c in s): p.append("sem maiúscula")\n    if all(c.isalnum() for c in s): p.append("sem símbolo")\n    return p', 'testar_senha()', 'seus testes não pegaram um mutante que aceita senha de 6 ou 7 caracteres'), desc: 'Pega o mutante do tamanho mínimo' },
        { check: MUTANTE('def problemas_senha(s):\n    p = []\n    if len(s) < 8: p.append("curta")\n    if not any(c.isdigit() for c in s): p.append("sem número")\n    if not any(c.isupper() for c in s): p.append("sem maiúscula")\n    return p', 'testar_senha()', 'seus testes não pegaram um mutante que esqueceu a regra do símbolo'), desc: 'Pega o mutante sem a regra do símbolo' },
        { check: MUTANTE('def problemas_senha(s):\n    return []', 'testar_senha()', 'seus testes não pegaram um mutante que aprova qualquer senha'), desc: 'Pega o mutante que aprova tudo' }],
      dica: ['any(c.isdigit() for c in s) diz se existe algum dígito; troque isdigit por isupper para maiúsculas. Símbolo: any(not c.isalnum() for c in s).', 'Para pegar os mutantes, teste uma senha de 7 caracteres que só falha no tamanho (como "Peq2!xy") e uma sem símbolo (como "Pequi2027").'],
      sol: r`def problemas_senha(s):
    problemas = []
    if len(s) < 8:
        problemas.append("curta")
    if not any(c.isdigit() for c in s):
        problemas.append("sem número")
    if not any(c.isupper() for c in s):
        problemas.append("sem maiúscula")
    if not any(not c.isalnum() for c in s):
        problemas.append("sem símbolo")
    return problemas

def testar_senha():
    assert problemas_senha("Pequi2027!") == []
    assert problemas_senha("Peq2!xy") == ["curta"]
    assert problemas_senha("Pequi2027") == ["sem símbolo"]
    assert problemas_senha("abc") == ["curta", "sem número", "sem maiúscula", "sem símbolo"]

testar_senha()
print("testes rodaram")` }
  ]}
  ],
  videos: [{ t: 'Documentação oficial: unittest', d: 'Em português, com todos os assert*.', u: 'https://docs.python.org/pt-br/3/library/unittest.html' }, { t: 'Real Python · Getting Started With Testing in Python', d: 'Em inglês. assert, unittest e pytest com exemplos.', u: 'https://realpython.com/python-testing/' }, { t: 'pytest · primeiros passos', d: 'A ferramenta de testes mais usada no mercado (em inglês).', u: 'https://docs.pytest.org/en/stable/getting-started.html' }]
}
);
})();
