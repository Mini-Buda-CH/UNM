export const joinUrl = (code) =>
  location.origin + location.pathname + '?sala=' + code;

export function qrSvg(url) {
  const qr = window.qrcode(0, 'M');
  qr.addData(url);
  qr.make();
  return qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
}
