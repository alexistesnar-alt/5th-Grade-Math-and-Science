function ver_() { return PropertiesService.getScriptProperties().getProperty('V') || '1'; }
function bump_() { PropertiesService.getScriptProperties().setProperty('V', String(Number(ver_()) + 1)); }

var MEM_ = {};
function getMany_(paths) {
  var out = {};
  paths.forEach(function (p) {
    if (out.hasOwnProperty(p)) return;
    if (MEM_.hasOwnProperty(p)) { out[p] = MEM_[p]; return; }
    var z = FILES[p], body = null;
    if (z) body = Utilities.ungzip(Utilities.newBlob(Utilities.base64Decode(z.join ? z.join('') : z), 'application/x-gzip')).getDataAsString('UTF-8');
    out[p] = MEM_[p] = body;
  });
  return out;
}
function get_(path) { return getMany_([path])[path]; }

function htmlList_() { return Object.keys(FILES).filter(function (k) { return /\.html?$/i.test(k); }); }
function fullRoot_() {
  var f = String(FULL_SITE_URL || '').trim().replace(/[?#].*$/, '');
  if (!f) return '';
  f = f.replace(/(\/exec)\/.*$/, '$1').replace(/\/+$/, '');
  return f + SL + 'a' + SL;
}

/* A page that is in another unit. */
function away_(mode, path) {
  var full = fullRoot_(), home = root_(mode) + HOME, isFile = !/\.html?$/i.test(path);
  var h = '<!DOCTYPE html><html><head><meta charset="utf-8"><title>In another unit</title></head><body style="font:18px/1.5 Inter,Arial,sans-serif;max-width:640px;margin:60px auto;padding:0 20px;color:#1E2D4F">' +
    (isFile ? '<h1 style="font-size:26px">This is a file your teacher shares in Google Classroom.</h1><p>Este es un archivo que tu maestra comparte en Google Classroom.</p>' :
    '<h1 style="font-size:26px">This page is in another part of the class website.</h1><p>Esta p&aacute;gina est&aacute; en otra parte del sitio de la clase.</p>') +
    (isFile ? '' : full ? '<p><a style="display:inline-block;background:#1E2D4F;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:600" target="_blank" href="' + full + path + '">Open it / Abrirla</a></p>' : '<p>Ask Ms. Tesnar for the link. / Pide el enlace a la Sra. Tesnar.</p>') +
    '<p><a target="_top" href="' + home + '">&larr; Back to ' + UNIT.name.replace(/</g, '&lt;') + '</a></p></body></html>';
  return HtmlService.createHtmlOutput(h).setTitle('In another unit').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
