/**
 * Bracerum Park — cadastro de fornecedores → planilha "Fornecedores" (Google Drive).
 *
 * Colar em: planilha → Extensões → Apps Script (substituindo o que estiver lá) e publicar como
 * "App da Web" (Executar como: Eu · Quem pode acessar: Qualquer pessoa). A URL /exec vai na
 * variável FORNECEDORES_PLANILHA_URL da Vercel. Passo a passo em docs/fornecedores.md.
 *
 * Quem chama é só a função /api/fornecedor do site (a URL fica guardada na Vercel); a página
 * nunca vê este endereço.
 *
 * Abas (criadas sozinhas no primeiro cadastro, ou rodando preparar() no editor):
 *   Fornecedores   — uma linha por cadastro, com filtro no cabeçalho (é a PRIMEIRA aba).
 *   Por categoria  — escolha a área de atuação na célula B1 e a lista aparece embaixo,
 *                    do mais recente ao mais antigo ("Todas" mostra todos).
 *   Resumo         — quantos fornecedores há em cada área.
 * As duas últimas são só fórmulas: não escrever nelas embaixo do cabeçalho.
 */
var CABECALHO = ['Data', 'Empresa', 'Responsável', 'Cargo', 'Telefone', 'Área de atuação',
                 'Detalhe (Outra)', 'País', 'Abrir conversa', 'Idioma', 'Origem', 'Página'];
var ABA_CONSULTA = 'Por categoria';
var ABA_RESUMO = 'Resumo';

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);   // dois cadastros ao mesmo tempo não disputam a mesma linha
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (!d.empresa || !d.telefone || !d.area) return saida({ ok: false, erro: 'dados incompletos' });

    var aba = preparar({ cadastro: true });
    var quando = d.data ? new Date(d.data) : new Date();
    aba.appendRow([quando, texto(d.empresa), texto(d.responsavel), texto(d.cargo), texto(d.telefone),
                   texto(d.area), texto(d.detalhe), texto(d.pais), texto(d.conversa), texto(d.idioma),
                   texto(d.origem), texto(d.pagina)]);
    var n = aba.getLastRow();
    aba.getRange(n, 1).setNumberFormat('dd/mm/yyyy hh:mm');
    return saida({ ok: true, linha: n });
  } catch (err) {
    return saida({ ok: false, erro: String((err && err.message) || err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

// Abrir a URL /exec no navegador mostra {"ok":true,...}: confirma que a publicação está no ar.
function doGet() {
  return saida({ ok: true, planilha: SpreadsheetApp.getActiveSpreadsheet().getName() });
}

/**
 * Monta o que faltar (cabeçalho, filtro, abas de consulta) e devolve a aba dos cadastros.
 * Pode ser rodada à mão no editor (menu de funções → preparar → Executar) para ver as abas
 * antes do primeiro cadastro, ou para consertar fórmulas com #ERROR!. Não apaga nada que já exista.
 */
function preparar(opc) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var criou = false;
  var aba = ss.getSheets()[0];
  if (aba.getLastRow() === 0) {
    if (aba.getName() !== 'Fornecedores' && !ss.getSheetByName('Fornecedores')) aba.setName('Fornecedores');
    aba.appendRow(CABECALHO);
    aba.getRange(1, 1, 1, CABECALHO.length).setFontWeight('bold');
    aba.setFrozenRows(1);
    // Filtro nas colunas inteiras: vale também para as linhas que chegarem depois.
    if (!aba.getFilter()) aba.getRange('A:L').createFilter();
  }
  var ref = "'" + aba.getName().replace(/'/g, "''") + "'!";

  var resumo = ss.getSheetByName(ABA_RESUMO);
  if (!resumo) {
    resumo = ss.insertSheet(ABA_RESUMO, ss.getSheets().length);
    criou = true;
    resumo.getRange('A1:B1').setValues([['Área de atuação', 'Cadastros']]).setFontWeight('bold');
    resumo.setFrozenRows(1);
    resumo.getRange('A2').setValue('Todas');
    resumo.setColumnWidth(1, 300);
  }

  if (!ss.getSheetByName(ABA_CONSULTA)) {
    var c = ss.insertSheet(ABA_CONSULTA, 1);
    criou = true;
    c.getRange('A1').setValue('Área de atuação:').setFontWeight('bold');
    c.getRange('B1').setValue('Todas').setFontWeight('bold').setBackground('#f7f3ea')
      .setDataValidation(SpreadsheetApp.newDataValidation()
        .requireValueInRange(resumo.getRange('A2:A200'), true).setAllowInvalid(false).build());
    c.getRange('C1').setValue('← escolha a área na lista (aparecem as áreas que já têm cadastro)').setFontColor('#777777');
    c.getRange(3, 1, 1, CABECALHO.length).setValues([CABECALHO]).setFontWeight('bold');
    c.setFrozenRows(3);
    c.getRange('A4:A').setNumberFormat('dd/mm/yyyy hh:mm');
    c.setColumnWidth(1, 130);
    c.setColumnWidth(2, 220);
  }

  // Fórmulas: escritas ao criar as abas, ao rodar "preparar" à mão e sempre que uma delas estiver
  // com erro — assim uma planilha com #ERROR! se conserta sozinha no próximo cadastro.
  var consulta = ss.getSheetByName(ABA_CONSULTA);
  var comErro = /^#/.test(resumo.getRange('A3').getDisplayValue()) ||
                /^#/.test(consulta.getRange('A4').getDisplayValue());
  if (opc && opc.cadastro && !criou && !comErro) return aba;
  var s = separador(resumo);
  resumo.getRange('B2').setFormula('=COUNTA(' + ref + 'B2:B)');
  // Uma linha por área que já tem cadastro, da mais cheia à mais vazia (sem linha de título).
  resumo.getRange('A3').setFormula('=IFERROR(QUERY(' + ref + 'B2:F' + s + ' "select F, count(B) where B is not null ' +
    'group by F order by count(B) desc label count(B) \'\'"' + s + ' 0)' + s + ' "")');
  consulta.getRange('A4').setFormula('=IFERROR(SORT(FILTER(' + ref + 'A2:L' + s + ' ' +
    ref + 'B2:B<>""' + s + ' ($B$1="Todas")+(' + ref + 'F2:F=$B$1))' + s + ' 1' + s + ' FALSE)' + s +
    ' "Nenhum fornecedor nesta área ainda.")');
  return aba;
}

// Separador de argumentos das fórmulas. Depende da localidade da planilha: em "Brasil" (e onde a
// vírgula é decimal) é ";", nos Estados Unidos é ",". setFormula usa o da planilha — com o errado a
// célula mostra #ERROR!. Testa numa célula livre em vez de adivinhar pela localidade.
function separador(aba) {
  var cel = aba.getRange('Z1');
  cel.setFormula('=SUM(1,2)');
  SpreadsheetApp.flush();
  var virgula = cel.getDisplayValue() === '3';
  cel.clearContent();
  return virgula ? ',' : ';';
}

// Sempre texto: o que começa com = + - @ viraria fórmula (e o telefone começa com "+").
function texto(v) {
  v = String(v == null ? '' : v).slice(0, 300);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function saida(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
