export type Transformations = {
  width: number;
  height: number;
  crop: string;
  brightness: number;
  contrast: number;
  saturation: number;
  blur: number;
  grayscale: boolean;
  sepia: boolean;
  pixelate: number;
  vignette: number;
  angle: number;
  format: string;
  quality: string;
};

export const defaultTransformations: Transformations = {
  width: 0,
  height: 0,
  crop: 'scale',
  brightness: 0,
  contrast: 0,
  saturation: 0,
  blur: 0,
  grayscale: false,
  sepia: false,
  pixelate: 0,
  vignette: 0,
  angle: 0,
  format: 'auto',
  quality: 'auto',
};

export function buildCloudinaryUrl(cloudName: string, publicId: string, t: Transformations) {
  const parts = [];

  const resize = [];
  if (t.width > 0) resize.push(`w_${t.width}`);
  if (t.height > 0) resize.push(`h_${t.height}`);
  if (t.crop && (t.width > 0 || t.height > 0)) resize.push(`c_${t.crop}`);
  if (resize.length > 0) parts.push(resize.join(','));

  if (t.brightness !== 0) parts.push(`e_brightness:${t.brightness}`);
  if (t.contrast !== 0) parts.push(`e_contrast:${t.contrast}`);
  if (t.saturation !== 0) parts.push(`e_saturation:${t.saturation}`);
  if (t.blur > 0) parts.push(`e_blur:${t.blur}`);
  if (t.grayscale) parts.push(`e_grayscale`);
  if (t.sepia) parts.push(`e_sepia`);
  if (t.pixelate > 0) parts.push(`e_pixelate:${t.pixelate}`);
  if (t.vignette > 0) parts.push(`e_vignette:${t.vignette}`);

  if (t.angle !== 0) parts.push(`a_${t.angle}`);

  const delivery = [];
  if (t.format) delivery.push(`f_${t.format}`);
  if (t.quality) delivery.push(`q_${t.quality}`);
  if (delivery.length > 0) parts.push(delivery.join(','));

  const transformString = parts.length > 0 ? parts.join('/') + '/' : '';
  
  // Handle publicId that might already have a folder or extension
  // Cloudinary URL format: https://res.cloudinary.com/<cloud_name>/image/upload/<transformations>/<public_id>
  return `https://res.cloudinary.com/${cloudName}/image/upload/${transformString}${publicId}`;
}

export async function uploadToCloudinary(file: File, cloudName: string, uploadPreset: string) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', uploadPreset);

  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || 'Upload failed');
  }

  return response.json();
}
