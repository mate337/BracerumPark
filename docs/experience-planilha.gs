/**
 * Bracerum Park — confirmados do Bracerum Experience (26/01/2027, BMW Top Car, Blumenau)
 * → planilha "Confirmados Evento - Top Car 26.01" (Google Drive).
 *
 * Colar em: planilha → Extensões → Apps Script (substituindo o que estiver lá) e publicar como
 * "App da Web" (Executar como: Eu · Quem pode acessar: Qualquer pessoa). A URL /exec vai na
 * variável EXPERIENCE_PLANILHA_URL da Vercel. Passo a passo em docs/bracerum-experience.md.
 *
 * Quem chama é só a função /api/lead do site, depois de mandar o lead ao CV; a página nunca vê
 * este endereço. Cada confirmação vira uma linha na PRIMEIRA aba; na primeira vez o script
 * escreve o cabeçalho.
 */
var CABECALHO = ['Data', 'Nome', 'WhatsApp', 'Empresa', 'E-mail', 'Pessoas', 'Interesse',
                 'Abrir conversa', 'Idioma', 'Origem', 'Lead no CV', 'Página'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);   // duas confirmações ao mesmo tempo não disputam a mesma linha
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (!d.nome || !d.whatsapp) return saida({ ok: false, erro: 'dados incompletos' });

    var aba = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (aba.getLastRow() === 0) {
      aba.appendRow(CABECALHO);
      aba.getRange(1, 1, 1, CABECALHO.length).setFontWeight('bold');
      aba.setFrozenRows(1);
    }
    var quando = d.data ? new Date(d.data) : new Date();
    aba.appendRow([quando, texto(d.nome), texto(d.whatsapp), texto(d.empresa), texto(d.email),
                   Number(d.pessoas) || 1, texto(d.interesse), texto(d.conversa), texto(d.idioma),
                   texto(d.origem), texto(d.lead), texto(d.pagina)]);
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

// Sempre texto: o que começa com = + - @ viraria fórmula (e o WhatsApp começa com "+").
function texto(v) {
  v = String(v == null ? '' : v).slice(0, 300);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function saida(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
