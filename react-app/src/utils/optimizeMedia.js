/**
 * Shared CDN media URL optimizer.
 * Adds responsive width/height limits, auto-format (WebP/AVIF), and auto-quality
 * parameters without altering layout or visual rendering.
 */
export function optImg(url, widthOrOpts = 900) {
  if (!url || typeof url !== 'string') return url;
  const lower = url.toLowerCase();
  if (lower.includes('.svg') || url.startsWith('data:')) return url;

  const isObj = typeof widthOrOpts === 'object' && widthOrOpts !== null;
  const w = isObj ? widthOrOpts.w : widthOrOpts;
  const h = isObj ? widthOrOpts.h : undefined;
  const crop = isObj && widthOrOpts.upscale ? 'c_scale' : 'c_limit';
  const transform = h ? `f_auto,q_auto,h_${h},${crop}` : `f_auto,q_auto,w_${w || 900},${crop}`;

  if (url.includes('res.cloudinary.com/') && url.includes('/image/upload/')) {
    const marker = '/image/upload/';
    const idx = url.indexOf(marker);
    const tail = url.slice(idx + marker.length);
    if (/^(f_|w_|h_|q_|c_)/.test(tail)) return url;
    return `${url.slice(0, idx + marker.length)}${transform}/${tail}`;
  }

  if (url.includes('res.cloudinary.com/') && url.includes('/video/upload/so_0/')) {
    return url.replace('/video/upload/so_0/', `/video/upload/so_0,${transform}/`);
  }

  if (url.includes('framerusercontent.com/images/')) {
    const base = url.split('?')[0];
    const targetW = w || 900;
    const scale = targetW <= 600 ? 512 : 1024;
    return `${base}?scale-down-to=${scale}`;
  }

  return url;
}

export function optVideo(url, width = 960) {
  if (!url || typeof url !== 'string') return url;
  if (url.includes('res.cloudinary.com/') && url.includes('/video/upload/')) {
    const marker = '/video/upload/';
    const idx = url.indexOf(marker);
    const tail = url.slice(idx + marker.length);
    if (/^(f_|q_|w_|vc_|so_)/.test(tail)) return url;
    return `${url.slice(0, idx + marker.length)}f_auto,q_auto,w_${width},c_limit/${tail}`;
  }
  return url;
}
